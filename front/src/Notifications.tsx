import { useState } from "react";
import { Button, Empty, PageHeader } from "./components";
import type { Entry, Store } from "./model";
import { workspaceNotices, workspaceDate } from "./workspaceData";
export default function Notifications({
  state,
  mutate,
  open,
  home,
}: {
  state: Store;
  mutate: (f: (s: Store) => Store) => void;
  open: (e: Entry) => void;
  home: () => void;
}) {
  const [filter, setFilter] = useState("전체");
  const notices = workspaceNotices(state),
    unread = notices.filter((n) => !n.read);
  const shown = filter === "읽지 않음" ? unread : notices;
  const mark = (ids: string[]) =>
    mutate((s) => ({
      ...s,
      notificationRead: {
        ...s.notificationRead,
        ...Object.fromEntries(ids.map((id) => [id, new Date().toISOString()])),
      },
    }));
  return (
    <div className="page notifications-page">
      <PageHeader
        title="알림함"
        description={`${state.brands.find((b) => b.id === state.activeBrandId)?.name || "현재 브랜드"}의 일정과 검토할 문서를 확인해요.`}
        actions={
          <Button
            disabled={!unread.length}
            onClick={() => mark(unread.map((n) => n.id))}
          >
            모두 읽음
          </Button>
        }
      />
      <div className="tabs">
        {["전체", "읽지 않음"].map((t) => (
          <button
            key={t}
            className={filter === t ? "active" : ""}
            aria-pressed={filter === t}
            onClick={() => setFilter(t)}
          >
            {t} {t === "전체" ? notices.length : unread.length}
          </button>
        ))}
      </div>
      {shown.length ? (
        <div className="notification-list">
          {shown.map((n) => (
            <button
              className={`notification-item ${n.read ? "read" : "unread"}`}
              key={n.id}
              onClick={() => {
                mark([n.id]);
                const e = state.entries.find(
                  (e) =>
                    e.id === n.entryId && e.brandId === state.activeBrandId,
                );
                if (e) open(e);
              }}
            >
              <span
                className="notification-dot"
                aria-label={n.read ? "읽음" : "읽지 않음"}
              />
              <span>
                <strong>{n.title}</strong>
                <p>{n.description}</p>
                <small>{workspaceDate(n.date)}</small>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          ))}
        </div>
      ) : (
        <Empty
          title={
            filter === "읽지 않음"
              ? "읽지 않은 알림이 없어요."
              : "새로운 알림이 없어요."
          }
          description={
            state.account.notifications === "off"
              ? "현재 작업 알림이 꺼져 있어요. 설정에서 다시 켤 수 있어요."
              : "오늘 일정, 기한이 지난 할 일, 검토할 문서가 생기면 여기에 표시해요."
          }
          action="홈으로"
          onAction={home}
        />
      )}
    </div>
  );
}
