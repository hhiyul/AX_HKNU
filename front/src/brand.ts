import { valueOf, type Brand, type Fields } from "./model";
export const BRAND_SETTINGS = "299:23645";
export const BRAND_OPTIONAL_STEPS = [
  "179:21430",
  "1036:48952",
  "1036:49144",
  "1036:49308",
  "1036:49470",
];
export const isBrandEditor = (screen: string) =>
  BRAND_OPTIONAL_STEPS.includes(screen) || screen === BRAND_SETTINGS;
export function brandFields(brand?: Brand): Fields {
  return brand
    ? {
        ...brand.fields,
        브랜드명: brand.name,
        작가명: brand.author,
        image: brand.image || "",
      }
    : {};
}
export function brandSummaries(fields: Fields): Fields {
  const get = (...keys: string[]) => valueOf(fields, ...keys);
  const join = (...values: string[]) =>
    values.filter(Boolean).join(" · ") || "나중에 입력";
  return {
    브랜드와작업분야: join(get("브랜드명"), get("작업 분야")),
    브랜드소개: get("한 줄 소개") || "나중에 입력",
    이야기와고객: join(get("작업 이야기·제작 가치"), get("주요 고객")),
    말투와표현: join(get("브랜드 말투"), get("표현 예시"), get("피할 표현")),
    "로고·참고이미지·대표컬러": join(
      fields["asset:로고 추가:name"] || "",
      fields["asset:참고 이미지 추가:name"] || "",
      get("직접 입력", "대표 컬러"),
    ),
    외부채널과문의: join(get("SNS 주소"), get("웹사이트"), get("문의 연락처")),
  };
}
