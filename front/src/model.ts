export type Kind =
  | "project"
  | "product"
  | "document"
  | "schedule"
  | "accounting"
  | "chat"
  | "reference";
export type Fields = Record<string, string>;
export interface Brand {
  id: string;
  name: string;
  author: string;
  image?: string;
  fields: Fields;
}
export interface Entry {
  id: string;
  brandId: string;
  projectId?: string;
  kind: Kind;
  name: string;
  status: string;
  fields: Fields;
  deleted?: boolean;
  created: string;
  updated?: string;
}
export interface Store {
  version: 1;
  sampleDataVersion?: number;
  brands: Brand[];
  activeBrandId: string | null;
  entries: Entry[];
  drafts: Record<string, Fields>;
  account: Fields;
  selected: Partial<Record<Kind, string>>;
  notificationRead?: Record<string, string>;
}
export const STORAGE_KEY = "ax-hf-workspace-v1";
export const fresh = (): Store => ({
  version: 1,
  brands: [],
  activeBrandId: null,
  entries: [],
  drafts: {},
  account: { name: "작가", email: "" },
  selected: {},
});
export const uid = () => crypto.randomUUID();
export function readStore(): Store {
  try {
    const x = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    return x?.version === 1 && Array.isArray(x.brands) ? x : fresh();
  } catch {
    return fresh();
  }
}
export function brandEntries(s: Store, kind: Kind, deleted = false) {
  return s.entries.filter(
    (e) =>
      e.brandId === s.activeBrandId &&
      e.kind === kind &&
      !!e.deleted === deleted,
  );
}
export function switchBrand(s: Store, id: string): Store {
  if (!s.brands.some((b) => b.id === id)) return s;
  return { ...s, activeBrandId: id, selected: {} };
}
export function saveEntry(
  s: Store,
  kind: Kind,
  fields: Fields,
  name: string,
  id?: string,
): Store {
  if (!s.activeBrandId) throw Error("먼저 브랜드를 등록해 주세요.");
  const old = s.entries.find(
    (e) => e.id === id && e.brandId === s.activeBrandId && e.kind === kind,
  );
  const entry: Entry = {
    id: old?.id || (id && !s.entries.some((e) => e.id === id) ? id : uid()),
    brandId: s.activeBrandId,
    kind,
    name,
    status: fields.status || old?.status || "등록 완료",
    fields: { ...old?.fields, ...fields },
    created: old?.created || new Date().toISOString(),
    updated: new Date().toISOString(),
    projectId:
      fields.projectId !== undefined
        ? fields.projectId || undefined
        : old?.projectId,
  };
  if (
    entry.projectId &&
    !s.entries.some(
      (e) =>
        e.id === entry.projectId &&
        e.brandId === s.activeBrandId &&
        e.kind === "project",
    )
  )
    throw Error("현재 브랜드의 프로젝트를 선택해 주세요.");
  return {
    ...s,
    entries: old
      ? s.entries.map((e) => (e.id === old.id ? entry : e))
      : [...s.entries, entry],
    selected: { ...s.selected, [kind]: entry.id },
  };
}
export function updateEntry(
  s: Store,
  id: string,
  patch: Partial<Entry>,
): Store {
  return {
    ...s,
    entries: s.entries.map((e) =>
      e.id === id && e.brandId === s.activeBrandId
        ? {
            ...e,
            ...patch,
            updated: new Date().toISOString(),
            id: e.id,
            brandId: e.brandId,
          }
        : e,
    ),
  };
}
export function stock(e: Entry) {
  return (
    Number(e.fields.initialStock || 0) +
    Number(e.fields.produced || 0) -
    Number(e.fields.sold || 0) +
    Number(e.fields.adjustment || 0)
  );
}
export function recordQuantity(
  s: Store,
  id: string,
  mode: "produced" | "sold" | "adjustment",
  amount: number,
): Store {
  const e = s.entries.find(
    (x) => x.id === id && x.brandId === s.activeBrandId && x.kind === "product",
  );
  if (!e) throw Error("제품을 선택해 주세요.");
  if (!Number.isInteger(amount) || (mode !== "adjustment" && amount <= 0))
    throw Error("수량을 올바르게 입력해 주세요.");
  if (mode === "sold" && amount > stock(e))
    throw Error("현재 재고보다 많이 판매할 수 없어요.");
  if (mode === "adjustment" && stock(e) + amount < 0)
    throw Error("재고는 0보다 작을 수 없어요.");
  const history = JSON.parse(e.fields.history || "[]");
  history.push({ mode, amount, date: new Date().toISOString() });
  return updateEntry(s, id, {
    fields: {
      ...e.fields,
      [mode]: String(Number(e.fields[mode] || 0) + amount),
      history: JSON.stringify(history),
    },
  });
}
export const labelKey = (s: string) =>
  s.replace(/\s*\((필수|선택)\)|[＊*]|\s+/g, "").trim();
export function valueOf(fields: Fields, ...names: string[]) {
  for (const name of names) {
    for (const key of [labelKey(name), name]) {
      if (Object.prototype.hasOwnProperty.call(fields, key))
        return fields[key] || "";
    }
    const alias = Object.keys(fields).find(
      (key) => labelKey(key) === labelKey(name),
    );
    if (alias !== undefined) return fields[alias] || "";
  }
  return "";
}
export function makeDemo(): Store {
  const s = fresh();
  const id = "demo-brand";
  s.brands = [
    {
      id,
      name: "온결 공방",
      author: "김도경",
      fields: { 분야: "공예·핸드메이드" },
    },
  ];
  s.activeBrandId = id;
  const add = (
    kind: Kind,
    name: string,
    fields: Fields,
    status = "등록 완료",
  ) =>
    s.entries.push({
      id: `demo-${kind}`,
      brandId: id,
      kind,
      name,
      fields,
      status,
      created: "2026-12-01T00:00:00Z",
    });
  add("project", "칠보 팔찌 컬렉션", {
    목적: "펀딩",
    소개: "전통의 색을 일상으로 가져오는 칠보 팔찌 컬렉션",
  });
  add("product", "칠보 컬러 팔찌", {
    제품명: "칠보 컬러 팔찌",
    소재: "칠보·금속",
    기본판매가: "30000",
    initialStock: "100",
    sold: "20",
    컬러: "블루, 레드",
    크기: "S, M",
  });
  add(
    "document",
    "칠보 팔찌 펀딩 상세페이지",
    {
      양식: "펀딩 상세페이지",
      본문: "일상의 빛을 담은 칠보 컬러 팔찌를 소개합니다.",
    },
    "작성 중",
  );
  add(
    "schedule",
    "제품 사진 촬영",
    { 날짜: "2026-12-08", 내용: "제품 상세 사진과 착용 사진 촬영" },
    "예정",
  );
  add(
    "accounting",
    "칠보 팔찌 판매",
    { 유형: "수입", 금액: "600000", 입금액: "300000", 날짜: "2026-12-08" },
    "미입금",
  );
  add("chat", "칠보 팔찌 소개 준비", {
    messages: JSON.stringify([
      { role: "user", text: "칠보 팔찌를 소개하는 글을 함께 준비해 주세요." },
      {
        role: "assistant",
        text: "제품의 색과 제작 과정을 중심으로 소개해 볼까요? 제품 정보와 참고 자료를 함께 확인해요.",
      },
    ]),
  });
  return s;
}

export const BRAND_CATEGORY_OPTIONS = ["장신구", "생활 소품", "의류"];
export const CUSTOM_BRAND_CATEGORY = "작업 분야 직접 입력";
export function customBrandCategory(fields: Fields): string {
  return (
    fields[CUSTOM_BRAND_CATEGORY] ??
    (fields["작업 분야"] || "")
      .split(", ")
      .filter((v) => v && !BRAND_CATEGORY_OPTIONS.includes(v))
      .join(", ")
  );
}
