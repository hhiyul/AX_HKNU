// 문서 작성 단계의 입력 표와 그 합계. 값은 모두 사용자가 입력한 것만 쓴다.
import { Plus, Trash2 } from "lucide-react";
import type { Fields } from "./model";
import {
  EXTRA_REWARDS,
  TABLES,
  digits,
  num,
  readRows,
  rewardPrice,
  tableSum,
  won,
  writeRows,
} from "./documentTables";

export interface DocProduct {
  name: string;
  price: string;
  facts: string;
}

type Change = (k: string, v: string) => void;

export function DocumentTable({
  kind,
  fields,
  change,
  products = [],
}: {
  kind: keyof typeof TABLES;
  fields: Fields;
  change: Change;
  products?: DocProduct[];
}) {
  const def = TABLES[kind];
  const saved = readRows(fields, def.key);
  const blank = def.columns.map((c) => (c.type === "status" ? "미확정" : ""));
  const rows = saved.length ? saved : [blank];
  const save = (next: string[][]) =>
    change(
      def.key,
      writeRows(next.filter((r) => r.some((c, i) => c && c !== blank[i]))),
    );
  const set = (r: number, c: number, value: string) => {
    const next = rows.map((row) => def.columns.map((_, i) => row[i] || blank[i]));
    next[r][c] = value;
    // 제품 이름을 고르면 기본 판매가를 채운다(비어 있을 때만).
    const product = c === 0 && products.find((p) => p.name === value);
    const price = def.columns.findIndex((col) => col.type === "money");
    if (product && price > 0 && !next[r][price]) next[r][price] = digits(product.price);
    save(next);
  };
  const listId = `doc-table-${kind}-products`;
  const cols = def.columns.length + (def.total ? 1 : 0) + 1;
  return (
    <div className="doc-table" data-kind={kind}>
      <table style={{ ["--cols" as string]: cols }}>
        <thead>
          <tr>
            {def.columns.map((c) => (
              <th key={c.label} scope="col">
                {c.label}
              </th>
            ))}
            {def.total && <th scope="col">{def.total.label}</th>}
            <th scope="col">
              <span className="sr-only">삭제</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {def.columns.map((c, i) => {
                const label = `${r + 1}번째 줄 ${c.label}`;
                const value = row[i] ?? blank[i];
                if (c.type === "status")
                  return (
                    <td key={c.label}>
                      <select
                        aria-label={label}
                        value={value || "미확정"}
                        onChange={(e) => set(r, i, e.target.value)}
                      >
                        <option>미확정</option>
                        <option>확정</option>
                      </select>
                    </td>
                  );
                return (
                  <td key={c.label} className={c.type === "money" || c.type === "count" ? "num" : ""}>
                    <span className="doc-table-cell">
                      <input
                        aria-label={label}
                        type={c.type === "date" ? "date" : "text"}
                        inputMode={c.type === "money" || c.type === "count" ? "numeric" : undefined}
                        list={i === 0 && products.length ? listId : undefined}
                        placeholder={c.placeholder}
                        value={
                          c.type === "money" || c.type === "count"
                            ? value && num(value).toLocaleString("ko-KR")
                            : value
                        }
                        onChange={(e) =>
                          set(
                            r,
                            i,
                            c.type === "money" || c.type === "count"
                              ? digits(e.target.value)
                              : e.target.value,
                          )
                        }
                      />
                      {c.type === "money" && <em>원</em>}
                      {c.type === "count" && <em>개</em>}
                    </span>
                  </td>
                );
              })}
              {def.total && (
                <td className="num doc-table-total">
                  {won(num(row[def.total.price]) * num(row[def.total.count]))}
                </td>
              )}
              <td className="doc-table-remove">
                <button
                  type="button"
                  aria-label={`${r + 1}번째 줄 삭제`}
                  disabled={!saved.length}
                  onClick={() => save(rows.filter((_, i) => i !== r))}
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {products.length > 0 && (
        <datalist id={listId}>
          {products.map((p) => (
            <option key={p.name} value={p.name} />
          ))}
        </datalist>
      )}
      <button
        type="button"
        className="doc-table-add"
        onClick={() =>
          change(
            def.key,
            JSON.stringify([...rows.map((row) => def.columns.map((_, i) => row[i] || blank[i])), blank]),
          )
        }
      >
        <Plus size={15} aria-hidden="true" />
        {def.addLabel}
      </button>
    </div>
  );
}

export function RewardSummary({ fields }: { fields: Fields }) {
  const { base, discount, final } = rewardPrice(fields);
  return (
    <div className="doc-table-summary">
      <span>
        기본가 합계 {won(base)} − 할인 {won(discount)}
      </span>
      <strong>최종 펀딩 가격 {won(final)}</strong>
      <small>제품의 기본 판매가는 유지하고 이 리워드에만 적용해요.</small>
    </div>
  );
}

export function FinanceSummary({ fields }: { fields: Fields }) {
  const revenue = tableSum(fields, "revenue"),
    cost = tableSum(fields, "cost");
  return (
    <div className="doc-table-summary">
      <span>
        예상 매출 <strong>{won(revenue)}</strong>
      </span>
      <span>
        예상 비용 <strong>{won(cost)}</strong>
      </span>
      <small>판매가 × 수량 = 예상 매출 · 순이익과 달라요.</small>
    </div>
  );
}

export function ImportedFacts({ products }: { products: DocProduct[] }) {
  if (!products.length)
    return (
      <div className="doc-facts empty">
        <p>문서에 연결한 제품이 없어요. 위의 ‘구성·제품 변경’에서 제품을 고르면 제품 정보가 여기에 보여요.</p>
      </div>
    );
  return (
    <div className="doc-facts">
      <strong>{products.map((p) => p.name).join(" · ")}</strong>
      {products.map((p) =>
        p.facts ? (
          <p key={p.name}>
            {products.length > 1 ? `${p.name}: ` : ""}
            {p.facts}
          </p>
        ) : null,
      )}
    </div>
  );
}

export function ExtraRewards({ fields, change }: { fields: Fields; change: Change }) {
  const rows = readRows(fields, EXTRA_REWARDS.key);
  const save = (next: string[][]) => change(EXTRA_REWARDS.key, writeRows(next));
  return (
    <div className="doc-extra-rewards">
      {rows.map((row, r) => (
        <fieldset key={r}>
          <legend>추가 리워드 {r + 1}</legend>
          {EXTRA_REWARDS.columns.map((label, i) => (
            <label key={label}>
              <span>{label}</span>
              <input
                value={i >= 2 && row[i] ? num(row[i]).toLocaleString("ko-KR") : row[i] || ""}
                inputMode={i >= 2 ? "numeric" : undefined}
                placeholder={
                  i === 0 ? "리워드 이름" : i === 1 ? "들어가는 제품과 개수" : i === 2 ? "금액(원)" : "수량"
                }
                onChange={(e) => {
                  const next = rows.map((x) => [...x]);
                  next[r][i] = i >= 2 ? digits(e.target.value) : e.target.value;
                  save(next);
                }}
              />
            </label>
          ))}
          <button
            type="button"
            className="doc-table-add"
            onClick={() => save(rows.filter((_, i) => i !== r))}
          >
            <Trash2 size={15} aria-hidden="true" />
            이 리워드 삭제
          </button>
        </fieldset>
      ))}
      <button
        type="button"
        className="doc-table-add"
        onClick={() => change(EXTRA_REWARDS.key, JSON.stringify([...rows, ["", "", "", ""]]))}
      >
        <Plus size={15} aria-hidden="true" />
        리워드 추가
      </button>
    </div>
  );
}
