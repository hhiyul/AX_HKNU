import { useState } from "react";
import { Button } from "./components";
import type { Fields } from "./model";
const presets = [
  ["다크 레드", "#461c18"],
  ["블랙", "#222222"],
  ["그레이", "#484848"],
  ["화이트", "#ffffff"],
];
export default function BrandColors({
  fields,
  setField,
  notify,
}: {
  fields: Fields;
  setField: (k: string, v: string) => void;
  notify: (s: string) => void;
}) {
  const [hex, setHex] = useState("#541e18");
  let colors: string[] = [];
  try {
    colors = JSON.parse(fields.brandColors || "[]");
  } catch {
    /* older drafts */
  }
  const update = (color: string) => {
    const c = color.toLowerCase();
    const next = colors.includes(c)
      ? colors.filter((x) => x !== c)
      : [...colors, c];
    if (next.length > 2) {
      notify(
        "대표 컬러는 최대 2개까지 선택할 수 있어요. 기존 컬러를 해제해 주세요.",
      );
      return;
    }
    setField("brandColors", JSON.stringify(next));
    setField("대표 컬러", next.join(", "));
  };
  return (
    <section className="stack brand-colors">
      <strong>대표 컬러(선택)</strong>
      <p>대표 컬러는 최대 2개까지 선택할 수 있어요. ({colors.length}/2)</p>
      <div className="row">
        {presets.map(([n, c]) => (
          <Button
            key={c}
            aria-pressed={colors.includes(c)}
            onClick={() => update(c)}
          >
            <span className="color-dot" style={{ background: c }} />
            {n}
          </Button>
        ))}
      </div>
      <label className="field">
        컬러 직접 선택
        <div className="row">
          <input
            aria-label="컬러 선택기"
            type="color"
            value={/^#[0-9a-f]{6}$/i.test(hex) ? hex : "#541e18"}
            onChange={(e) => setHex(e.target.value)}
          />
          <input
            aria-label="컬러 코드"
            value={hex}
            onChange={(e) => setHex(e.target.value)}
            maxLength={7}
          />
          <Button
            onClick={() =>
              /^#[0-9a-f]{6}$/i.test(hex)
                ? update(hex)
                : notify("#541E18 형식의 6자리 색상 코드를 입력해 주세요.")
            }
          >
            컬러 적용
          </Button>
        </div>
      </label>
      <div className="row">
        {colors.map((c) => (
          <Button
            key={c}
            aria-label={`${c} 컬러 해제`}
            onClick={() => update(c)}
          >
            <span className="color-dot" style={{ background: c }} />
            {c} ×
          </Button>
        ))}
      </div>
    </section>
  );
}
