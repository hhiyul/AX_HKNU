import type { Entry, Store } from "./model";
/** Workspace dates use Korea time, independently of the browser's timezone. */
export function workspaceDate(value: Date | string = new Date()): string {
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value))
    return value;
  const date = value instanceof Date ? value : new Date(value);
  if (!Number.isFinite(date.getTime())) return "";
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  return ["year", "month", "day"]
    .map((key) => parts.find((p) => p.type === key)?.value)
    .join("-");
}
export function addDays(day: string, amount: number) {
  const d = new Date(`${day}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + amount);
  return d.toISOString().slice(0, 10);
}
export function weekDates(day: string) {
  const weekday = (new Date(`${day}T12:00:00Z`).getUTCDay() + 6) % 7;
  return Array.from({ length: 7 }, (_, i) => addDays(day, i - weekday));
}
export function monthDates(month: string) {
  const first = `${month}-01`;
  const offset = (new Date(`${first}T12:00:00Z`).getUTCDay() + 6) % 7;
  const [year, mo] = month.split("-").map(Number);
  const days = new Date(Date.UTC(year, mo, 0)).getUTCDate();
  return Array.from({ length: Math.ceil((offset + days) / 7) * 7 }, (_, i) =>
    addDays(first, i - offset),
  );
}
export function salesOnDate(entry: Entry, day = workspaceDate()) {
  let history: { mode: string; amount: number; date: string }[] = [];
  try {
    const parsed = JSON.parse(entry.fields.history || "[]");
    if (Array.isArray(parsed)) history = parsed;
  } catch {
    return 0;
  }
  return history
    .filter(
      (h) =>
        h.mode === "sold" &&
        typeof h.date === "string" &&
        workspaceDate(h.date) === day,
    )
    .reduce((sum, h) => sum + (Number(h.amount) || 0), 0);
}
export function paymentState(entry: Entry) {
  if (entry.fields.유형 === "지출") return "지출";
  const total = Number(entry.fields.금액) || 0,
    paid = Number(entry.fields.입금액) || 0;
  return paid >= total ? "입금 완료" : paid > 0 ? "부분 입금" : "미입금";
}
export function needsReview(entry:Entry) {
 return entry.kind === "document" && !entry.deleted && entry.fields.reviewStatus !== "검토 완료" && (entry.status === "검토 필요" || entry.fields.reviewStatus === "검토 필요" || !!entry.fields["AI 수정안"] && entry.fields.aiApplied !== "true");
}
export interface WorkspaceNotice {
  id: string;
  entryId: string;
  title: string;
  description: string;
  date: string;
  read: boolean;
}
export function workspaceNotices(
  state: Store,
  today = workspaceDate(),
): WorkspaceNotice[] {
  if (state.account.notifications === "off") return [];
  const notices: WorkspaceNotice[] = [];
  const push = (
    entry: Entry,
    type: string,
    title: string,
    description: string,
    date: string,
  ) => {
    const id = `${entry.brandId}:${type}:${entry.id}:${date}`;
    notices.push({
      id,
      entryId: entry.id,
      title,
      description,
      date,
      read: !!state.notificationRead?.[id],
    });
  };
  for (const entry of state.entries.filter(
    (e) => e.brandId === state.activeBrandId && !e.deleted,
  )) {
    if (entry.kind === "schedule" && entry.status !== "완료") {
      const start = entry.fields.날짜,
        end = entry.fields.마감일 || entry.fields.종료일 || start;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(start || "")) continue;
      if (state.account.scheduleNotifications !== "off") {
        if (start === today)
          push(
            entry,
            "start",
            `오늘 할 일: ${entry.name}`,
            "오늘 시작하는 일정이에요. 내용을 확인해 주세요.",
            start,
          );
        if (end === today && end !== start)
          push(
            entry,
            "deadline",
            `오늘 마감: ${entry.name}`,
            "오늘까지 마쳐야 하는 일정이에요.",
            end,
          );
      }
      if (end < today && state.account.overdueNotifications !== "off")
        push(
          entry,
          "overdue",
          `기한이 지났어요: ${entry.name}`,
          `${end}까지 예정된 할 일이에요. 일정이나 완료 상태를 확인해 주세요.`,
          end,
        );
    }
    if (state.account.documentNotifications !== "off" && needsReview(entry))
      push(
        entry,
        "review",
        `문서 검토: ${entry.name}`,
        "확인이 필요한 문서 또는 AI 수정안이 있어요.",
        entry.updated || entry.created,
      );
  }
  return notices.sort(
    (a, b) => Number(a.read) - Number(b.read) || b.date.localeCompare(a.date),
  );
}
