import { useState } from "react";
import {
  FileText,
  Package,
  Plus,
  ArrowRight,
  CalendarDays,
  MessageSquare,
} from "lucide-react";
import { Button, Modal, PageHeader } from "./components";
import { brandEntries, stock, valueOf, type Entry, type Store } from "./model";
import { projectGoal, savedLabel } from "./homeData";
import { workspaceDate } from "./workspaceData";
export default function ProjectHome({
  entry,
  state,
  open,
  edit,
  start,
  link,
}: {
  entry?: Entry;
  state: Store;
  open: (e: Entry) => void;
  edit: () => void;
  start: (kind: "document" | "sns" | "task") => void;
  link: (ids: string[]) => void;
}) {
  const [choosing, setChoosing] = useState(false),
    [chosen, setChosen] = useState<string[]>([]);
  if (!entry || entry.brandId !== state.activeBrandId || entry.deleted)
    return (
      <div className="page">
        <h1>프로젝트를 선택해 주세요.</h1>
      </div>
    );
  const products = brandEntries(state, "product"),
    ids = (entry.fields.productIds || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  const linked = products.filter(
    (e) => ids.includes(e.id) || e.projectId === entry.id,
  );
  const docs = brandEntries(state, "document").filter(
    (e) => e.projectId === entry.id,
  );
  const tasks = brandEntries(state, "schedule")
    .filter((e) => e.projectId === entry.id)
    .sort((a, b) =>
      (a.fields.날짜 || "9999").localeCompare(b.fields.날짜 || "9999"),
    );
  const recent = docs
    .slice()
    .sort((a, b) =>
      (b.updated || b.created).localeCompare(a.updated || a.created),
    )
    .slice(0, 4);
  const newActions = (
    <div className="project-home-starts">
      <Button
        onClick={() => {
          setChosen(linked.map((e) => e.id));
          setChoosing(true);
        }}
      >
        <Package size={17} />
        제품 연결
      </Button>
      <Button onClick={() => start("document")}>
        <FileText size={17} />
        문서 작성
      </Button>
      <Button onClick={() => start("sns")}>
        <MessageSquare size={17} />
        SNS 글 작성
      </Button>
    </div>
  );
  return (
    <div className="page project-home">
      <PageHeader
        title={entry.name}
        description={
          valueOf(entry.fields, "목표") || valueOf(entry.fields, "소개", "목적")
        }
        actions={<Button onClick={edit}>프로젝트 정보 수정</Button>}
      />
      <div className="project-home-meta">
        <span>
          <CalendarDays size={16} />
          목표일 <strong>{projectGoal(entry)}</strong>
        </span>
        <span>
          제품 {linked.length} · 문서 {docs.length} · 할 일 {tasks.length}
        </span>
      </div>
      {!linked.length && !docs.length && !tasks.length ? (
        <section className="project-home-welcome">
          <h2>어떤 작업부터 시작할까요?</h2>
          <p>제품을 연결하거나 이 프로젝트에 필요한 글을 작성해 보세요.</p>
          {newActions}
          <Button
            className="project-home-task-start"
            onClick={() => start("task")}
          >
            <Plus size={15} />할 일부터 추가하기
          </Button>
        </section>
      ) : null}
      {(linked.length > 0 || docs.length > 0 || tasks.length > 0) && (
        <div className="project-home-columns">
          <div className="project-home-main">
            {recent.length > 0 && (
              <section>
                <h2>이어서 작업하기</h2>
                <div className="project-home-list">
                  {recent.map((e) => (
                    <button key={e.id} onClick={() => open(e)}>
                      <FileText size={19} />
                      <span>
                        <strong>{e.name}</strong>
                        <small>
                          {e.fields.양식 || "문서"} · {e.status} ·{" "}
                          {savedLabel(e, workspaceDate())}
                        </small>
                      </span>
                      <ArrowRight size={17} />
                    </button>
                  ))}
                </div>
              </section>
            )}
            {(linked.length > 0 || docs.length > 0 || tasks.length > 0) && (
              <section>
                <div className="project-home-section-heading">
                  <h2>
                    연결 제품 <span>{linked.length}</span>
                  </h2>
                  <Button
                    onClick={() => {
                      setChosen(linked.map((e) => e.id));
                      setChoosing(true);
                    }}
                  >
                    제품 연결
                  </Button>
                </div>
                {linked.length ? (
                  <div className="project-home-list">
                    {linked.map((e) => (
                      <button key={e.id} onClick={() => open(e)}>
                        {e.fields.image ? (
                          <img src={e.fields.image} alt="" />
                        ) : (
                          <Package size={19} />
                        )}
                        <span>
                          <strong>{e.name}</strong>
                          <small>
                            {valueOf(e.fields, "소재")} · 재고 {stock(e)}개
                          </small>
                        </span>
                        <ArrowRight size={17} />
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="project-home-empty">
                    아직 연결한 제품이 없어요. 기존 제품을 연결할 수 있어요.
                  </p>
                )}
              </section>
            )}
          </div>
          <aside className="project-home-aside">
            <section>
              <div className="project-home-section-heading">
                <h2>할 일과 일정</h2>
                <Button onClick={() => start("task")}>
                  <Plus size={15} />할 일 추가
                </Button>
              </div>
              {tasks.length ? (
                <div className="project-home-list">
                  {tasks.map((e) => (
                    <button key={e.id} onClick={() => open(e)}>
                      <span>
                        <strong>{e.name}</strong>
                        <small>
                          {e.fields.날짜 || "날짜 미정"} · {e.status}
                        </small>
                      </span>
                      <ArrowRight size={16} />
                    </button>
                  ))}
                </div>
              ) : (
                <p className="project-home-empty">
                  다음에 준비할 일을 추가해 보세요.
                </p>
              )}
            </section>
            {(linked.length > 0 || docs.length > 0 || tasks.length > 0) && (
              <section className="project-home-new">
                <h2>새 작업</h2>
                <Button onClick={() => start("document")}>
                  <FileText size={17} />
                  문서 작성
                </Button>
                <Button onClick={() => start("sns")}>
                  <MessageSquare size={17} />
                  SNS 글 작성
                </Button>
                <Button onClick={() => start("task")}>
                  <Plus size={17} />할 일 추가
                </Button>
              </section>
            )}
          </aside>
        </div>
      )}
      {choosing && (
        <Modal title="연결 제품 선택" onClose={() => setChoosing(false)}>
          <p>이 프로젝트에서 사용할 제품을 선택하세요.</p>
          <div className="project-home-product-picker">
            {products.map((p) => (
              <label key={p.id}>
                <input
                  type="checkbox"
                  checked={chosen.includes(p.id)}
                  onChange={() =>
                    setChosen(
                      chosen.includes(p.id)
                        ? chosen.filter((id) => id !== p.id)
                        : [...chosen, p.id],
                    )
                  }
                />
                <span>{p.name}</span>
              </label>
            ))}
            {!products.length && (
              <p>등록한 제품이 없어요. 제품 관리에서 제품을 등록해 주세요.</p>
            )}
          </div>
          <div className="row">
            <Button onClick={() => setChoosing(false)}>취소</Button>
            <Button
              primary
              onClick={() => {
                link(chosen);
                setChoosing(false);
              }}
            >
              선택 적용
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
