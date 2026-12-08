import { Button, Field, fileData } from "./components";
import {
  BRAND_CATEGORY_OPTIONS,
  customBrandCategory,
  valueOf,
  type Fields,
} from "./model";
export default function BrandRegistrationFields({
  fields,
  setField,
  action,
  notify,
}: {
  fields: Fields;
  setField: (k: string, v: string) => void;
  action: (n: string, t: string, id: string) => void;
  notify: (s: string) => void;
}) {
  return (
    <section className="brand-registration-fields stack">
      <h2>브랜드 기본 정보</h2>
      <div className="stack">
        <strong>브랜드 이미지 (선택)</strong>
        <div className="row">
          {fields.image && (
            <img
              className="brand-registration-image"
              src={fields.image}
              alt="브랜드 이미지"
            />
          )}
          <label className="btn">
            이미지 업로드
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              aria-label="브랜드 이미지 업로드"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (f)
                  try {
                    setField("image", await fileData(f));
                  } catch (err) {
                    notify((err as Error).message);
                  }
              }}
            />
          </label>
        </div>
        <small>이미지가 없으면 브랜드 이름의 첫 글자로 표시해요.</small>
      </div>
      <Field
        label="브랜드명(필수)"
        value={valueOf(fields, "브랜드명")}
        onChange={(v) => setField("브랜드명", v)}
      />
      <Field
        label="작가명"
        value={valueOf(fields, "작가명")}
        onChange={(v) => setField("작가명", v)}
      />
      <div className="stack">
        <strong>주요 제품·작업 분야</strong>
        <div className="row brand-category-options" data-name="Categories">
          {[...BRAND_CATEGORY_OPTIONS, "직접 입력"].map((t) => (
            <Button
              key={t}
              className="native-choice"
              data-name={`Choice / ${t}`}
              data-brand-category
              aria-pressed={
                t === "직접 입력"
                  ? !!customBrandCategory(fields)
                  : (fields["작업 분야"] || "").split(", ").includes(t)
              }
              onClick={() =>
                action(`Choice / ${t}`, t, "registration-category")
              }
            >
              {t === "직접 입력" ? customBrandCategory(fields) || t : t}
            </Button>
          ))}
        </div>
      </div>
      <Field
        label="한 줄 소개"
        value={valueOf(fields, "한 줄 소개")}
        onChange={(v) => setField("한 줄 소개", v)}
        multiline
      />
    </section>
  );
}
