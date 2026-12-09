import { useState } from "react";
import {
  FileText,
  Sparkles,
  Save,
  Copy,
  ImagePlus,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { Button, Field, PageHeader, PageActions, fileData } from "./components";
import { saveEntry, valueOf, type Store, type Fields } from "./model";
import { DEMO, suggest } from "./server";
import { workspaceDate, addDays } from "./workspaceData";
const TONES = ["따뜻한", "담백한", "경쾌한", "전문적인"];
const TONE_LINES: Record<string, [string, string]> = {
  따뜻한: ["오늘은 정성껏 준비한 이야기를 들려드릴게요.", "따뜻한 관심 늘 고맙습니다."],
  담백한: ["준비한 소식을 전합니다.", "자세한 내용은 프로필 링크에서 확인해 주세요."],
  경쾌한: ["반가운 소식 들고 왔어요!", "많이 구경하러 와 주세요!"],
  전문적인: ["제작 과정과 사양을 정리해 안내드립니다.", "문의는 메시지로 남겨 주시면 확인 후 답변드립니다."],
};
import ImageEditor from "./ImageEditor";
export default function SnsWorkflow({
  state,
  mutate,
  screen,
  go,
  notify,
  task,
  openChat,
}: {
  state: Store;
  mutate: (fn: (s: Store) => Store) => void;
  screen: string;
  go: (s: string) => void;
  notify: (s: string) => void;
  task: (name: string, date: string, projectId: string) => void;
  openChat: (id: string) => void;
}) {
  const [editingImage, setEditingImage] = useState(false);
  const [busy, setBusy] = useState(false);
  const brand = state.brands.find((b) => b.id === state.activeBrandId),
    doc = state.entries.find(
      (e) =>
        e.id === state.selected.document &&
        e.brandId === state.activeBrandId &&
        e.kind === "document" &&
        e.fields.양식 === "SNS 글",
    );
  const scope = `${state.activeBrandId}:document:${doc?.id || "new"}`,
    f = state.drafts[scope] || doc?.fields || {},
    products = state.entries.filter(
      (e) =>
        e.kind === "product" && e.brandId === state.activeBrandId && !e.deleted,
    ),
    ids = (f.productIds || "").split(",").filter(Boolean),
    chosen = products.filter((e) => ids.includes(e.id));
  const change = (patch: Fields) =>
    mutate((s) => ({
      ...s,
      drafts: { ...s.drafts, [scope]: { ...f, ...s.drafts[scope], ...patch } },
    }));
  const tone =
    f.tone ||
    valueOf(brand?.fields || {}, "브랜드 말투")
      .split(", ")
      .find((t) => TONES.includes(t)) ||
    "따뜻한";
  const convId = f.convId || doc?.fields.convId || "";
  const generate = async () => {
    if (busy) return;
    const purpose = f.purpose || "제품 소개",
      [intro, outro] = TONE_LINES[tone] || TONE_LINES.따뜻한,
      base = chosen.length
        ? `${brand?.name}의 ${chosen.map((e) => e.name).join(", ")}를 소개해요.\n\n${chosen.map((e) => `${e.name}\n${valueOf(e.fields, "제작 의도", "제작의도", "제품 설명", "제품설명") || ""}\n${valueOf(e.fields, "소재")}${valueOf(e.fields, "크기") ? ` · ${valueOf(e.fields, "크기")}` : ""}\n${Number(valueOf(e.fields, "기본 판매가", "기본판매가") || 0).toLocaleString()}원`).join("\n\n")}\n\n${f.안내사항 || "주문과 제작 기간이 궁금하다면 메시지로 문의해 주세요."}`
        : `${brand?.name}의 ${purpose}을 전합니다.\n\n${brand?.fields["한 줄 소개"] || ""}\n${f.안내사항 || "작업실에서 준비하고 있는 이야기를 차근차근 전할게요."}`;
    let body = `${intro}\n\n${base}\n\n${outro}`,
      fromAi = false;
    if (!DEMO && state.activeBrandId) {
      setBusy(true);
      notify("목적과 말투에 맞춰 AI가 초안을 쓰고 있어요.");
      try {
        body = await suggest({
          brandId: state.activeBrandId,
          projectId: f.projectId || doc?.projectId || undefined,
          kind: "sns",
          field: "SNS 본문",
          text: base,
          request: `'${purpose}' 목적의 SNS 게시글로, '${tone}' 말투에 맞게 다듬어 주세요. 적힌 사실(제품명·가격·소재·일정)은 바꾸지 말고, 해시태그는 넣지 마세요.`,
          context: [
            { label: "브랜드", value: brand?.name || "" },
            { label: "브랜드 소개", value: brand?.fields["한 줄 소개"] || "" },
            { label: "글 목적", value: purpose },
            { label: "말투", value: tone },
            { label: "추가 안내", value: f.안내사항 || "" },
          ],
        });
        fromAi = true;
      } catch {
        notify("AI 초안을 받지 못해 등록한 정보로 기본 초안을 만들었어요.");
      } finally {
        setBusy(false);
      }
    }
    change({
      양식: "SNS 글",
      tone,
      문서명: f.문서명 || `${brand?.name} ${purpose}`,
      "SNS 본문": body,
      해시태그: [
        brand?.name,
        brand?.fields["작업 분야"],
        ...chosen.map((e) => e.name),
      ]
        .filter(Boolean)
        .map((s) => "#" + s!.replace(/\s+/g, ""))
        .join(" "),
    });
    go("179:22592");
    if (fromAi || DEMO)
      notify(`'${purpose}' 목적, '${tone}' 말투로 초안을 준비했어요. 확인하고 고쳐 주세요.`);
  };
  const postDate = f.게시일 || addDays(workspaceDate(), 1);
  if (editingImage)
    return (
      <ImageEditor
        source={f.image || ""}
        save={(image) => change({ image })}
        close={() => setEditingImage(false)}
        notify={notify}
      />
    );
  if (screen === "179:22634")
    return (
      <div className="page form-page sns-saved">
        <CheckCircle2 size={32} />
        <PageHeader
          title="SNS 글을 문서에 저장했어요."
          description={doc?.name || f.문서명}
        />
        <p>저장한 글은 문서 관리에서 다시 열어 수정할 수 있어요.</p>
        <section className="card stack sns-schedule">
          <h2>게시할 날짜를 일정에 넣어 둘까요?</h2>
          <p className="muted">
            SNS에 바로 올라가지는 않아요. 날짜를 정해 두면 그날 할 일로 알려 드려요.
          </p>
          <div className="row">
            <Field
              label="게시할 날짜"
              type="date"
              value={postDate}
              onChange={(v) => change({ 게시일: v })}
            />
            <Button
              primary
              onClick={() =>
                task(
                  `SNS 게시 · ${doc?.name || f.문서명 || "SNS 글"}`,
                  postDate,
                  doc?.projectId || f.projectId || "",
                )
              }
            >
              일정에 추가
            </Button>
          </div>
        </section>
        <PageActions>
          <Button onClick={() => go("179:22592")}>계속 수정</Button>
          {convId && (
            <Button onClick={() => openChat(convId)}>대화로 돌아가기</Button>
          )}
          <Button onClick={() => go("179:27446")}>문서 목록 보기</Button>
        </PageActions>
      </div>
    );
  const setup = screen === "179:22547";
  return (
    <div className="page sns-workspace">
      <PageHeader
        title={setup ? "SNS 글 작성" : f.문서명 || doc?.name || "SNS 글 편집"}
        description={`${brand?.name || "브랜드"} · ${setup ? "목적과 말투, 참고 제품을 고르고 초안을 준비해요." : `${f.purpose || "제품 소개"} · ${tone} 말투 · 내용을 확인하고 문서에 저장하세요.`}`}
        actions={
          setup ? (
            convId ? (
              <Button onClick={() => openChat(convId)}>
                <ArrowLeft size={15} />
                대화로 돌아가기
              </Button>
            ) : null
          ) : (
            <Button onClick={() => go("179:22547")}>
              <ArrowLeft size={15} />
              작성 설정
            </Button>
          )
        }
      />
      {setup ? (
        <div className="sns-setup">
          <Field
            label="문서 제목"
            value={f.문서명 || ""}
            onChange={(v) => change({ 문서명: v })}
            placeholder="예: 겨울 선물 기획전 소개"
          />
          <fieldset className="sns-purpose">
            <legend>어떤 글을 작성하나요?</legend>
            <div className="row">
              {["제품 소개", "작업실 소식", "행사·판매 안내"].map((p) => (
                <Button
                  key={p}
                  aria-pressed={(f.purpose || "제품 소개") === p}
                  onClick={() => change({ purpose: p })}
                >
                  {p}
                </Button>
              ))}
            </div>
          </fieldset>
          <fieldset className="sns-purpose">
            <legend>어떤 말투로 쓸까요?</legend>
            <div className="row">
              {TONES.map((t) => (
                <Button
                  key={t}
                  aria-pressed={tone === t}
                  onClick={() => change({ tone: t })}
                >
                  {t}
                </Button>
              ))}
            </div>
          </fieldset>
          <section>
            <h2>
              참고할 제품 <span>선택</span>
            </h2>
            <div className="sns-products">
              {products.map((e) => (
                <label key={e.id}>
                  <input
                    type="checkbox"
                    checked={ids.includes(e.id)}
                    onChange={(ev) =>
                      change({
                        productIds: (ev.target.checked
                          ? [...ids, e.id]
                          : ids.filter((x) => x !== e.id)
                        ).join(","),
                      })
                    }
                  />
                  <span>
                    <strong>{e.name}</strong>
                    <small>{valueOf(e.fields, "소재")}</small>
                  </span>
                </label>
              ))}
            </div>
            {!products.length && (
              <p>등록한 제품이 없어요. 브랜드 소식으로 작성할 수 있어요.</p>
            )}
          </section>
          <Field
            label="추가로 안내할 내용"
            value={f.안내사항 || ""}
            onChange={(v) => change({ 안내사항: v })}
            multiline
            placeholder="행사 날짜, 배송 안내 등 글에 담을 내용을 적어 주세요."
          />
          <PageActions>
            <Button onClick={() => go("179:22592")}>직접 작성</Button>
            <Button primary onClick={generate} disabled={busy}>
              <Sparkles size={15} />
              {busy ? "초안을 쓰는 중…" : "초안 만들기"}
            </Button>
          </PageActions>
        </div>
      ) : (
        <div className="sns-editor-grid">
          <div className="sns-editor-fields">
            <Field
              label="문서 제목"
              value={f.문서명 || doc?.name || ""}
              onChange={(v) => change({ 문서명: v })}
            />
            <Field
              label="SNS 본문"
              value={f["SNS 본문"] ?? f.본문 ?? ""}
              onChange={(v) => change({ "SNS 본문": v })}
              multiline
            />
            <Field
              label="해시태그"
              value={f.해시태그 || ""}
              onChange={(v) => change({ 해시태그: v })}
            />
            <div className="row">
              <label className="btn">
                <ImagePlus size={15} />
                게시 이미지 선택
                <input
                  className="sr-only"
                  aria-label="게시 이미지 선택"
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    try {
                      if (e.target.files?.[0])
                        change({ image: await fileData(e.target.files[0]) });
                    } catch (err) {
                      notify((err as Error).message);
                    }
                  }}
                />
              </label>
              {f.image && (
                <>
                  <Button onClick={() => setEditingImage(true)}>
                    이미지 편집
                  </Button>
                  <Button onClick={() => change({ image: "" })}>
                    이미지 제외
                  </Button>
                </>
              )}
            </div>
            <PageActions>
              <Button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(
                      [f["SNS 본문"] ?? f.본문, f.해시태그]
                        .filter(Boolean)
                        .join("\n\n"),
                    );
                    notify("본문과 해시태그를 복사했어요.");
                  } catch {
                    notify("브라우저에서 복사를 허용해 주세요.");
                  }
                }}
              >
                <Copy size={15} />
                복사
              </Button>
              <Button
                primary
                onClick={() => {
                  const body = f["SNS 본문"] ?? f.본문 ?? "";
                  if (!body.trim()) {
                    notify("SNS 본문을 입력해 주세요.");
                    return;
                  }
                  mutate((s) => {
                    const data = {
                      ...f,
                      문서명: f.문서명 || doc?.name || `${brand?.name} SNS 글`,
                      양식: "SNS 글",
                      "SNS 본문": body,
                      본문: body,
                      status: "작성 완료",
                      projectId: f.projectId || doc?.projectId || "",
                    };
                    const saved = saveEntry(
                      s,
                      "document",
                      data,
                      data.문서명,
                      doc?.id,
                    );
                    return {
                      ...saved,
                      drafts: {
                        ...saved.drafts,
                        [`${s.activeBrandId}:document:${saved.selected.document}`]:
                          data,
                      },
                    };
                  });
                  go("179:22634");
                  notify("SNS 글을 저장했어요.");
                }}
              >
                <Save size={15} />
                문서에 저장
              </Button>
            </PageActions>
          </div>
          <aside className="sns-preview">
            <h2>
              <FileText size={16} />
              미리보기
            </h2>
            <div className="sns-preview-post">
              <strong>{brand?.name}</strong>
              {f.image && <img src={f.image} alt="게시 이미지 미리보기" />}
              <p>
                {f["SNS 본문"] ??
                  f.본문 ??
                  "본문을 입력하면 여기에 미리 표시돼요."}
              </p>
              <small>{f.해시태그}</small>
            </div>
            <Button onClick={generate} disabled={busy}>
              <Sparkles size={15} />
              {busy ? "초안을 쓰는 중…" : "목적·말투로 초안 다시 만들기"}
            </Button>
          </aside>
        </div>
      )}
    </div>
  );
}
