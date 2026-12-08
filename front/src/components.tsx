import React, { useEffect, useRef, useId } from "react";
export const Button = ({
  children,
  onClick,
  primary = false,
  disabled = false,
  type = "button",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean }) => (
  <button
    {...props}
    type={type}
    className={`btn ${primary ? "primary" : ""} ${className}`}
    onClick={onClick}
    disabled={disabled}
  >
    {children}
  </button>
);
/** Consistent page title, supporting copy and primary action placement. */
export function PageHeader({
  title,
  description,
  eyebrow,
  actions,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <header className="page-header">
      <div className="page-header-copy">
        {eyebrow && <span className="workspace-eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {actions && <div className="page-header-actions">{actions}</div>}
    </header>
  );
}
export function PageActions({ children }: { children: React.ReactNode }) {
  return <div className="page-actions">{children}</div>;
}
export function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
  multiline = false,
  required = false,
  description = "",
  error = "",
  hideLabel = false,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  multiline?: boolean;
  required?: boolean;
  description?: string;
  error?: string;
  hideLabel?: boolean;
  disabled?: boolean;
}) {
  const hintId = useId();
  return (
    <label className="field">
      <span className={hideLabel ? "sr-only" : undefined}>
        {label}
        {required ? " *" : ""}
      </span>
      {multiline ? (
        <textarea
          aria-label={label}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={description || error ? hintId : undefined}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      ) : (
        <input
          aria-label={label}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={description || error ? hintId : undefined}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
        />
      )}
      {(description || error) && (
        <small
          id={hintId}
          className={error ? "field-error" : "field-description"}
          role={error ? "alert" : undefined}
        >
          {error || description}
        </small>
      )}
    </label>
  );
}
export function Modal({
  title,
  children,
  onClose,
  className = "",
  hideHeader = false,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  className?: string;
  hideHeader?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement;
    ref.current?.querySelector<HTMLElement>("input,button,textarea")?.focus();
    const h = (e: KeyboardEvent) => {
      const dialogs = document.querySelectorAll('[role="dialog"]');
      if (dialogs[dialogs.length - 1] !== ref.current) return;
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const all = Array.from(
          ref.current?.querySelectorAll<HTMLElement>(
            'button:not(:disabled),input,textarea,select,[tabindex="0"]',
          ) || [],
        );
        if (!all.length) return;
        const first = all[0],
          last = all[all.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", h);
    return () => {
      document.removeEventListener("keydown", h);
      prev?.focus();
    };
  }, []);
  return (
    <div
      className="dialog-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`dialog ${className}`}
        ref={ref}
      >
        {!hideHeader && (
          <div className="row between">
            <h2>{title}</h2>
            <button aria-label="닫기" className="icon-btn" onClick={onClose}>
              ×
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
export function Empty({
  title,
  description,
  action,
  onAction,
}: {
  title: string;
  description: string;
  action: string;
  onAction: () => void;
}) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      <p>{description}</p>
      <Button primary onClick={onAction}>
        {action}
      </Button>
    </div>
  );
}
export async function fileData(file: File, allowSvg = false): Promise<string> {
  if (
    !/^image\/(png|jpeg|webp)$/.test(file.type) &&
    !(allowSvg && file.type === "image/svg+xml")
  )
    throw Error("PNG 또는 JPG 이미지를 선택해 주세요.");
  if (file.size > 8 * 1024 * 1024)
    throw Error("8MB 이하의 이미지를 선택해 주세요.");
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(Error("파일을 읽지 못했어요."));
    r.readAsDataURL(file);
  });
}
export function download(name: string, content: string, type = "text/plain") {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
let pdfReady: Promise<void> | undefined;
export async function downloadPdf(title: string, body: string) {
  const load = (src: string) =>
    new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve();
      script.onerror = () => reject(Error("PDF 도구를 불러오지 못했어요."));
      document.head.appendChild(script);
    });
  pdfReady ??= (async () => {
    await load("/vendor/jspdf.umd.min.js");
    await load("/vendor/korean-font.js");
    await load("/vendor/pdf-export.js");
  })();
  await pdfReady;
  await (
    window as unknown as {
      AXPDF: { downloadDocument: (t: string, b: string) => Promise<void> };
    }
  ).AXPDF.downloadDocument(title, body);
}
export async function downloadWord(title: string, body: string) {
  const { Document, Paragraph, TextRun, Packer } = await import("docx");
  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            children: [new TextRun({ text: title, bold: true, size: 36 })],
          }),
          ...body.split("\n").map(
            (line) =>
              new Paragraph({
                children: [
                  new TextRun({ text: line, font: "맑은 고딕", size: 22 }),
                ],
              }),
          ),
        ],
      },
    ],
  });
  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = title.replace(/[\\/:*?"<>|]/g, "_") + ".docx";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function ActionMenu({
  label,
  items,
}: {
  label: string;
  items: { label: string; onSelect: () => void }[];
}) {
  const [open, setOpen] = React.useState(false);
  const root = useRef<HTMLDivElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  const close = (focus = false) => {
    setOpen(false);
    if (focus) trigger.current?.focus();
  };
  useEffect(() => {
    if (!open) return;
    const first =
      root.current?.querySelector<HTMLButtonElement>('[role="menuitem"]');
    first?.focus();
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  return (
    <div
      ref={root}
      className="action-menu"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          close(true);
        }
        const controls = Array.from(
          root.current?.querySelectorAll<HTMLButtonElement>(
            '[role="menuitem"]',
          ) || [],
        );
        if (open && ["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) {
          e.preventDefault();
          const current = controls.indexOf(
            document.activeElement as HTMLButtonElement,
          );
          controls[
            e.key === "Home"
              ? 0
              : e.key === "End"
                ? controls.length - 1
                : (current +
                    (e.key === "ArrowDown" ? 1 : -1) +
                    controls.length) %
                  controls.length
          ]?.focus();
        }
      }}
    >
      <Button
        primary
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
          }
        }}
        {...{ ref: trigger }}
      >
        {label}
        <span aria-hidden="true">⌄</span>
      </Button>
      {open && (
        <div className="action-menu-panel" role="menu" aria-label={label}>
          {items.map((item) => (
            <button
              role="menuitem"
              key={item.label}
              onClick={() => {
                close();
                item.onSelect();
              }}
            >
              {item.label}
              <span aria-hidden="true">＋</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
