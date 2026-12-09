import { workspaceDate, addDays } from "./workspaceData";
import { useEffect, useRef, useState } from "react";
import { Button, Field, Modal } from "./components";
import { DEMO, askAi } from "./server";
import { ChatText, plainChatText } from "./chatText";
import {
  brandEntries,
  saveEntry,
  updateEntry,
  uid,
  type Store,
  type Entry,
} from "./model";
type Message = {
  role: string;
  text: string;
  proposalId?: string;
  images?: string[];
  sources?: string[];
};
const KIND_LABEL: Record<string, string> = {
  product: "제품",
  document: "문서",
  reference: "참고 자료",
};
// 참고 범위에서 고른 자료(고른 적 없으면 전부). 참고 자료를 먼저, 그다음 제품·문서.
export function chosenReferences(state: Store): Entry[] {
  const pool = state.entries.filter(
    (e) =>
      e.brandId === state.activeBrandId &&
      ["product", "document", "reference"].includes(e.kind) &&
      !e.deleted,
  );
  const raw = state.drafts[`${state.activeBrandId}:references`]?.ids;
  let ids: string[] | null = null;
  try {
    ids = raw === undefined ? null : JSON.parse(raw);
  } catch {
    ids = null;
  }
  const order = ["reference", "product", "document"];
  return pool
    .filter((e) => !ids || ids.includes(e.id))
    .sort(
      (a, b) =>
        order.indexOf(a.kind) - order.indexOf(b.kind) ||
        (b.updated || b.created).localeCompare(a.updated || a.created),
    );
}
function referenceContext(refs: Entry[]): string {
  const lines: string[] = [];
  let size = 0;
  for (const e of refs.slice(0, 12)) {
    const body =
      e.kind === "reference"
        ? [e.fields.유형, e.fields.URL, e.fields.내용].filter(Boolean).join(" · ")
        : e.kind === "product"
          ? [e.fields.소재, e.fields.기본판매가 && `${e.fields.기본판매가}원`]
              .filter(Boolean)
              .join(" · ")
          : e.fields.양식 || "";
    const line = `- ${KIND_LABEL[e.kind]} '${e.name}'${body ? `: ${body.replace(/\s+/g, " ").slice(0, 400)}` : ""}`;
    if (size + line.length > 3000) break;
    lines.push(line);
    size += line.length;
  }
  return lines.length ? `[참고 자료 · 사용자가 고른 자료]\n${lines.join("\n")}` : "";
}
const sourceNames = (refs: Entry[]) => [...new Set(refs.map((e) => e.name))].slice(0, 12);

// 채팅에 붙이는 사진: 한 번에 4장까지, 긴 변 1280px JPEG로 줄여 대화에 함께 둔다.
const MAX_PHOTOS = 4;
const PHOTO_SIDE = 1280;
function shrinkPhoto(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, PHOTO_SIDE / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("사진을 읽지 못했어요. PNG·JPEG·WEBP·GIF 사진을 골라 주세요."));
    };
    img.src = url;
  });
}
type Proposal = {
  id: string;
  title: string;
  date: string;
  description: string;
  selected: boolean;
  registered?: string;
};
export default function AssistantWorkspace({
  state,
  mutate,
  open,
  notify,
  references,
  sns,
  funding,
  schedule,
}: {
  state: Store;
  mutate: (fn: (s: Store) => Store) => void;
  open: (e: Entry) => void;
  notify: (s: string) => void;
  task: (s?: string) => void;
  references: () => void;
  sns: (convId?: string, projectId?: string, note?: string) => void;
  funding: () => void;
  schedule: (date?: string) => void;
}) {
  const brand = state.brands.find((b) => b.id === state.activeBrandId),
    chats = brandEntries(state, "chat"),
    current = chats.find((e) => e.id === state.selected.chat),
    project =
      brandEntries(state, "project").find(
        (e) => e.id === state.selected.project,
      ) || brandEntries(state, "project")[0],
    product =
      brandEntries(state, "product").find(
        (e) => e.id === state.selected.product,
      ) || brandEntries(state, "product")[0];
  const refs = chosenReferences(state);
  const key = `${state.activeBrandId}:chat-input`,
    text = state.drafts[key]?.text || "";
  const messages: Message[] = JSON.parse(current?.fields.messages || "[]");
  const proposals: Proposal[] = JSON.parse(
    current?.fields.taskProposals || "[]",
  );
  const [busy, setBusy] = useState(false),
    [panel, setPanel] = useState<"info" | "history" | null>(null),
    [confirm, setConfirm] = useState(false),
    [allHistory, setAllHistory] = useState(false),
    [mobilePanel, setMobilePanel] = useState<"info" | "history" | null>(null),
    [query, setQuery] = useState(""),
    [photos, setPhotos] = useState<string[]>([]);
  const photoInput = useRef<HTMLInputElement>(null);
  const addPhotos = async (files: File[]) => {
    const images = files.filter((f) => /^image\/(png|jpeg|webp|gif)$/.test(f.type));
    if (!images.length) return;
    const room = MAX_PHOTOS - photos.length;
    if (room <= 0 || images.length > room) notify(`사진은 한 번에 ${MAX_PHOTOS}장까지 붙일 수 있어요.`);
    try {
      const added = await Promise.all(images.slice(0, Math.max(room, 0)).map(shrinkPhoto));
      setPhotos((p) => [...p, ...added].slice(0, MAX_PHOTOS));
    } catch (e) {
      notify((e as Error).message);
    }
  };
  const stateRef = useRef(state);
  stateRef.current = state;
  const generation = useRef(0),
    viewport = useRef<HTMLDivElement>(null);
  useEffect(() => {
    generation.current++;
    setBusy(false);
    setPanel(null);
    setConfirm(false);
  }, [state.activeBrandId]);
  useEffect(() => {
    viewport.current?.scrollTo({
      top: viewport.current.scrollHeight,
      behavior: "smooth",
    });
  }, [current?.fields.messages, busy]);
  const changeText = (value: string) =>
    mutate((s) => ({ ...s, drafts: { ...s.drafts, [key]: { text: value } } }));
  const newChat = () => {
    generation.current++;
    setBusy(false);
    setPanel("info");
    mutate((s) => ({ ...s, selected: { ...s.selected, chat: undefined } }));
  };
  const send = (input = text) => {
    if ((!input.trim() && !photos.length) || busy) return;
    const brandId = state.activeBrandId,
      id = current?.id || uid(),
      prompt = input.trim() || "붙인 사진을 보고 알려 주세요.",
      images = DEMO ? [] : photos,
      sent: Message[] = [...messages, { role: "user", text: prompt, ...(images.length ? { images } : {}) }],
      token = ++generation.current;
    mutate((s) => ({
      ...saveEntry(
        s,
        "chat",
        {
          ...current?.fields,
          messages: JSON.stringify(sent),
          projectId: project?.id || "",
        },
        current?.name || prompt.slice(0, 24),
        id,
      ),
      drafts: { ...s.drafts, [key]: { text: "" } },
    }));
    setBusy(true);
    setPhotos([]);
    if (!DEMO) {
      void askServer(id, brandId, prompt, sent, token, images);
      return;
    }
    const named =
      refs.find((e) => prompt.includes(e.name)) ||
      refs.find((e) => e.kind === "reference");
    const used = named ? [named, ...refs.filter((e) => e !== named)] : refs;
    setTimeout(() => {
      if (token !== generation.current) return;
      const wantsTasks = /할 일|일정|준비할 일|다음.*작업/.test(prompt);
      const nextTasks: Proposal[] = wantsTasks
        ? [
            {
              id: uid(),
              title: `${product?.name || "제품"} 제작 수량·기간 확인`,
              date: workspaceDate(),
              description: "제작 가능한 수량과 제작 소요 기간을 확인해요.",
              selected: true,
            },
            {
              id: uid(),
              title: `${product?.name || "제품"} 검수·포장 준비`,
              date: addDays(workspaceDate(), 2),
              description: "검수 일정과 포장재 납기를 확인해요.",
              selected: true,
            },
          ]
        : [];
      const answer = wantsTasks
        ? "확인할 내용을 두 가지 할 일로 정리했어요.\n내용과 날짜는 AI 제안이에요. 등록 전에 바꾸고, 필요한 할 일만 선택할 수 있어요."
        : `${brand?.name || "브랜드"}의 ${named?.name || product?.name || "제품"} 자료를 바탕으로 정리했어요.\n\n${named?.fields.내용 ? `자료에서 확인한 내용\n${named.fields.내용.slice(0, 300)}\n\n` : ""}1. 제품의 특징과 제작 의도\n${product?.fields.제작의도 || brand?.fields["한 줄 소개"] || "재료와 제작 과정에서 전하고 싶은 가치를 소개해 주세요."}\n\n2. 준비할 내용\n제품 사진과 옵션, 가격을 확인하고 제작·검수·포장 순서로 준비하면 좋아요.\n\n3. 다음 작업\n확인한 내용을 문서로 만들거나, 날짜를 정해 일정에 연결할 수 있어요.`;
      mutate((s) =>
        s.activeBrandId !== brandId
          ? s
          : updateEntry(s, id, {
              fields: {
                ...s.entries.find((e) => e.id === id)?.fields,
                messages: JSON.stringify([
                  ...sent,
                  {
                    role: "assistant",
                    text: answer,
                    sources: sourceNames(used),
                    ...(wantsTasks ? { proposalId: nextTasks[0].id } : {}),
                  },
                ]),
                ...(wantsTasks
                  ? { taskProposals: JSON.stringify(nextTasks) }
                  : {}),
              },
            }),
      );
      setBusy(false);
    }, 650);
  };
  // 실제 서버 AI(브랜드 공통 작업 공간의 대화)에 묻는다. 할 일을 물으면 정해진 형식으로 받아 할 일 후보로 바꾼다.
  const askServer = async (
    id: string,
    brandId: string | null,
    prompt: string,
    sent: Message[],
    token: number,
    images: string[] = [],
  ) => {
    const wantsTasks = /할 일|일정|준비할 일|다음.*작업/.test(prompt);
    const used = [...refs].sort(
      (a, b) => Number(prompt.includes(b.name)) - Number(prompt.includes(a.name)),
    );
    const context = [
      "[작업 정보]",
      brand && `브랜드: ${brand.name}${brand.fields["한 줄 소개"] ? ` · ${brand.fields["한 줄 소개"]}` : ""}`,
      project && `프로젝트: ${project.name}${project.fields.목표 ? ` · 목표 ${project.fields.목표}` : ""}`,
      product &&
        `제품: ${product.name}${product.fields.기본판매가 ? ` · 판매가 ${product.fields.기본판매가}원` : ""}`,
      `오늘: ${workspaceDate()}`,
      referenceContext(used),
      wantsTasks &&
        "할 일을 제안할 때는 답변 끝에 한 줄에 하나씩 '- 할 일 | YYYY-MM-DD | 설명' 형식으로 2~5개 적어 주세요.",
    ]
      .filter(Boolean)
      .join("\n");
    const signal = {
      get cancelled() {
        return token !== generation.current;
      },
    };
    const chat = (entries: Entry[]) => entries.find((e) => e.id === id);
    const finish = (fields: Record<string, string>) =>
      mutate((s) =>
        s.activeBrandId !== brandId
          ? s
          : updateEntry(s, id, {
              fields: { ...s.entries.find((e) => e.id === id)?.fields, ...fields },
            }),
      );
    try {
      // 방금 만든 대화 항목이 화면 상태에 들어온 뒤 읽는다.
      await new Promise((r) => setTimeout(r, 0));
      const saved = chat(stateRef.current.entries);
      if (!saved) return;
      const { answer, conversationId, projectId, proposals } = await askAi({
        chat: saved,
        text: prompt,
        context,
        signal,
        images,
      });
      if (token !== generation.current) return;
      const nextTasks: Proposal[] = proposals.length
        ? proposals.slice(0, 5).map((p) => ({
            id: uid(),
            title: p.title,
            date: p.date || workspaceDate(),
            description: p.note,
            selected: true,
          }))
        : wantsTasks
        ? answer
            .split("\n")
            .map((line) => line.match(/^\s*[-*]\s*(.+?)\s*\|\s*(\d{4}-\d{2}-\d{2})\s*(?:\|\s*(.*))?$/))
            .filter((m): m is RegExpMatchArray => !!m)
            .slice(0, 5)
            .map((m) => ({ id: uid(), title: m[1], date: m[2], description: m[3] || "", selected: true }))
        : [];
      finish({
        serverConversationId: conversationId,
        serverProjectId: projectId,
        messages: JSON.stringify([
          ...sent,
          {
            role: "assistant",
            text: answer,
            sources: sourceNames(used),
            ...(nextTasks.length ? { proposalId: nextTasks[0].id } : {}),
          },
        ]),
        ...(nextTasks.length ? { taskProposals: JSON.stringify(nextTasks) } : {}),
      });
    } catch (e) {
      if (token !== generation.current) return;
      notify((e as Error).message);
      finish({
        messages: JSON.stringify([
          ...sent,
          { role: "assistant", text: `${(e as Error).message}\n다시 보내려면 질문을 한 번 더 입력해 주세요.` },
        ]),
      });
    } finally {
      if (token === generation.current) setBusy(false);
    }
  };
  const editProposal = (id: string, patch: Partial<Proposal>) => {
    if (current)
      mutate((s) =>
        updateEntry(s, current.id, {
          fields: {
            ...s.entries.find((e) => e.id === current.id)?.fields,
            taskProposals: JSON.stringify(
              proposals.map((p) => (p.id === id ? { ...p, ...patch } : p)),
            ),
          },
        }),
      );
  };
  const register = () => {
    const selected = proposals.filter((p) => p.selected && !p.registered);
    if (!selected.length) {
      notify("등록할 할 일을 선택해 주세요.");
      return;
    }
    if (selected.some((p) => !p.title.trim() || !p.date)) {
      notify("할 일 내용과 날짜를 확인해 주세요.");
      return;
    }
    mutate((s) => {
      let next = s;
      const ids: Record<string, string> = {};
      for (const p of selected) {
        const id = uid();
        ids[p.id] = id;
        next = saveEntry(
          next,
          "schedule",
          {
            날짜: p.date,
            내용: p.description,
            projectId: project?.id || "",
            status: "예정",
          },
          p.title,
          id,
        );
      }
      return current
        ? updateEntry(next, current.id, {
            fields: {
              ...next.entries.find((e) => e.id === current.id)?.fields,
              taskProposals: JSON.stringify(
                proposals.map((p) =>
                  ids[p.id] ? { ...p, registered: ids[p.id] } : p,
                ),
              ),
            },
          })
        : next;
    });
    setConfirm(false);
    notify("선택한 할 일을 일정에 등록했어요.");
  };
  const showPanel = (value: "info" | "history") => {
    if (window.matchMedia("(max-width:760px)").matches) setMobilePanel(value);
    setPanel(value);
  };
  const history = (
    <>
      {chats
        .filter((e) => e.name.includes(query))
        .map((e) => (
          <button
            className={`assistant-history-item ${e.id === current?.id ? "active" : ""}`}
            key={e.id}
            onClick={() => {
              open(e);
              setAllHistory(false);
              setPanel("history");
            }}
          >
            {e.name}
          </button>
        ))}
      {!chats.length && (
        <p className="assistant-hint">아직 저장된 대화가 없어요.</p>
      )}
    </>
  );
  const contextContents = (
    <>
      <p className="assistant-context-label">현재 프로젝트</p>
      <strong>{project?.name || "브랜드 공통"}</strong>
      <p className="assistant-context-copy">
        제품·문서·참고 자료를 바탕으로 답변해요. 참고 범위는 입력창에서 바꿀 수
        있어요.
      </p>
      <hr />
      {(panel || (messages.length ? "history" : "info")) === "info" ? (
        <>
          <details className="assistant-guide">
            <summary>AI에게 요청할 수 있는 일 · 6가지</summary>
            {[
              ["자료 찾기", "제품·문서·참고 자료에서 필요한 기록 찾기"],
              ["요약·비교하기", "긴 메모와 여러 조건을 간단하게 정리하기"],
              ["소개 문구 다듬기", "제품 특징과 제작 의도가 드러나게 고치기"],
              [
                "펀딩·SNS 초안 만들기",
                "등록한 정보를 바탕으로 글의 초안 준비하기",
              ],
              [
                "다음 할 일 정리하기",
                "준비할 일과 확인할 조건을 목록으로 만들기",
              ],
              [
                "일정으로 연결하기",
                "제안한 내용과 날짜를 확인하고 직접 등록하기",
              ],
            ].map(([a, b]) => (
              <div className="assistant-capability" key={a}>
                <strong>{a}</strong>
                <p>{b}</p>
              </div>
            ))}
            <p className="assistant-hint">
              답변에 사용한 자료는 답변 아래에서 확인해요.
            </p>
          </details>
        </>
      ) : (
        <>
          <div className="assistant-history-heading">
            <h3>지난 대화</h3>
            <button
              onClick={() => {
                setMobilePanel(null);
                setAllHistory(true);
              }}
            >
              전체 대화 보기
            </button>
          </div>
          {history}
          <p className="assistant-hint">
            제목을 누르면 이전 대화를 이어갈 수 있어요.
          </p>
        </>
      )}
    </>
  );
  return (
    <div className="assistant-workspace">
      <header className="assistant-header">
        <h1>{current?.name || "AI 어시"}</h1>
        <div>
          <Button onClick={() => showPanel("info")}>참고 정보</Button>
          <Button onClick={() => showPanel("history")}>지난 대화</Button>
          {messages.length > 0 && <Button onClick={newChat}>＋ 새 대화</Button>}
        </div>
      </header>
      <div className="assistant-body">
        <section className="assistant-main">
          <div className="assistant-messages" ref={viewport}>
            {!messages.length && (
              <div className="assistant-start">
                <h2>제품으로 무엇을 준비할까요?</h2>
                <p>
                  {product?.name || "등록한 제품"} 정보로 초안을 만들거나,
                  필요한 일을 정리해요.
                </p>
                <div className="assistant-start-cards">
                  <button onClick={funding}>
                    <strong>펀딩 문서 만들기</strong>
                    <p>리워드와 제작 계획의 초안을 준비해요.</p>
                    <span>제품 선택으로 →</span>
                  </button>
                  <button onClick={() => sns(current?.id, project?.id)}>
                    <strong>SNS 글 작성</strong>
                    <p>목적과 말투에 맞는 게시글을 준비해요.</p>
                    <span>SNS 초안 준비 →</span>
                  </button>
                  <button
                    onClick={() =>
                      send("확인할 내용을 두 가지 할 일로 정리해줘.")
                    }
                  >
                    <strong>할 일 정리</strong>
                    <p>준비할 일을 확인하고 일정에 등록해요.</p>
                    <span>할 일 제안받기 →</span>
                  </button>
                </div>
                {product && (
                  <Button onClick={() => open(product)}>제품 정보 보기</Button>
                )}
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`assistant-message ${m.role}`}>
                <div>
                  {!!m.images?.length && (
                    <span className="assistant-photos">
                      {m.images.map((src, j) => (
                        <img key={j} src={src} alt={`붙인 사진 ${j + 1}`} />
                      ))}
                    </span>
                  )}
                  {m.role === "assistant" ? <ChatText text={m.text} /> : m.text}
                </div>
                {m.role === "assistant" && !!m.sources?.length && (
                  <p className="assistant-sources">
                    참고한 자료 · {m.sources.slice(0, 4).join(", ")}
                    {m.sources.length > 4 ? ` 외 ${m.sources.length - 4}개` : ""}
                  </p>
                )}
                {m.role === "assistant" && (
                  <div className="assistant-message-actions">
                    <button
                      onClick={() =>
                        navigator.clipboard
                          .writeText(plainChatText(m.text))
                          .then(() => notify("복사했어요."))
                          .catch(() => notify("복사 권한을 확인해 주세요."))
                      }
                    >
                      ▢ 복사
                    </button>
                    <button
                      onClick={() =>
                        send("확인할 내용을 두 가지 할 일로 정리해줘.")
                      }
                    >
                      할 일로 정리
                    </button>
                    <button
                      onClick={() => {
                        const name = `${current?.name || "AI 대화"} 답변`;
                        mutate((s) => ({
                          ...saveEntry(
                            s,
                            "reference",
                            {
                              자료이름: name,
                              유형: "기록",
                              내용: plainChatText(m.text),
                              projectId: project?.id || "",
                            },
                            name,
                          ),
                          selected: s.selected,
                        }));
                        notify(
                          "참고 자료에 저장했어요. 다음 대화와 문서 작성에서 다시 쓸 수 있어요.",
                        );
                      }}
                    >
                      자료로 저장
                    </button>
                    <button
                      onClick={() =>
                        sns(current?.id, project?.id, plainChatText(m.text).slice(0, 800))
                      }
                    >
                      SNS 글로 쓰기
                    </button>
                  </div>
                )}
                {m.proposalId && proposals.length > 0 && (
                  <div className="assistant-proposals">
                    <h3>AI가 제안한 할 일·날짜</h3>
                    {proposals.map((p) => (
                      <p key={p.id}>
                        {p.date.slice(5).replace("-", "월 ")}일 · {p.title}
                        {p.registered ? " · 등록 완료" : ""}
                      </p>
                    ))}
                    <div className="row">
                      {proposals.some((p) => p.registered) ? (
                        <Button
                          primary
                          onClick={() =>
                            schedule(proposals.find((p) => p.registered)?.date)
                          }
                        >
                          등록된 할 일 보기
                        </Button>
                      ) : (
                        <>
                          <Button primary onClick={() => setConfirm(true)}>
                            내용·날짜 확인하기
                          </Button>
                          <Button
                            onClick={() =>
                              changeText(
                                "다른 날짜나 추가 조건을 알려드릴게요.",
                              )
                            }
                          >
                            먼저 더 이야기하기
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
            {busy && (
              <div className="assistant-message assistant">
                <p>답변을 준비하고 있어요…</p>
                <button
                  onClick={() => {
                    generation.current++;
                    setBusy(false);
                  }}
                >
                  생성 중지
                </button>
              </div>
            )}
          </div>
          <div className="assistant-input-area">
            <label htmlFor="ai-message">AI에게 질문하기</label>
            <div
              className="assistant-composer"
              onDragOver={(e) => !DEMO && e.preventDefault()}
              onDrop={(e) => {
                if (DEMO) return;
                e.preventDefault();
                void addPhotos(Array.from(e.dataTransfer.files));
              }}
            >
              {!!photos.length && (
                <div className="assistant-photos assistant-photos-draft">
                  {photos.map((src, i) => (
                    <span key={i}>
                      <img src={src} alt={`붙일 사진 ${i + 1}`} />
                      <button
                        aria-label={`사진 ${i + 1} 빼기`}
                        onClick={() => setPhotos((p) => p.filter((_, j) => j !== i))}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
              <textarea
                onPaste={(e) => {
                  if (DEMO) return;
                  const files = Array.from(e.clipboardData.files);
                  if (files.length) {
                    e.preventDefault();
                    void addPhotos(files);
                  }
                }}
                id="ai-message"
                aria-label="AI 메시지"
                value={text}
                placeholder={
                  messages.length
                    ? "이어서 질문하거나 다음 작업을 요청하세요."
                    : "제품이나 작업에 관해 궁금한 점을 물어보세요."
                }
                onChange={(e) => changeText(e.target.value)}
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter" &&
                    !e.shiftKey &&
                    !e.nativeEvent.isComposing
                  ) {
                    e.preventDefault();
                    send();
                  }
                }}
              />
              <div className="assistant-composer-footer">
                <div>
                  <Button onClick={references}>☷ 참고 범위</Button>
                  {!DEMO && (
                    <>
                      <Button
                        onClick={() => photoInput.current?.click()}
                        disabled={photos.length >= MAX_PHOTOS || busy}
                      >
                        사진 첨부
                      </Button>
                      <input
                        ref={photoInput}
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/gif"
                        multiple
                        hidden
                        onChange={(e) => {
                          void addPhotos(Array.from(e.target.files || []));
                          e.target.value = "";
                        }}
                      />
                    </>
                  )}
                  <span>
                    {refs.length
                      ? `자료 ${refs.length}개 참고 중`
                      : "참고할 자료를 골라 주세요"}
                  </span>
                </div>
                <Button
                  primary
                  onClick={() => send()}
                  disabled={(!text.trim() && !photos.length) || busy}
                >
                  보내기
                </Button>
              </div>
            </div>
            <p className="assistant-disclaimer">
              AI 답변은 틀릴 수 있어요. 문서나 일정에 반영하기 전에 확인해
              주세요.
            </p>
          </div>
        </section>
        <aside className="assistant-context">{contextContents}</aside>
      </div>
      {mobilePanel && (
        <Modal
          title={mobilePanel === "info" ? "참고 정보" : "지난 대화"}
          onClose={() => setMobilePanel(null)}
        >
          <div className="assistant-modal-context">{contextContents}</div>
        </Modal>
      )}
      {allHistory && (
        <Modal title="지난 대화" onClose={() => setAllHistory(false)}>
          <Field label="대화 검색" value={query} onChange={setQuery} />
          {history}
          <Button
            onClick={() => {
              newChat();
              setAllHistory(false);
            }}
          >
            새 대화
          </Button>
        </Modal>
      )}
      {confirm && (
        <Modal
          className="assistant-task-dialog"
          title="AI가 제안한 할 일 확인"
          onClose={() => setConfirm(false)}
        >
          <p>내용과 날짜를 수정하고, 등록할 할 일만 선택해 주세요.</p>
          <div className="assistant-task-columns" aria-hidden="true">
            <span>등록</span>
            <span>할 일 내용</span>
            <span>날짜</span>
          </div>
          {proposals.map((p) => (
            <div className="assistant-task-row" key={p.id}>
              <label>
                <input
                  type="checkbox"
                  aria-label={`등록: ${p.title}`}
                  checked={p.selected}
                  disabled={!!p.registered}
                  onChange={(e) =>
                    editProposal(p.id, { selected: e.target.checked })
                  }
                />
                <span className="sr-only">이 할 일 등록</span>
              </label>
              <Field
                label="할 일 내용"
                hideLabel
                disabled={!!p.registered}
                value={p.title}
                onChange={(title) => editProposal(p.id, { title })}
              />
              <Field
                label="날짜"
                hideLabel
                disabled={!!p.registered}
                type="date"
                value={p.date}
                onChange={(date) => editProposal(p.id, { date })}
              />
            </div>
          ))}
          <div className="row">
            <Button onClick={() => setConfirm(false)}>취소</Button>
            <Button primary onClick={register}>
              선택한 할 일 등록
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
