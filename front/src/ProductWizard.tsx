import { useState } from "react";
import { Button, Field, PageHeader, fileData } from "./components";
import type { Fields } from "./model";
export default function ProductWizard({
  screen,
  fields: f,
  setField,
  go,
  save,
  notify,
  isFirst,
  editing,
}: {
  screen: string;
  fields: Fields;
  setField: (k: string, v: string) => void;
  go: (s: string) => void;
  save: (draft: boolean) => void;
  notify: (s: string) => void;
  isFirst: boolean;
  editing: boolean;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const step = ["179:21720", "1240:128223", "1240:128311"].includes(screen)
    ? 2
    : screen === "179:21798"
      ? 3
      : 1;
  const get = (k: string) => f[k.replaceAll(" ", "")] || f[k] || "";
  const set = (k: string, v: string) => {
    setField(k.replaceAll(" ", ""), v);
    setErrors((prev) => ({ ...prev, [k]: "" }));
  };
  const colors = (f.컬러 || "")
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean),
    sizes = (f.크기 || "")
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean),
    combinations = colors.flatMap((c) => sizes.map((s) => `${c} / ${s}`));
  const ids = ["179:21680", "179:21720", "179:21798"];
  const validate = (through: number) => {
    const nextErrors: Record<string, string> = {};
    if (through >= 1)
      for (const label of ["제품명", "제작 의도", "소재", "제작 과정"])
        if (!get(label).trim()) nextErrors[label] = `${label}을 입력해 주세요.`;
    if (
      through >= 2 &&
      (!get("기본 판매가") ||
        !Number.isFinite(Number(get("기본 판매가"))) ||
        Number(get("기본 판매가")) < 0)
    )
      nextErrors["기본 판매가"] = "0 이상의 판매가를 입력해 주세요.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      if (Object.keys(nextErrors).some((k) => k !== "기본 판매가")) go(ids[0]);
      else if (step !== 2) go(ids[1]);
      requestAnimationFrame(() => {
        const first = document.querySelector<HTMLElement>(
          '.product-wizard [aria-invalid="true"]',
        );
        first?.focus();
        first?.scrollIntoView({ block: "center", behavior: "smooth" });
      });
      return false;
    }
    return true;
  };
  const next = () => {
    if (validate(step)) go(ids[step]);
  };
  return (
    <div className="product-wizard">
      <div className="page form-page wizard-heading">
        <PageHeader
          title={
            editing ? "제품 정보 수정" : isFirst ? "첫 제품 등록" : "제품 등록"
          }
          description="제품의 정보와 옵션, 수량을 차근차근 정리하세요."
        />
        <div className="wizard-steps">
          {["기본 정보", "옵션과 가격", "수량과 등록 확인"].map((t, i) => (
            <button
              key={t}
              className="card"
              aria-current={step === i + 1 ? "step" : undefined}
              onClick={() => {
                if (i < step || validate(i)) go(ids[i]);
              }}
            >
              {i + 1}. {t}
            </button>
          ))}
        </div>
      </div>
      <div className="wizard-scroll">
        <div className="page form-page wizard-fields">
          {step === 1 ? (
            <>
              <h3>제품 사진</h3>
              <div className="row">
                {f.image && (
                  <img
                    className="photo-fit"
                    src={f.image}
                    alt="등록할 제품"
                    style={{
                      width: 276,
                      height: 276,
                      borderRadius: 8,
                    }}
                  />
                )}
                <label
                  className="card native-upload"
                  style={{
                    width: 276,
                    height: 276,
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  사진 추가
                  <input
                    type="file"
                    accept="image/png,image/jpeg"
                    onChange={async (e) => {
                      if (e.target.files?.[0])
                        try {
                          setField("image", await fileData(e.target.files[0]));
                        } catch (err) {
                          notify((err as Error).message);
                        }
                    }}
                  />
                </label>
                {f.image && (
                  <Button onClick={() => setField("image", "")}>
                    사진 삭제
                  </Button>
                )}
              </div>
              {["제품명", "제작 의도", "소재", "제작 과정"].map((label) => (
                <Field
                  key={label}
                  label={label}
                  required
                  value={get(label)}
                  onChange={(v) => set(label, v)}
                  multiline={["제작 의도", "제작 과정"].includes(label)}
                  error={errors[label]}
                  description={
                    label === "제작 의도"
                      ? "어떤 쓰임이나 마음으로 만들었는지 한 문장이면 충분해요."
                      : label === "제작 과정"
                        ? "재료를 다루고 완성하는 핵심 순서만 적어 주세요."
                        : undefined
                  }
                  placeholder={
                    label === "제작 의도"
                      ? "예: 매일 편하게 사용할 수 있는 가벼운 컵을 만들었어요."
                      : label === "제작 과정"
                        ? "예: 흙 성형 → 건조 → 유약 작업 → 가마 소성"
                        : ""
                  }
                />
              ))}
            </>
          ) : step === 2 ? (
            <>
              <h2>기본 가격</h2>
              <div className="split">
                <Field
                  label="기본 판매가"
                  error={errors["기본 판매가"]}
                  type="number"
                  value={get("기본 판매가")}
                  onChange={(v) => set("기본 판매가", v)}
                />
                <Field
                  label="제작 원가"
                  type="number"
                  value={get("제작 원가")}
                  onChange={(v) => set("제작 원가", v)}
                />
              </div>
              <div className="row">
                {["실제 기록", "예상·예정"].map((t) => (
                  <label key={t} className="row">
                    <input
                      type="radio"
                      checked={f.가격기준 === t}
                      onChange={() => setField("가격기준", t)}
                    />
                    {t}
                  </label>
                ))}
              </div>
              <h2>옵션 구성</h2>
              <Field
                label="컬러"
                value={f.컬러 || ""}
                onChange={(v) => setField("컬러", v)}
                placeholder="예: 레드, 블루 (쉼표로 구분)"
              />
              <Field
                label="크기·규격"
                value={f.크기 || ""}
                onChange={(v) => setField("크기", v)}
                placeholder="예: S, M (쉼표로 구분)"
              />
              <p>{combinations.length}개의 옵션 조합</p>
              <h2>옵션별 가격</h2>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>옵션</th>
                    <th>원가</th>
                    <th>판매가</th>
                  </tr>
                </thead>
                <tbody>
                  {combinations.map((c) => (
                    <tr key={c}>
                      <td>{c}</td>
                      <td>
                        <input
                          type="number"
                          aria-label={`${c} 원가`}
                          value={f[`원가:${c}`] ?? get("제작 원가")}
                          onChange={(e) =>
                            setField(`원가:${c}`, e.target.value)
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          aria-label={`${c} 판매가`}
                          value={f[`판매가:${c}`] ?? get("기본 판매가")}
                          onChange={(e) =>
                            setField(`판매가:${c}`, e.target.value)
                          }
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!combinations.length && (
                <p>
                  컬러와 크기를 입력하면 조합을 확인할 수 있어요. 옵션 없이도
                  등록할 수 있어요.
                </p>
              )}
            </>
          ) : (
            <>
              <h2>수량과 등록 확인</h2>
              <Field
                label="현재 재고"
                type="number"
                value={f.initialStock || ""}
                onChange={(v) => setField("initialStock", v)}
              />
              <h2>옵션별 수량</h2>
              {combinations.map((c) => (
                <div className="row" key={c}>
                  <strong style={{ flex: 1 }}>{c}</strong>
                  <Field
                    label="수량"
                    type="number"
                    value={f[`수량:${c}`] || ""}
                    onChange={(v) => setField(`수량:${c}`, v)}
                  />
                </div>
              ))}
              <div className="card stack">
                <h3>등록 전 확인</h3>
                <p>제품명 · {get("제품명")}</p>
                <p>소재 · {get("소재")}</p>
                <p>
                  기본 판매가 · {Number(get("기본 판매가")).toLocaleString()}원
                </p>
                <p>옵션 · {combinations.length}개</p>
                <p>현재 재고 · {f.initialStock || "0"}개</p>
              </div>
            </>
          )}
        </div>
      </div>
      <footer className="footer-actions">
        <Button onClick={() => save(true)}>초안 저장하고 나가기</Button>
        <div className="row">
          {step > 1 && <Button onClick={() => go(ids[step - 2])}>이전</Button>}
          <Button
            primary
            onClick={() => {
              if (step === 3) {
                if (validate(2)) save(false);
              } else next();
            }}
          >
            {step === 3 ? "제품 등록" : "다음"}
          </Button>
        </div>
      </footer>
    </div>
  );
}
