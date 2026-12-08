import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { scheduleColorStyle } from "./scheduleColors";

/** Render outside the day cell so the full title is never clipped by the grid. */
export default function CalendarEventTitle({
  title,
  completed,
  color,
}: {
  title: string;
  completed: boolean;
  color?: string;
}) {
  const anchor = useRef<HTMLElement>(null);
  const tooltip = useRef<HTMLDivElement>(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<{
    left: number;
    top: number;
  } | null>(null);
  useLayoutEffect(() => {
    if (!open || !anchor.current || !tooltip.current) return;
    const a = anchor.current.getBoundingClientRect(),
      box = tooltip.current.getBoundingClientRect();
    const left = Math.max(
      12,
      Math.min(
        a.left + a.width / 2 - box.width / 2,
        window.innerWidth - box.width - 12,
      ),
    );
    const top =
      a.top >= box.height + 20
        ? a.top - box.height - 8
        : Math.min(a.bottom + 8, window.innerHeight - box.height - 12);
    setPosition({ left, top });
  }, [open, title]);
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <>
      <small
        style={scheduleColorStyle(color)}
        ref={anchor}
        aria-describedby={open ? id : undefined}
        onMouseEnter={() => {
          setPosition(null);
          setOpen(true);
        }}
        onMouseLeave={() => setOpen(false)}
        onBlur={() => setOpen(false)}
      >
        {completed ? "✓ " : ""}
        {title}
      </small>
      {open &&
        createPortal(
          <div
            ref={tooltip}
            id={id}
            role="tooltip"
            className="calendar-title-tooltip"
            style={{
              left: position?.left ?? 0,
              top: position?.top ?? 0,
              visibility: position ? "visible" : "hidden",
            }}
          >
            {completed && <span className="calendar-tooltip-status">완료</span>}
            {title}
          </div>,
          document.body,
        )}
    </>
  );
}
