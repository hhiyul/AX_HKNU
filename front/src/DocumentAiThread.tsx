// 문서 작성 화면 오른쪽 'AI 어시' 대화. Figma 예시 대화 대신 실제 요청·서버 AI 답을 보여준다.
// 대화는 문서 입력값과 따로(초안 `${scope}:ai`) 두어 문서 본문에 섞이지 않는다.
import { useEffect, useRef } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import { Button } from "./components";
import { ChatText } from "./chatText";

export interface AiMessage {
  role: "user" | "ai";
  text: string;
  label?: string;
  proposal?: string;
  pending?: boolean;
  error?: boolean;
}

const MAX_MESSAGES = 40;

export function readThread(value?: string): AiMessage[] {
  try {
    const rows = JSON.parse(value || "[]");
    return Array.isArray(rows)
      ? rows.filter((r) => r && (r.role === "user" || r.role === "ai"))
      : [];
  } catch {
    return [];
  }
}

export const writeThread = (rows: AiMessage[]) =>
  JSON.stringify(rows.slice(-MAX_MESSAGES));

export default function DocumentAiThread({
  messages,
  onAction,
}: {
  messages: AiMessage[];
  onAction: (text: string) => void;
}) {
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [messages.length, messages.at(-1)?.pending]);
  if (!messages.length)
    return (
      <div className="doc-ai-thread doc-ai-empty">
        <p>선택한 항목을 어떻게 고칠지 아래에 적어 보내 주세요.</p>
        <small>예: 더 짧고 담백하게 정리해 줘 · 소재와 크기를 먼저 말해 줘</small>
      </div>
    );
  const lastAi = messages.map((m) => m.role).lastIndexOf("ai");
  return (
    <div className="doc-ai-thread" aria-live="polite">
      {messages.map((m, i) =>
        m.role === "user" ? (
          <div className="doc-ai-user" key={i}>
            {m.text}
          </div>
        ) : (
          <div
            className={`doc-ai-answer${m.error ? " error" : ""}`}
            key={i}
          >
            {m.pending ? (
              <p className="doc-ai-pending">
                <Loader2 size={16} aria-hidden="true" />
                {m.label ? `${m.label} 수정안을 만들고 있어요…` : "수정안을 만들고 있어요…"}
              </p>
            ) : (
              <p>
                {m.error && <AlertCircle size={16} aria-hidden="true" />}
                <ChatText text={m.text} />
              </p>
            )}
            {m.proposal && <blockquote>{m.proposal}</blockquote>}
            {i === lastAi && !m.pending && (
              <div className="doc-ai-actions">
                {m.error ? (
                  <Button onClick={() => onAction("다시 시도")}>다시 시도</Button>
                ) : (
                  <>
                    <Button primary onClick={() => onAction("수정안 비교")}>
                      수정안 비교
                    </Button>
                    <Button onClick={() => onAction("할 일로 정리")}>
                      할 일로 정리
                    </Button>
                  </>
                )}
              </div>
            )}
          </div>
        ),
      )}
      <div ref={end} />
    </div>
  );
}
