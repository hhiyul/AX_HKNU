import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import BrandColors from "./BrandColors";
import DocumentImages, { type DocumentImage } from "./DocumentImages";
import DocumentAiThread, { type AiMessage } from "./DocumentAiThread";
import {
  DocumentTable,
  ExtraRewards,
  FinanceSummary,
  ImportedFacts,
  RewardSummary,
  type DocProduct,
} from "./DocumentTable";
import { DOC_PLACEHOLDERS, tableKind } from "./documentTables";
import {
  FileText,
  FolderOpen,
  Package,
  ClipboardCheck,
  Save,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Send,
  CheckCircle2,
  Clock3,
  SlidersHorizontal,
} from "lucide-react";
import { Button, fileData } from "./components";
import { BRAND_SETTINGS, BRAND_OPTIONAL_STEPS, brandSummaries } from "./brand";
import {
  BRAND_CATEGORY_OPTIONS,
  customBrandCategory,
  valueOf,
  type Fields,
} from "./model";
export interface DesignNode {
  tag: string;
  props: {
    children?: Array<DesignNode | string | number>;
    className?: string;
    "data-name"?: string;
    "data-node-id"?: string;
    [key: string]: unknown;
  };
}
export const textOf = (n: DesignNode | string | number | undefined): string =>
  n === undefined
    ? ""
    : typeof n !== "object"
      ? String(n)
      : (n.props.children || [])
          .map(textOf)
          .join(" ")
          .replace(/\s+/g, " ")
          .trim();
export const childrenOf = (n: DesignNode) =>
  (n.props.children || []).filter((v) => typeof v === "object") as DesignNode[];
export function walk(n: DesignNode, fn: (n: DesignNode) => void) {
  fn(n);
  childrenOf(n).forEach((c) => walk(c, fn));
}
export interface DesignProps {
  screen: string;
  fields: Fields;
  setField: (k: string, v: string) => void;
  action: (name: string, text: string, id: string) => void;
  preview: boolean;
  replacements: Record<string, string>;
  notify: (s: string) => void;
  onTree?: (n: DesignNode) => void;
  intro?: React.ReactNode;
  documentMeta?: {
    title: string;
    subtitle: string;
    completed: number;
    step: number;
    dirty: boolean;
    images?: DocumentImage[];
    aiThread?: AiMessage[];
    products?: DocProduct[];
  };
}
// 'AI 도움' 패널의 예시 요청 문장: 실제 화면에서는 입력칸으로 바꾼다.
const AI_REQUEST_SAMPLES = [
  "이 뜻은 유지하고 조금 더 자연스럽게 정리해 주세요.",
  "완성 제품과 포장 사진을 찍어야 해요. 할 일을 구체적으로 정리해 주세요.",
  "포장 상자를 더 산 거예요. 내역 이름만 짧게 정리해 주세요.",
];

export default function DesignView(props: DesignProps) {
  const [tree, setTree] = useState<DesignNode | null>(null);
  const [error, setError] = useState("");
  const [loadedScreen, setLoadedScreen] = useState("");
  useEffect(() => {
    setTree(null);
    let active = true;
    fetch(`/screens/${props.screen.replace(":", "-")}.json`)
      .then((r) => {
        if (!r.ok) throw Error("화면을 불러오지 못했어요.");
        return r.json();
      })
      .then((n) => {
        if (active) {
          setLoadedScreen(props.screen);
          setTree(n);
          props.onTree?.(n);
        }
      })
      .catch((e) => setError(e.message));
    return () => {
      active = false;
    };
  }, [props.screen]);
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (props.preview || !tree) return;
    const dialog =
      rootRef.current?.querySelector<HTMLElement>('[role="dialog"]') ||
      (rootRef.current?.classList.contains("overlay-design")
        ? (rootRef.current.lastElementChild as HTMLElement)
        : null);
    if (dialog) {
      dialog.setAttribute("role", "dialog");
      dialog.setAttribute("aria-modal", "true");
    }
    if (!dialog) return;
    const previous = document.activeElement as HTMLElement;
    const items = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not(:disabled),input:not(:disabled),textarea,select,[tabindex="0"]',
        ),
      ).filter((e) => e.getClientRects().length);
    items()[0]?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const all = items(),
        first = all[0],
        last = all[all.length - 1];
      if (
        e.shiftKey &&
        (document.activeElement === first ||
          !dialog.contains(document.activeElement))
      ) {
        e.preventDefault();
        last?.focus();
      } else if (
        !e.shiftKey &&
        (document.activeElement === last ||
          !dialog.contains(document.activeElement))
      ) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", trap);
    return () => {
      document.removeEventListener("keydown", trap);
      previous?.focus();
    };
  }, [props.screen, props.preview, tree]);
  if (error) return <div className="loading error">{error}</div>;
  if (!tree || loadedScreen !== props.screen)
    return <div className="loading">화면을 준비하고 있어요.</div>;
  const all = childrenOf(tree);
  const hasShell = all.some((n) =>
    /^Brand rail$/.test(String(n.props["data-name"])),
  );
  const brandSettings = props.screen === BRAND_SETTINGS && !props.preview;
  const overlay =
    !props.preview &&
    all.some((n) =>
      /Dismiss backdrop|Dismiss menu|Dialog dim|Modal dim|Overlay dim|^Dim \/|지난 대화 바깥 닫기/.test(
        String(n.props["data-name"]),
      ),
    ) &&
    !brandSettings;
  const panels = overlay
    ? all
        .flatMap((n) =>
          n.props["data-name"] === "Profile hover safe region"
            ? childrenOf(n).filter(
                (c) => c.props["data-name"] === "Profile popover",
              )
            : [n],
        )
        .filter(
          (n) =>
            !/^Origin|^HF \/ Overlay context|host|dim|backdrop/i.test(
              String(n.props["data-name"]),
            ) &&
            /dialog|panel|modal|image editor|popover|오른쪽 패널/i.test(
              String(n.props["data-name"]),
            ),
        )
    : [];

  const isShell = (n: DesignNode) =>
    /^(?:AX \/ HF \/ )?Brand rail$|^Navigation\s*\//.test(
      String(n.props["data-name"]),
    );
  const unwrap = (n: DesignNode): DesignNode[] => {
    const children = childrenOf(n);
    if (children.some(isShell)) return children.filter((c) => !isShell(c));
    if (
      /^Origin (?:screen|context)|^App viewport|^HF \/ Overlay context/.test(
        String(n.props["data-name"]),
      )
    )
      return children.flatMap(unwrap);
    return [n];
  };
  const nodes = brandSettings
    ? all.filter((n) => n.props["data-name"] === "Settings dialog")
    : overlay && panels.length
      ? panels
      : !props.preview &&
          (hasShell ||
            all.some((n) =>
              /^Origin (?:screen|context)|^App viewport|^HF \/ Overlay context/.test(
                String(n.props["data-name"]),
              ),
            ))
        ? all.flatMap(unwrap).filter((n) => !isShell(n))
        : [tree];
  return (
    <div
      ref={rootRef}
      data-screen={props.screen}
      className={
        "design-root" +
        (!props.preview ? " live-design" : "") +
        (overlay && panels.length ? " overlay-design" : "") +
        (brandSettings ? " brand-settings-design" : "")
      }
    >
      {(brandSettings || (overlay && panels.length > 0)) && (
        <button
          className="brand-settings-backdrop"
          aria-label="설정 닫기"
          onClick={() => props.action("Close", "닫기", "")}
        />
      )}
      {nodes.map((n, i) => (
        <Element
          key={`${props.screen}-${i}`}
          node={n}
          path={String(i)}
          context=""
          {...props}
        />
      ))}
    </div>
  );
}
function Element({
  node,
  path,
  context,
  ...api
}: DesignProps & {
  node: DesignNode;
  path: string;
  context: string;
}): React.ReactNode {
  const p = node.props,
    name = String(p["data-name"] || ""),
    id = String(p["data-node-id"] || path),
    ch = p.children || [];
  const txt = textOf(node);
  if (!api.preview && api.screen === BRAND_OPTIONAL_STEPS[2]) {
    if (name === "대표 컬러 팔레트")
      return (
        <BrandColors
          fields={api.fields}
          setField={api.setField}
          notify={api.notify}
        />
      );
    if (
      /Single line/.test(name) &&
      textOf(childrenOf(node)[0]) === "직접 입력(선택)"
    )
      return null;
  }

  if (
    !api.preview &&
    ch.length === 1 &&
    typeof ch[0] === "string" &&
    AI_REQUEST_SAMPLES.includes(ch[0].trim())
  )
    return (
      <textarea
        className="ai-request-input"
        aria-label="AI에 요청할 내용"
        placeholder={ch[0].trim()}
        rows={3}
        value={api.fields["AI 요청"] || ""}
        onChange={(e) => api.setField("AI 요청", e.target.value)}
      />
    );
  if (!api.preview && name === "AI composer")
    return (
      <div className="document-ai-composer">
        <textarea
          aria-label="AI 수정 요청"
          placeholder="바꿀 내용을 입력하세요."
          rows={2}
          value={api.fields["AI 요청"] || ""}
          onChange={(e) => api.setField("AI 요청", e.target.value)}
        />
        <Button
          primary
          disabled={!api.fields["AI 요청"]?.trim()}
          onClick={() => api.action("Action / 보내기", "보내기", id)}
        >
          <Send size={15} aria-hidden="true" />
          보내기
        </Button>
      </div>
    );
  if (
    !api.preview &&
    api.documentMeta?.aiThread &&
    name === "AI independent scroll content"
  )
    return (
      <DocumentAiThread
        messages={api.documentMeta.aiThread}
        onAction={(text) => api.action(`Action / ${text}`, text, id)}
      />
    );
  if (!api.preview && api.documentMeta && name === "Document identity")
    return (
      <div className="document-identity">
        <h1 title={api.documentMeta.title}>
          <FileText size={20} strokeWidth={1.7} aria-hidden="true" />
          {api.documentMeta.title}
        </h1>
        <p>{api.documentMeta.subtitle}</p>
      </div>
    );
  if (!api.preview && api.documentMeta && name === "Save state")
    return (
      <div className="document-save-state" role="status">
        <span>
          {api.documentMeta.dirty ? (
            <Clock3 size={14} aria-hidden="true" />
          ) : (
            <CheckCircle2 size={14} aria-hidden="true" />
          )}
          {api.documentMeta.dirty ? "저장 전 변경 있음" : "저장된 내용"}
        </span>
        <span>저장한 항목 {api.documentMeta.completed}/8</span>
      </div>
    );
  if (!api.preview && api.documentMeta && name === "작성 완료 프로그레스")
    return (
      <div className="document-progress" aria-hidden="true">
        <span style={{ width: `${(api.documentMeta.completed / 8) * 100}%` }} />
      </div>
    );
  if (!api.preview && api.documentMeta && name === "Images")
    return (
      <DocumentImages
        fields={api.fields}
        fallback={api.documentMeta.images || []}
        change={api.setField}
        edit={() => api.action("DOC_IMAGE_EDIT", "선택 이미지 편집", id)}
        notify={api.notify}
      />
    );
  if (!api.preview && api.documentMeta && name === "Image actions") return null;
  // 문서 작성 단계: Figma 예시 표·제품 정보·합계 대신 사용자가 입력한 값
  if (!api.preview && api.documentMeta) {
    const meta = api.documentMeta;
    if (name === "Structured table") {
      const kind = tableKind(textOf(childrenOf(node)[0]));
      if (kind)
        return (
          <DocumentTable
            kind={kind}
            fields={api.fields}
            change={api.setField}
            products={meta.products}
          />
        );
    }
    if (name === "Imported facts")
      return <ImportedFacts products={meta.products || []} />;
    if (name === "Discount calculation") return <RewardSummary fields={api.fields} />;
    if (name === "Finance summary") return <FinanceSummary fields={api.fields} />;
    if (name === "Action / 구성 제품 추가") return null;
    if (name === "Action / 리워드 추가")
      return <ExtraRewards fields={api.fields} change={api.setField} />;
    if (/^참고 · (제품 원가|제작 기록)/.test(txt) && !childrenOf(node).length)
      return null;
  }
  const childNodes = childrenOf(node);
  if (name === "Payment status choices")
    return (
      <div className="row" data-name={name}>
        {["미입금", "일부 입금", "입금 완료"].map((label) => (
          <Button
            key={label}
            aria-pressed={(api.fields["입금 상태"] || "미입금") === label}
            onClick={() => api.setField("입금 상태", label)}
          >
            {label}
          </Button>
        ))}
      </div>
    );

  const fieldParent =
    /Field\s*\/|field$|Single line|Text area|Textarea|Form field|^Summary\s*\//i.test(
      name,
    );
  const assetParent = /Brand asset empty/.test(name);
  const assetKey = `asset:${textOf(childNodes[0])}`;
  const label = assetParent
    ? assetKey
    : /^Setting \//.test(name)
      ? `setting:${name.split("/")[1].trim()}`
      : name === "Choice / 직접 입력"
        ? "custom-brand-category"
        : name === "Edit button"
          ? ""
          : fieldParent
            ? (/^Summary\s*\//.test(name) ? "summary:" : "") +
              (textOf(childNodes[0]) || name.replace(/^.*?\//, ""))
            : context;
  const key =
    label.replace(/\s*\((필수|선택)\)|[＊*]|\s+/g, "").trim() || name || id;
  const input =
    (/^(Input|Textarea|Text area|Text input|Value input|Search input|Message input)(\s|$|\/)/i.test(
      name,
    ) &&
      !name.includes("label")) ||
    (/^(Cost|Price|Made|Sold|Stock|Minimum)$/.test(name) &&
      childNodes.length <= 1);
  const choice =
    name.startsWith("Choose ") ||
    /^(Choice|Checkbox|Radio|Check|Toggle|Segment|Chip)\s*\//i.test(name);
  const upload =
    (/^(파일 선택|새 사진 추가|사진 추가|이미지 추가)$/.test(txt) &&
      node.tag !== "p" &&
      childNodes.length <= 1) ||
    (context.startsWith("asset:") && txt === "파일 선택" && node.tag !== "p") ||
    (/Upload image|Upload photo|사진 추가|이미지 업로드|이미지 교체|파일 선택/i.test(
      name,
    ) &&
      !/field|row|actions/i.test(name));
  const action =
    !/HOTSPOT \/ Title/.test(name) &&
    name !== "Categories" &&
    name !== "Pinned footer" &&
    (name === "Save state" ||
      node.tag === "button" ||
      node.tag === "a" ||
      (/cursor-pointer/.test(p.className || "") &&
        !/HOTSPOT \/ Title/.test(name) &&
        !fieldParent &&
        !childNodes.some(
          (c) =>
            c.tag === "button" ||
            c.tag === "a" ||
            /cursor-pointer/.test(c.props.className || "") ||
            /^(Action|Choice) \//.test(String(c.props["data-name"])),
        )) ||
      /^(Action|ACTION|Filter)\s*\//.test(name));
  const base: Record<string, unknown> = { ...p };
  delete base.children;
  let cls = p.className || "";
  if (!api.preview && /Workspace|Step content/.test(name)) {
    cls = cls
      .replace(/w-\[1616px\]/g, "w-full")
      .replace(/h-\[1080px\]/g, "h-full");
    if (name === "Step content")
      cls = cls.replace("overflow-clip", "overflow-y-auto");
  }
  if (!api.preview && name === "Pinned footer")
    cls = cls.replace(/w-\[1616px\]/g, "w-full");
  if (childNodes.some((c) => c.props["data-name"] === "Pinned footer"))
    cls += " pinned-workspace";
  base.className = cls;
  if (!api.preview) {
    const role =
      /^(Local screen heading|Page header|Calendar page heading|AX \/ HF \/ Schedule page heading)$/.test(
        name,
      )
        ? "page-heading"
        : /^(Step heading)$/.test(name)
          ? "step-heading"
          : /^(Scrollable content|Content scroll|Form content)$/.test(name)
            ? "content"
            : name === "Step content"
              ? "step-content"
              : /^(Form|Step form|Accounting form)$/.test(name)
                ? "form"
                : /^(Pinned footer|Document step footer|Form footer|Dialog footer \/ actions|Modal actions)$/.test(
                      name,
                    )
                  ? "footer"
                  : /^(Sticky action bar|Forward actions|Actions|Section actions)$/.test(
                        name,
                      )
                    ? "actions"
                    : /^(Dialog header \/ shared|Dialog heading|Modal header|Panel header)$/.test(
                          name,
                        )
                      ? "dialog-heading"
                      : /^(Fixed document header)$/.test(name)
                        ? "editor-heading"
                        : /^(Document step content)$/.test(name)
                          ? "editor-content"
                          : /^(Dialog|Modal|Panel|Settings dialog)$/.test(name)
                            ? "panel"
                            : undefined;
    if (role) base["data-ui"] = role;
    if (
      api.documentMeta &&
      (/^Choice \/ B0[1-8]/.test(name) || /^Outline \//.test(name))
    ) {
      base["aria-current"] =
        Number(txt.match(/^([1-8])/)?.[1]) === api.documentMeta.step
          ? "step"
          : undefined;
      base.title = txt;
    }
    if (fieldParent) base["data-ui"] = "field";
    if (/^(Status message|Feedback \/|문서 검토 완료 안내)/.test(name))
      base["data-ui"] = "feedback";
  }

  if (!api.preview && name === "Project starting method · optional")
    return (
      <details className="project-start-guide">
        <summary>프로젝트를 만든 뒤에는 어떻게 시작하나요?</summary>
        <div>
          {ch
            .slice(1)
            .map((c, i) =>
              typeof c === "object" ? (
                <Element
                  key={i}
                  node={c}
                  path={`${path}.${i + 1}`}
                  context={label}
                  {...api}
                />
              ) : (
                c
              ),
            )}
        </div>
      </details>
    );

  if (name === "Progress fill" && BRAND_OPTIONAL_STEPS.includes(api.screen))
    base.style = {
      ...((p.style as React.CSSProperties) || {}),
      width: `${Math.min(100, (BRAND_OPTIONAL_STEPS.indexOf(api.screen) + 1) * 25)}%`,
    };
  base["data-action-path"] = path;
  if (name === "Settings dialog") {
    base.role = "dialog";
    base["aria-label"] = "브랜드 설정";
    base["aria-modal"] = true;
  }
  if (name === "fragment")
    return (
      <>
        {ch.map((c, i) =>
          typeof c === "object" ? (
            <Element
              key={i}
              node={c}
              path={`${path}.${i}`}
              context={label}
              {...api}
            />
          ) : (
            c
          ),
        )}
      </>
    );
  const replace = (s: string) => {
    let v =
      context === "custom-brand-category" && s.trim() === "직접 입력"
        ? customBrandCategory(api.fields) || s
        : s;
    for (const [a, b] of Object.entries(api.replacements))
      if (a && b) v = v.split(a).join(b);
    if (api.documentMeta)
      v = v.replace(
        /(?:확인 완료|작성 완료) \d\/8/g,
        `저장한 항목 ${api.documentMeta.completed}/8`,
      );
    return v;
  };
  if (input) {
    const multiline =
      /textarea|text area/i.test(name) ||
      /min-h-\[(104|100|120)px\]/.test(cls) ||
      /h-\[(1[2-9]\d|[2-9]\d\d)px\]/.test(cls);
    const val =
      api.fields[key] ??
      (api.preview && !/입력|선택|예:|검색|작성해|메시지/.test(txt) ? txt : "");
    return (
      <div {...base} className={cls + " input-shell"}>
        {React.createElement(multiline ? "textarea" : "input", {
          className: "native-field",
          value: val,
          placeholder:
            (api.documentMeta && DOC_PLACEHOLDERS[txt]) || replace(txt),
          type: /비밀번호/.test(label)
            ? "password"
            : /이메일/.test(label)
              ? "email"
              : "text",
          "aria-label": label || "내용 입력",
          onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
            api.setField(key, e.target.value),
        })}
      </div>
    );
  }
  if (upload)
    return (
      <label {...base} className={cls + " native-upload"}>
        {ch.map((c, i) =>
          typeof c === "object" ? (
            <Element
              key={i}
              node={c}
              path={`${path}.${i}`}
              context={label}
              {...api}
            />
          ) : (
            replace(String(c))
          ),
        )}
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp,image/svg+xml"
          aria-label="이미지 업로드"
          onChange={async (e) => {
            if (!e.target.files?.[0]) return;
            try {
              const file = e.target.files[0];
              api.setField(
                context.startsWith("asset:") ? context : "image",
                await fileData(file, context.startsWith("asset:")),
              );
              if (context.startsWith("asset:"))
                api.setField(context + ":name", file.name);
              api.notify("이미지를 추가했어요.");
            } catch (err) {
              api.notify((err as Error).message);
            }
          }}
        />
      </label>
    );
  if (/Brand image placeholder/.test(name) && api.fields.image)
    return (
      <img
        src={api.fields.image}
        alt="업로드한 브랜드 이미지"
        style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 12 }}
      />
    );
  if (choice) {
    base.role = "button";
    base.tabIndex = 0;
    const choiceValue = txt || name.split("/").pop()?.trim() || id;
    const category =
      name.startsWith("Choice / ") &&
      [...BRAND_CATEGORY_OPTIONS, "직접 입력"].includes(txt);
    if (category) base["data-brand-category"] = true;
    // 브랜드 말투: Figma 예시에 '선택된 모양'이 그려져 있어 실제로 고른 것만 선택 모양으로 보인다.
    if (
      !category &&
      name.startsWith("Choice / ") &&
      BRAND_OPTIONAL_STEPS.includes(api.screen)
    )
      base["data-brand-voice"] = true;
    base["aria-pressed"] = category
      ? txt === "직접 입력"
        ? !!customBrandCategory(api.fields)
        : (api.fields["작업 분야"] || "").split(", ").includes(txt)
      : BRAND_OPTIONAL_STEPS.includes(api.screen)
        ? name.startsWith("Choose ")
          ? api.fields["대표 컬러"] === txt
          : valueOf(api.fields, "브랜드 말투").split(", ").includes(txt)
        : api.fields[`choice:${context || name.split("/")[0]}`] === choiceValue;
    base.className = cls + " native-choice";
    base.onClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      api.setField(`choice:${context || name.split("/")[0]}`, choiceValue);
      api.action(
        name === "Edit button"
          ? `${name} / ${context}`
          : name === "Action" && context.startsWith("setting:")
            ? `${name} / ${context}`
            : name,
        txt,
        id,
      );
    };
    base.onKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        api.setField(`choice:${context || name.split("/")[0]}`, choiceValue);
        api.action(
          name === "Edit button"
            ? `${name} / ${context}`
            : name === "Action" && context.startsWith("setting:")
              ? `${name} / ${context}`
              : name,
          txt,
          id,
        );
      }
    };
  } else if (action) {
    base.role = "button";
    base.tabIndex = 0;
    base.className = cls + " native-action";
    base.onClick = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      api.action(
        name === "Edit button"
          ? `${name} / ${context}`
          : name === "Action" && context.startsWith("setting:")
            ? `${name} / ${context}`
            : name,
        txt,
        id,
      );
    };
    base.onKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        api.action(
          name === "Edit button"
            ? `${name} / ${context}`
            : name === "Action" && context.startsWith("setting:")
              ? `${name} / ${context}`
              : name,
          txt,
          id,
        );
      }
    };
  }
  const tag =
    name === "Pinned footer"
      ? PinnedFooter
      : node.tag === "a"
        ? "div"
        : node.tag;
  if (tag === "img") {
    base.loading = "lazy";
    return React.createElement(tag, base);
  }
  if (
    tag === "p" &&
    context.startsWith("summary:") &&
    /Regular/.test(cls) &&
    ch.every((c) => typeof c !== "object")
  ) {
    const label = context.slice(8).replace(/\s+/g, "");
    if (
      BRAND_OPTIONAL_STEPS.includes(api.screen) &&
      api.screen === BRAND_OPTIONAL_STEPS[4]
    )
      return React.createElement(
        tag,
        base,
        brandSummaries(api.fields)[label] || "나중에 입력",
      );
    const field = Object.keys(api.fields).find(
      (k) => k.replace(/\s+/g, "") === label,
    );
    if (field) return React.createElement(tag, base, api.fields[field]);
  }
  if (tag === "p" && context.startsWith("setting:")) {
    const label = context.slice(8);
    if (
      /435:24040$/.test(id) ||
      (label === "한 줄 소개" && /435:24047$/.test(id))
    ) {
      const key =
        label === "브랜드 이름"
          ? "브랜드명"
          : label === "주요 작업 분야"
            ? "작업 분야"
            : label;
      return React.createElement(
        tag,
        base,
        key === "브랜드 정보 사용 범위"
          ? "브랜드 공통"
          : valueOf(api.fields, key) || "나중에 입력",
      );
    }
  }
  const ActionIcon =
    api.documentMeta && action
      ? (
          {
            "문서 관리": FolderOpen,
            "참고 제품": Package,
            "구성·제품 변경": SlidersHorizontal,
            검토하기: ClipboardCheck,
            "항목 저장": Save,
            "AI 도움": Sparkles,
            이전: ChevronLeft,
            "다음 단계": ChevronRight,
          } as Record<string, typeof Save>
        )[txt.trim()]
      : undefined;
  if (ActionIcon)
    base.className = String(base.className || "") + " document-icon-action";
  return React.createElement(
    tag,
    base,
    ...(ActionIcon
      ? [
          <ActionIcon
            key="action-icon"
            size={16}
            strokeWidth={1.7}
            aria-hidden="true"
          />,
        ]
      : []),
    ...(name === "Step form" && api.intro
      ? [<React.Fragment key="registration-fields">{api.intro}</React.Fragment>]
      : []),
    ...(assetParent && api.fields[assetKey]
      ? [
          <img
            key="uploaded-asset"
            className="brand-asset-preview"
            src={api.fields[assetKey]}
            alt={textOf(childNodes[0])}
          />,
        ]
      : []),
    ...ch.map((c, i) =>
      typeof c === "object" ? (
        <Element
          key={i}
          node={c}
          path={`${path}.${i}`}
          context={label}
          {...api}
        />
      ) : (
        replace(String(c))
      ),
    ),
  );
}

// Keep the action bar aligned with its workspace, including after viewport resizing.
function PinnedFooter({
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const footer = ref.current;
    const parent = footer?.parentElement;
    if (!footer || !parent) return;
    const align = () => {
      const rect = parent.getBoundingClientRect();
      const left = Math.max(0, rect.left);
      footer.style.left = `${left}px`;
      footer.style.setProperty(
        "--pinned-width",
        `${Math.max(0, Math.min(rect.right, document.documentElement.clientWidth) - left)}px`,
      );
      footer.style.width = `${Math.max(0, Math.min(rect.right, document.documentElement.clientWidth) - left)}px`;
    };
    const observer = new ResizeObserver(align);
    observer.observe(parent);
    window.addEventListener("resize", align);
    align();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", align);
    };
  }, []);
  return (
    <div {...props} ref={ref}>
      {children}
    </div>
  );
}
