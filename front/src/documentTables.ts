// 문서 작성 단계의 표(리워드 구성·예산·제작 일정·예상 매출·비용).
// Figma 화면의 예시 값 대신 사용자가 입력한 행을 문서 필드(JSON 배열)에 둔다.
// 백엔드 hf_mapping.TABLES와 키·열 순서를 맞춘다.
import type { Fields } from "./model";

export type ColumnType = "text" | "money" | "count" | "date" | "status";
export interface TableColumn {
  label: string;
  type: ColumnType;
  placeholder: string;
}
export interface TableDef {
  key: string;
  title: string;
  columns: TableColumn[];
  // 마지막 열에 보여줄 계산값(판매가 × 수량)
  total?: { label: string; price: number; count: number };
  addLabel: string;
}

export const TABLES: Record<string, TableDef> = {
  reward: {
    key: "리워드구성품",
    title: "리워드 구성",
    columns: [
      { label: "제품·옵션", type: "text", placeholder: "제품·옵션 이름" },
      { label: "기본 판매가", type: "money", placeholder: "0" },
      { label: "포함 수량", type: "count", placeholder: "0" },
    ],
    total: { label: "기본가 합계", price: 1, count: 2 },
    addLabel: "구성 제품 추가",
  },
  budget: {
    key: "예산항목",
    title: "예산",
    columns: [
      { label: "비용 항목", type: "text", placeholder: "예: 제작비" },
      { label: "산출 기준", type: "text", placeholder: "계산 방법" },
      { label: "기준 단위", type: "text", placeholder: "단위" },
      { label: "예상 비용", type: "money", placeholder: "0" },
    ],
    addLabel: "비용 항목 추가",
  },
  schedule: {
    key: "제작·배송일정",
    title: "제작·배송 일정",
    columns: [
      { label: "단계", type: "text", placeholder: "예: 제작" },
      { label: "담당·확인처", type: "text", placeholder: "담당자나 업체" },
      { label: "예정일", type: "date", placeholder: "" },
      { label: "확정 여부", type: "status", placeholder: "" },
    ],
    addLabel: "단계 추가",
  },
  revenue: {
    key: "예상매출",
    title: "예상 매출",
    columns: [
      { label: "예상 매출 항목", type: "text", placeholder: "제품 이름" },
      { label: "판매가 가정", type: "money", placeholder: "0" },
      { label: "수량 가정", type: "count", placeholder: "0" },
    ],
    total: { label: "금액", price: 1, count: 2 },
    addLabel: "매출 항목 추가",
  },
  cost: {
    key: "예상비용",
    title: "예상 비용",
    columns: [
      { label: "비용 항목", type: "text", placeholder: "예: 제작원가" },
      { label: "산출 기준", type: "text", placeholder: "계산 방법" },
      { label: "기준", type: "text", placeholder: "단위" },
      { label: "예상 비용", type: "money", placeholder: "0" },
    ],
    addLabel: "비용 항목 추가",
  },
};

export const EXTRA_REWARDS = {
  key: "추가리워드",
  columns: ["리워드명", "구성", "금액", "제공 수량"],
};

// Figma 표 머리 글자로 어떤 표인지 고른다.
export function tableKind(header: string): keyof typeof TABLES | null {
  if (/포함\s*수량/.test(header)) return "reward";
  if (/확정\s*여부/.test(header)) return "schedule";
  if (/판매가\s*가정/.test(header)) return "revenue";
  if (/기준\s*단위/.test(header)) return "budget";
  if (/산출\s*기준/.test(header) && /예상\s*비용/.test(header)) return "cost";
  return null;
}

export function readRows(fields: Fields, key: string): string[][] {
  try {
    const rows = JSON.parse(fields[key] || "[]");
    return Array.isArray(rows)
      ? rows.filter(Array.isArray).map((r) => r.map((c: unknown) => String(c ?? "")))
      : [];
  } catch {
    return [];
  }
}

export const writeRows = (rows: string[][]) =>
  rows.length ? JSON.stringify(rows) : "";

export const digits = (v: string) => v.replace(/[^\d]/g, "");
export const num = (v?: string) => Number(digits(v || "")) || 0;
export const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

export function tableSum(fields: Fields, kind: keyof typeof TABLES) {
  const def = TABLES[kind];
  return readRows(fields, def.key).reduce((sum, row) => {
    if (def.total) return sum + num(row[def.total.price]) * num(row[def.total.count]);
    const money = def.columns.findIndex((c) => c.type === "money");
    return sum + num(row[money]);
  }, 0);
}

// 리워드 할인: 할인 방식에 '금액'이 들어 있으면 원, 아니면 %.
export function rewardPrice(fields: Fields) {
  const base = tableSum(fields, "reward");
  const method = fields["할인방식"] || "";
  const raw = fields["할인율"] || "";
  const discount = /금액|원/.test(method) || /원/.test(raw)
    ? Math.min(base, num(raw))
    : Math.round((base * Math.min(100, num(raw))) / 100);
  return { base, discount, final: base - discount };
}

// Figma 입력칸의 예시 문장(예시 브랜드 '칠보' 제품 내용) → 일반 안내 문구
export const DOC_PLACEHOLDERS: Record<string, string> = {
  "칠보 장식의 색과 은 체인의 형태를 보여주는 대표 사진이에요.":
    "사진에서 보여주고 싶은 점을 적어 주세요.",
  "팔찌 2개 + 목걸이 1개 세트": "리워드 이름을 입력하세요.",
  할인율: "할인율 또는 할인 금액",
  "10%": "할인율(%) 또는 금액(원)",
  "30세트": "제공할 수량을 입력하세요.",
  "5,000,000원": "목표 금액을 입력하세요.",
  "선택한 제품 원가와 견적 자료를 참고해 비용을 확인합니다.":
    "비용을 계산한 근거와 확인한 자료를 적어 주세요.",
  "매일 사용할 수 있는 작은 장신구로 칠보의 색을 전하고 싶었습니다.":
    "이 제품을 만들게 된 계기와 전하고 싶은 점을 적어 주세요.",
  "도안 → 채색·소성 → 체인 조립 → 검수·포장":
    "제작 단계를 순서대로 적어 주세요.",
  "칠보 장식·은 체인 / 팔찌 S·M, 목걸이 45cm":
    "소재와 크기·규격을 적어 주세요.",
  "레드·블루 / 팔찌·목걸이": "색상과 구성을 적어 주세요.",
  "직접 색을 입힌 칠보 장식으로 일상의 옷차림에 색을 더합니다.":
    "제품의 특징과 어떤 때 쓰면 좋은지 적어 주세요.",
  "칠보 제품을 개발하고 펀딩과 온라인 채널로 고객 반응을 확인합니다.":
    "누구에게 무엇을 제공하는 사업인지 적어 주세요.",
  "제품의 제작·판매 과정을 정리하고 다음 운영에 활용합니다.":
    "이번 계획으로 이루려는 목표를 적어 주세요.",
  "자신의 취향을 표현할 장신구를 찾는 고객": "주요 고객이 누구인지 적어 주세요.",
  "칠보 컬러 팔찌·미니 목걸이의 소재, 규격과 구성을 소개합니다.":
    "제품의 소재·규격·구성을 소개해 주세요.",
  "직접 색을 입힌 칠보 장식과 제작 경험을 설명합니다.":
    "다른 제품과 다른 점을 적어 주세요.",
  "펀딩·온라인 판매": "판매할 곳을 적어 주세요.",
  "자료 확인 → 문서 검토 → 펀딩 준비 → 홍보 실행":
    "단계별 추진 일정을 적어 주세요.",
  "제품 소개글·이미지를 준비하고 게시할 일을 연결합니다.":
    "어떻게 알리고 판매로 이어지게 할지 적어 주세요.",
};
