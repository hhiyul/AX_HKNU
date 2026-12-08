import { useState } from "react";
import { Button, Field } from "./components";
import { valueOf, type Fields, type Entry } from "./model";
export default function ProjectCreate({
  fields: f,
  setField,
  brandName,
  products,
  save,
  cancel,
  editing = false,
}: {
  fields: Fields;
  setField: (k: string, v: string) => void;
  brandName: string;
  products: Entry[];
  save: () => void;
  cancel: () => void;
  editing?: boolean;
}) {
  const [errors, setErrors] = useState<Fields>({});
  const toggle = (key: string, label: string) => {
    const values = (f[key] || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    setField(
      key,
      (values.includes(label)
        ? values.filter((v) => v !== label)
        : [...values, label]
      ).join(key === "productIds" ? "," : ", "),
    );
  };
  return (
    <form
      className="project-create"
      onSubmit={(ev) => {
        ev.preventDefault();
        const e: Fields = {};
        if (!valueOf(f, "프로젝트명").trim())
          e.프로젝트명 = "프로젝트명을 입력해 주세요.";
        if (!valueOf(f, "목표").trim()) e.목표 = "목표를 입력해 주세요.";
        setErrors(e);
        if (Object.keys(e).length) {
          requestAnimationFrame(() =>
            document
              .querySelector<HTMLElement>(
                '.project-create [aria-invalid="true"]',
              )
              ?.focus(),
          );
          return;
        }
        save();
      }}
    >
      <div className="project-create-scroll">
        <header data-ui="page-heading">
          <h1>{editing ? "프로젝트 정보 수정" : "새 프로젝트"}</h1>
          <p>
            {brandName} ·{" "}
            {editing
              ? "프로젝트의 정보와 연결 제품을 수정하세요."
              : "이름과 목표부터 정하고 시작하세요."}
          </p>
        </header>
        <div className="project-create-grid">
          <section
            className="project-create-main"
            aria-label="프로젝트 기본 정보"
          >
            <Field
              label="프로젝트명(필수)"
              value={valueOf(f, "프로젝트명")}
              onChange={(v) => setField("프로젝트명", v)}
              error={errors.프로젝트명}
              placeholder="예: 겨울 선물 컬렉션 출시"
            />
            <Field
              label="목표(필수)"
              value={valueOf(f, "목표")}
              onChange={(v) => setField("목표", v)}
              error={errors.목표}
              multiline
              placeholder="예: 선물 세트 3종을 준비하고 판매를 시작해요."
            />
            <Field
              label="목표일"
              value={valueOf(f, "목표일")}
              onChange={(v) => setField("목표일", v)}
              type="date"
              description="선택 · 정해지지 않았다면 비워 두세요."
            />
            <details className="project-create-optional">
              <summary>
                제품 연결하기{" "}
                <span>
                  선택
                  {f.productIds
                    ? ` · ${f.productIds.split(",").filter(Boolean).length}개 연결`
                    : ""}
                </span>
              </summary>
              <fieldset>
                <legend>연결 제품</legend>
                {products.length ? (
                  products.map((p) => (
                    <label key={p.id}>
                      <input
                        type="checkbox"
                        checked={(f.productIds || "")
                          .split(",")
                          .map((s) => s.trim())
                          .includes(p.id)}
                        onChange={() => toggle("productIds", p.id)}
                      />
                      {p.name}
                    </label>
                  ))
                ) : (
                  <p>제품은 프로젝트를 만든 뒤에도 연결할 수 있어요.</p>
                )}
              </fieldset>
            </details>
          </section>
        </div>
      </div>
      <footer className="project-create-footer">
        <Button onClick={cancel}>취소</Button>
        <Button primary type="submit">
          {editing ? "변경 내용 저장" : "프로젝트 만들기"}
        </Button>
      </footer>
    </form>
  );
}
