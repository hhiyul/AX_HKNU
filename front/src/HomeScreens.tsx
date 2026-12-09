import { useState, useEffect } from "react";
import {
  brandOverview,
  savedLabel,
  projectGoal,
  attentionLabels,
  overviewMessage,
  type AttentionGroup,
} from "./homeData";
import { workspaceDate } from "./workspaceData";
import { Button } from "./components";
import { valueOf, type Store, type Brand, type Entry } from "./model";
export type HomeTask = "product" | "funding" | "plan" | "sns" | "chat";
const tasks: [HomeTask, string, string, string][] = [
  ["product", "제품 등록", "제품의 정보와 사진, 옵션을 정리해요.", "products"],
  ["funding", "펀딩 페이지", "제품의 이야기를 상세페이지로 만들어요.", "docs"],
  ["plan", "사업계획서", "아이디어와 실행 계획을 구체화해요.", "projects"],
  ["sns", "SNS 글", "브랜드다운 소개글을 준비해요.", "chat"],
];
const kindLabels: Record<string, string> = {
  project: "프로젝트",
  product: "제품",
  document: "문서",
  chat: "AI 대화",
  schedule: "일정",
  accounting: "정산",
};
function Mark({ brand }: { brand: Brand }) {
  return brand.image ? (
    <img className="home-brand-mark" src={brand.image} alt="" />
  ) : (
    <span className="home-brand-mark">{Array.from(brand.name)[0]}</span>
  );
}
function Pic({ icons, name }: { icons: Record<string, string>; name: string }) {
  return icons[name] ? <img src={icons[name]} alt="" /> : <span>＋</span>;
}
export function PlatformHome({
  state,
  icons,
  choose,
  add,
  start,
  open,
  settings,
}: {
  state: Store;
  icons: Record<string, string>;
  choose: (id: string) => void;
  add: () => void;
  start: (t: HomeTask) => void;
  open: (e: Entry) => void;
  settings: () => void;
}) {
  const recent = state.entries
    .filter(
      (e) => !e.deleted && ["document", "project", "product"].includes(e.kind),
    )
    .sort((a, b) =>
      (b.updated || b.created).localeCompare(a.updated || a.created),
    )
    .slice(0, 3);
  return (
    <div className="platform-home">
      <div className="platform-topline">
        <span>
          AX <b>WORKSPACE</b>
        </span>
        <button onClick={settings}>설정 ↗</button>
      </div>
      <header className="home-welcome">
        <div>
          <p className="home-eyebrow">나의 크리에이티브 워크스페이스</p>
          <h1>
            브랜드의 다음 이야기를
            <br />
            시작해 볼까요?
          </h1>
          <p>작업할 브랜드를 고르고, 아이디어를 하나씩 완성해 보세요.</p>
        </div>
        <Button primary onClick={add}>
          ＋ 새 브랜드 등록
        </Button>
      </header>
      <section className="home-section">
        <div className="home-section-title">
          <h2>
            내 브랜드 <span>{state.brands.length}</span>
          </h2>
          <p>브랜드별로 작업이 따로 보관돼요.</p>
        </div>
        <div className="home-brands-grid">
          {state.brands.map((b) => {
            const entries = state.entries.filter(
              (e) => e.brandId === b.id && !e.deleted,
            );
            return (
              <button
                className="home-brand-card"
                key={b.id}
                onClick={() => choose(b.id)}
                aria-label={`${b.name} 작업 공간 열기`}
              >
                <div className="home-brand-card-top">
                  <Mark brand={b} />
                  <span className="home-card-arrow">↗</span>
                </div>
                <h3>{b.name}</h3>
                <p className="home-brand-category">
                  {valueOf(b.fields, "작업 분야") || "나만의 브랜드"}
                </p>
                <p className="home-brand-intro">
                  {valueOf(b.fields, "한 줄 소개") ||
                    "브랜드의 새로운 작업을 시작해 보세요."}
                </p>
                <div className="home-brand-stats">
                  <span>
                    프로젝트{" "}
                    <b>{entries.filter((e) => e.kind === "project").length}</b>
                  </span>
                  <span>
                    제품{" "}
                    <b>{entries.filter((e) => e.kind === "product").length}</b>
                  </span>
                  <span>
                    문서{" "}
                    <b>{entries.filter((e) => e.kind === "document").length}</b>
                  </span>
                </div>
              </button>
            );
          })}
          {state.brands.length === 0 && (
            <button className="home-brand-card home-add-card" onClick={add}>
              <span>＋</span>
              <h3>첫 브랜드 만들기</h3>
              <p>이름 하나로 시작할 수 있어요.</p>
            </button>
          )}
        </div>
      </section>
      <section className="home-section">
        <div className="home-section-title">
          <h2>무엇을 만들어 볼까요?</h2>
          <p>브랜드를 선택한 뒤 바로 시작할 수 있어요.</p>
        </div>
        <div className="home-actions-grid">
          {tasks.map(([key, title, description, icon]) => (
            <button
              className="home-action-card"
              key={key}
              onClick={() => start(key)}
            >
              <span className="home-action-icon">
                <Pic icons={icons} name={icon} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="home-action-link">
                시작하기 <span>→</span>
              </span>
            </button>
          ))}
        </div>
      </section>
      <section className="home-section">
        <div className="home-section-title">
          <h2>최근 작업 이어가기</h2>
        </div>
        <div className="home-recent-grid">
          {recent.map((e) => {
            const b = state.brands.find((b) => b.id === e.brandId);
            return (
              <button
                className="home-recent-card"
                key={e.id}
                onClick={() => open(e)}
              >
                <span className="home-recent-kind">
                  {kindLabels[e.kind] || "작업"}
                </span>
                <h3>{e.name}</h3>
                <div>
                  <span>{b?.name}</span>
                  <span>이어서 열기 →</span>
                </div>
              </button>
            );
          })}
          {!recent.length && (
            <p className="home-muted">
              작업을 시작하면 이곳에서 바로 이어갈 수 있어요.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
export function BrandHome({
  state,
  brand,
  icons,
  platform,
  create,
  nav,
  open,
  edit,
  start,
}: {
  state: Store;
  brand?: Brand;
  icons: Record<string, string>;
  platform: () => void;
  create: (kind: "project" | "document") => void;
  nav: (s: string) => void;
  open: (e: Entry) => void;
  edit: () => void;
  start: (task: HomeTask) => void;
}) {
  const [attention, setAttention] = useState<AttentionGroup | "auto">("auto");
  useEffect(() => setAttention("auto"), [brand?.id]);
  if (!brand)
    return (
      <div className="page">
        <h1>브랜드를 선택해 주세요.</h1>
        <Button onClick={platform}>AX 홈에서 브랜드 선택</Button>
      </div>
    );
  const data = brandOverview(state, brand.id),
    group = attention === "auto" ? data.defaultGroup : attention;
  const today = workspaceDate();
  const message = overviewMessage(data);
  const actionFor = (e: Entry) =>
    e.kind === "document"
      ? e.status === "작성 완료"
        ? "문서 보기"
        : "이어서 작성"
      : e.kind === "product"
        ? "제품 정보"
        : "대화 이어가기";
  return (
    <div className="workspace-overview brand-home">
      <header className="overview-header">
        <div className="overview-status">
          <h1>{message.title}</h1>
          <p>{message.description}</p>
        </div>
        <div>
          <Button className="overview-brand-edit" onClick={edit}>
            브랜드 정보
          </Button>
        </div>
      </header>
      <div className="overview-layout">
        <div className="overview-main">
          <section aria-labelledby="recent-work-heading">
            <div className="overview-section-heading">
              <h2 id="recent-work-heading">이어서 작업하기</h2>
              <span>최근 저장한 작업</span>
            </div>
            <div className="overview-recent-list">
              {data.recent.map((e) => (
                <button
                  className="overview-work-row"
                  key={e.id}
                  onClick={() => open(e)}
                  aria-label={`${e.name} ${actionFor(e)}`}
                >
                  <span className="overview-work-icon">
                    <Pic
                      icons={icons}
                      name={
                        e.kind === "document"
                          ? "docs"
                          : e.kind === "product"
                            ? "products"
                            : "chat"
                      }
                    />
                  </span>
                  <span className="overview-work-copy">
                    <strong>{e.name}</strong>
                    <span>
                      {e.kind === "document"
                        ? e.fields.양식 || "문서"
                        : kindLabels[e.kind]}{" "}
                      · {e.status}
                      <span className="overview-saved">
                        {savedLabel(e, today)}
                      </span>
                    </span>
                  </span>
                  <span className="overview-row-action">
                    {actionFor(e)} <span aria-hidden="true">→</span>
                  </span>
                </button>
              ))}
              {!data.recent.length && (
                <div className="overview-empty">
                  <strong>아직 이어갈 작업이 없어요.</strong>
                  <p>오른쪽 새 작업에서 제품이나 문서를 만들어 보세요.</p>
                </div>
              )}
            </div>
          </section>
          <section aria-labelledby="brand-project-heading">
            <div className="overview-section-heading">
              <h2 id="brand-project-heading">
                프로젝트 <span>{data.projects.length}</span>
              </h2>
              <button
                className="overview-text-button"
                onClick={() => nav("projects")}
              >
                전체 보기 →
              </button>
            </div>
            <div className="overview-project-list">
              {data.projects.length ? (
                <table>
                  <thead>
                    <tr>
                      <th>프로젝트</th>
                      <th>목표일</th>
                      <th>연결 자료</th>
                      <th>
                        <span className="sr-only">열기</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.projects.map((e) => {
                      const counts = data.projectCounts(e);
                      return (
                        <tr key={e.id}>
                          <td>
                            <button
                              className="overview-project-name"
                              onClick={() => open(e)}
                            >
                              {e.name}
                            </button>
                            <span className="overview-project-purpose">
                              {valueOf(e.fields, "목적") || "프로젝트"}
                            </span>
                          </td>
                          <td>{projectGoal(e)}</td>
                          <td>
                            제품 {counts.products} · 문서 {counts.documents}
                          </td>
                          <td>
                            <button
                              className="overview-text-button"
                              onClick={() => open(e)}
                              aria-label={`${e.name} 프로젝트 열기`}
                            >
                              열기 →
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <div className="overview-empty">
                  <strong>진행할 프로젝트를 만들어 보세요.</strong>
                  <p>
                    이번 작업의 목표를 정하고 제품·문서를 함께 모을 수 있어요.
                  </p>
                  <Button onClick={() => create("project")}>
                    프로젝트 만들기
                  </Button>
                </div>
              )}
            </div>
          </section>
        </div>
        <aside
          className="overview-attention"
          aria-labelledby="attention-heading"
        >
          <div className="overview-section-heading">
            <h2 id="attention-heading">오늘 확인할 일</h2>
            <button
              className="overview-text-button"
              onClick={() => nav("schedule")}
            >
              일정 보기 →
            </button>
          </div>
          <div className="overview-attention-panel">
            <div className="overview-attention-counts">
              {(["overdue", "today", "review"] as AttentionGroup[]).map(
                (key) => (
                  <button
                    key={key}
                    aria-pressed={group === key}
                    onClick={() => setAttention(key)}
                  >
                    <span>{attentionLabels[key]}</span>
                    <strong>{data.groups[key].length}</strong>
                  </button>
                ),
              )}
            </div>
            <div className="overview-attention-heading">
              <span>{attentionLabels[group]}</span>
              {group !== "upcoming" && data.groups.upcoming.length > 0 && (
                <button onClick={() => setAttention("upcoming")}>
                  다음 일정
                </button>
              )}
            </div>
            {data.groups[group].slice(0, 4).map((e) => (
              <button
                className="overview-attention-row"
                key={e.id}
                onClick={() => open(e)}
              >
                <span className={`overview-attention-marker ${group}`} />
                <span>
                  <strong>{e.name}</strong>
                  <small>
                    {e.kind === "document"
                      ? "확인 후 문서에 반영해 주세요."
                      : `${e.fields.마감일 || e.fields.종료일 || e.fields.날짜} · ${e.status}`}
                  </small>
                </span>
                <span aria-hidden="true">›</span>
              </button>
            ))}
            {!data.groups[group].length && (
              <div className="overview-attention-empty">
                {group === "today"
                  ? "오늘 예정된 일정이 없어요."
                  : group === "overdue"
                    ? "기한이 지난 할 일이 없어요."
                    : group === "review"
                      ? "검토할 문서가 없어요."
                      : "다가오는 일정이 없어요."}
              </div>
            )}
            {data.groups[group].length > 4 && (
              <button
                className="overview-attention-more"
                onClick={() =>
                  nav(group === "review" ? "docs" : "schedule-list")
                }
              >
                {data.groups[group].length - 4}개 더 보기 →
              </button>
            )}
          </div>
          <section
            className="overview-new-work"
            aria-labelledby="new-work-heading"
          >
            <h2 id="new-work-heading">새 작업</h2>
            <div className="overview-new-work-grid">
              {[
                {
                  label: "새 프로젝트",
                  icon: "projects",
                  run: () => create("project"),
                },
                {
                  label: "제품 등록",
                  icon: "products",
                  run: () => start("product"),
                },
                {
                  label: "문서 작성",
                  icon: "docs",
                  run: () => create("document"),
                },
                { label: "AI 대화", icon: "chat", run: () => start("chat") },
              ].map((item) => (
                <button key={item.label} onClick={item.run}>
                  <Pic icons={icons} name={item.icon} />
                  <span>{item.label}</span>
                  <span aria-hidden="true">＋</span>
                </button>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
