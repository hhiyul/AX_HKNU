import { valueOf, type Entry, type Store } from "./model.ts";
import { workspaceDate, needsReview } from "./workspaceData.ts";
export type AttentionGroup = "today" | "overdue" | "review" | "upcoming";
export const attentionLabels: Record<AttentionGroup, string> = {
  today: "오늘 일정",
  overdue: "기한 지난 일",
  review: "검토할 문서",
  upcoming: "다음 일정",
};
export function brandOverview(
  state: Store,
  brandId: string,
  today = workspaceDate(),
) {
  const entries = state.entries.filter(
    (e) => e.brandId === brandId && !e.deleted,
  );
  const projects = entries.filter((e) => e.kind === "project").sort(byModified);
  const recent = entries
    .filter((e) => ["document", "product", "chat"].includes(e.kind))
    .sort(byModified)
    .slice(0, 4);
  const tasks = entries.filter(
    (e) =>
      e.kind === "schedule" &&
      e.status !== "완료" &&
      /^\d{4}-\d{2}-\d{2}$/.test(e.fields.날짜 || ""),
  );
  const end = (e: Entry) => e.fields.마감일 || e.fields.종료일 || e.fields.날짜;
  const groups: Record<AttentionGroup, Entry[]> = {
    today: tasks.filter((e) => e.fields.날짜 === today || end(e) === today),
    overdue: tasks
      .filter((e) => end(e) < today)
      .sort((a, b) => end(a).localeCompare(end(b))),
    review: entries.filter(needsReview).sort(byModified),
    upcoming: tasks
      .filter((e) => e.fields.날짜 > today)
      .sort((a, b) => a.fields.날짜.localeCompare(b.fields.날짜)),
  };
  const defaultGroup: AttentionGroup = groups.overdue.length
    ? "overdue"
    : groups.today.length
      ? "today"
      : groups.review.length
        ? "review"
        : "upcoming";
  const projectCounts = (project: Entry) => ({
    products: entries.filter(
      (e) =>
        e.kind === "product" &&
        (e.projectId === project.id ||
          (project.fields.productIds || "").split(",").includes(e.id)),
    ).length,
    documents: entries.filter(
      (e) => e.kind === "document" && e.projectId === project.id,
    ).length,
  });
  return { entries, projects, recent, groups, defaultGroup, projectCounts };
}
function byModified(a: Entry, b: Entry) {
  return (
    (b.updated || b.created).localeCompare(a.updated || a.created) ||
    a.name.localeCompare(b.name)
  );
}
export function savedLabel(e: Entry, today = workspaceDate()) {
  const stamp = e.updated || e.created,
    day = workspaceDate(stamp);
  const time = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(stamp));
  return `${e.updated ? "저장" : "등록"} · ${day === today ? `오늘 ${time}` : day}`;
}
export function projectGoal(e: Entry) {
  return valueOf(e.fields, "목표일", "종료일", "목표 일정") || "날짜 미정";
}

/** Ground the headline in current brand data, rather than a decorative greeting. */
export function overviewMessage(data: ReturnType<typeof brandOverview>) {
  const { today, overdue, review, upcoming } = data.groups;
  if (overdue.length)
    return {
      title: `기한이 지난 할 일 ${overdue.length}개를 먼저 확인해 보세요.`,
      description: `오늘 일정 ${today.length}개${review.length ? `와 검토할 문서 ${review.length}개가` : "가"} 함께 기다리고 있어요.`,
    };
  if (today.length)
    return {
      title: `오늘은 ${today.length}개의 일정이 기다리고 있어요.`,
      description: review.length
        ? `검토할 문서 ${review.length}개도 함께 확인해 보세요.`
        : "최근 작업을 이어가며 오늘 할 일을 하나씩 마무리해 보세요.",
    };
  if (review.length)
    return {
      title: `문서 ${review.length}개를 확인하면 다음 작업으로 이어갈 수 있어요.`,
      description: "작성한 내용을 살펴보고 필요한 부분을 다듬어 주세요.",
    };
  if (upcoming.length)
    return {
      title: "오늘은 다음 작업을 준비하기 좋은 날이에요.",
      description: `다음 일정은 ${upcoming[0].fields.날짜}, ${upcoming[0].name}이에요.`,
    };
  return {
    title: data.entries.length
      ? "차근차근, 다음 작업을 이어가 볼까요?"
      : "첫 작업을 시작해 볼까요?",
    description: data.entries.length
      ? "최근에 저장한 작업을 확인하거나 새 작업을 시작해 보세요."
      : "새 작업에서 프로젝트·제품·문서를 만들 수 있어요.",
  };
}
