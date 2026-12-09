import AccountFlow from "./AccountFlow";
import { AlertCircle, Moon, Sun } from "lucide-react";
import {
  applyTheme,
  isTheme,
  readLocalTheme,
  resolveTheme,
  saveLocalTheme,
  type Theme,
} from "./theme";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import DesignView, {
  type DesignNode,
  walk,
  textOf,
  childrenOf,
} from "./DesignView";
import { DocumentSetup, SnsEditor } from "./DocumentScreens";
import ProductWizard from "./ProductWizard";
import ProjectCreate from "./ProjectCreate";
import DocumentPreview from "./DocumentPreview";
import ProjectHome from "./ProjectHome";
import MobileNavigation from "./MobileNavigation";
import { PlatformHome, BrandHome, type HomeTask } from "./HomeScreens";
import Chat from "./AssistantWorkspace";
import ImageEditor from "./ImageEditor";
import {
  workspaceDate,
  weekDates,
  monthDates,
  salesOnDate,
  paymentState,
  workspaceNotices,
} from "./workspaceData";
import Notifications from "./Notifications";
import CalendarEventTitle from "./CalendarEventTitle";
import TaskColorPicker from "./TaskColorPicker";
import DocumentComparison, { fieldTarget } from "./DocumentComparison";
import { readThread, writeThread, type AiMessage } from "./DocumentAiThread";
import SnsWorkflow from "./SnsWorkflow";
import { DocumentProducts, DocumentReview } from "./DocumentDialogs";
import { readDocumentImages } from "./DocumentImages";
import { scheduleColorStyle, scheduleStatus } from "./scheduleColors";
import SettingsOverlay, {
  isSettingsRoute,
  defaultAvatar,
} from "./SettingsOverlay";
import { previewAction, type PreviewAction } from "./actionRoutes";
import { withUtBrands } from "./utData";
import {
  DEMO,
  auth,
  loadWorkspace,
  createSync,
  signOut,
  LOGIN_SCREEN,
  suggest,
  exportDocument,
  uploadEvidence,
  type SuggestKind,
} from "./server";
import BrandRegistrationFields from "./BrandRegistrationFields";
import {
  Button,
  PageHeader,
  PageActions,
  Field,
  Modal,
  Empty,
  fileData,
  download,
  downloadPdf,
  downloadWord,
} from "./components";
import {
  readStore,
  BRAND_CATEGORY_OPTIONS,
  CUSTOM_BRAND_CATEGORY,
  customBrandCategory,
  fresh,
  makeDemo,
  STORAGE_KEY,
  uid,
  switchBrand,
  brandEntries,
  saveEntry,
  updateEntry,
  recordQuantity,
  stock,
  valueOf,
  labelKey,
  type Store,
  type Kind,
  type Fields,
  type Entry,
} from "./model";
import {
  BRAND_SETTINGS,
  BRAND_OPTIONAL_STEPS,
  isBrandEditor,
  brandFields,
} from "./brand";
interface Screen {
  id: string;
  name: string;
  group: string;
}
const BRAND_HOME = "brand-home";
const HOME = "184:15300",
  BRAND = "179:21352",
  BRAND2 = "1036:48503",
  BRAND3 = "1036:48712";
const routes = {
  home: HOME,
  projects: "184:15416",
  products: "179:21632",
  docs: "179:27446",
  schedule: "184:15681",
  accounting: "184:17134",
  chat: "179:22044",
  notifications: "179:40006",
  settings: "299:23402",
  brands: "1372:65",
};
const menus = [
  ["home", "홈"],
  ["projects", "프로젝트"],
  ["products", "제품 관리"],
  ["docs", "문서 관리"],
  ["schedule", "일정 관리"],
  ["accounting", "정산 관리"],
  ["chat", "AI 어시"],
] as const;
const listKinds: Record<string, Kind> = {
  "184:15416": "project",
  "179:21632": "product",
  "179:21659": "product",
  "179:35741": "product",
  "1205:71318": "product",
  "1240:128153": "product",
  "1240:128188": "product",
  "179:27421": "document",
  "179:27446": "document",
  "179:27478": "reference",
  "179:27508": "document",
  "179:27563": "document",
  "179:27616": "document",
  "179:27669": "document",
};
const names: Record<Kind, string> = {
  project: "프로젝트",
  product: "제품",
  document: "문서",
  schedule: "할 일",
  accounting: "거래",
  chat: "대화",
  reference: "참고 자료",
};
const forms: Record<Kind, string> = {
  project: "179:21389",
  product: "179:21680",
  document: "179:27912",
  schedule: "184:15965",
  accounting: "184:17233",
  chat: "179:22044",
  reference: "179:27862",
};
const lists: Record<Kind, string> = {
  project: routes.projects,
  product: routes.products,
  document: routes.docs,
  schedule: routes.schedule,
  accounting: routes.accounting,
  chat: routes.chat,
  reference: "179:27478",
};
function screenKind(screen: Screen | undefined): Kind | "brand" | "account" {
  const n = screen?.name || "",
    g = screen?.group || "";
  if (/BR-02|프로젝트 \/ 목록/.test(n + " " + g)) return "project";
  if (/브랜드 관리|BR-01|BR-03/.test(g + " " + n)) return "brand";
  if (/제품 관리|PRD|PAI/.test(g + " " + n)) return "product";
  if (/문서 관리|DOC|LIB/.test(g + " " + n)) return "document";
  if (/일정 관리|SC-|SAI/.test(g + " " + n)) return "schedule";
  if (/정산 관리|AC-|AAI/.test(g + " " + n)) return "accounting";
  if (/AI 어시|AI-/.test(g + " " + n)) return "chat";
  return "account";
}
const AI_PANELS: Record<string, { kind: SuggestKind; label: string }> = {
  PAI: { kind: "product", label: "제작 의도" },
  SAI: { kind: "schedule", label: "메모" },
  AAI: { kind: "accounting", label: "내역" },
};

// 'AI 도움' 비교 화면(PAI-1·SAI-1·AAI-1)의 예시 기존 글·수정안
const AI_SAMPLES = [
  ["일상의 옷차림에 작은 색을 더할 수 있는 칠보 팔찌를 만듭니다.", "일상 옷차림에 작은 색의 포인트가 되는 칠보 팔찌를 만듭니다."],
  ["완성 제품과 포장 상태를 함께 촬영해요.", "완성 제품 사진과 포장 상태 사진을 각각 촬영해요."],
  ["포장재 추가 구입", "포장 상자 추가 구입"],
];

// 반복 할 일: 매주 4번, 매월 3번(이전 HF 화면과 같음). 월말은 그 달 마지막 날로.
function repeatDates(start: string, repeat: "weekly" | "monthly") {
  const [y, m, d] = start.split("-").map(Number);
  const pad = (n: number) => String(n).padStart(2, "0");
  const day = (dt: Date) => `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
  if (repeat === "weekly")
    return [0, 1, 2, 3].map((i) => day(new Date(y, m - 1, d + i * 7)));
  return [0, 1, 2].map((i) => {
    const last = new Date(y, m + i, 0).getDate();
    return day(new Date(y, m - 1 + i, Math.min(d, last)));
  });
}

export default function App() {
  const [store, setStore] = useState<Store>(() =>
      DEMO ? withUtBrands(readStore()) : fresh(),
    ),
    // demo가 아니면 로그인 확인 → 서버의 작업 공간을 불러온 뒤(ready) 바뀐 내용을 저장한다.
    [session, setSession] = useState<"checking" | "anon" | "ready" | "failed">(
      DEMO ? "ready" : "checking",
    ),
    [demo, setDemo] = useState<Store | null>(null),
    [preview, setPreview] = useState(
      new URLSearchParams(location.search).get("preview") === "1",
    );
  const [screen, setScreen] = useState(location.hash.slice(1) || HOME),
    [catalog, setCatalog] = useState<Screen[]>([]),
    [toast, setToast] = useState(""),
    [error, setError] = useState(""),
    [modal, setModal] = useState(""),
    [modalFields, setModalFields] = useState<Fields>({}),
    [icons, setIcons] = useState<Record<string, string>>({}),
    [filter, setFilter] = useState("전체"),
    [search, setSearch] = useState(""),
    [brandEditing, setBrandEditing] = useState(
      sessionStorage.getItem("ax-brand-mode") === "edit",
    ),
    [registeringBrand, setRegisteringBrand] = useState(
      sessionStorage.getItem("ax-brand-mode") === "new",
    );
  const [dailyDate, setDailyDate] = useState(workspaceDate());
  useEffect(() => {
    const timer = setInterval(() => setDailyDate(workspaceDate()), 30000);
    return () => clearInterval(timer);
  }, []);
  const [railBrandsOpen, setRailBrandsOpen] = useState(false);
  const [homeTask, setHomeTask] = useState<HomeTask | null>(null);
  const [settingsOrigin, setSettingsOrigin] = useState(
    sessionStorage.getItem("ax-settings-origin") || routes.docs,
  );
  const [comparisonOrigin, setComparisonOrigin] = useState(
    sessionStorage.getItem("ax-comparison-origin") || "1113:49908",
  );
  const [documentOrigin, setDocumentOrigin] = useState(
    sessionStorage.getItem("ax-document-origin") || "179:28124",
  );
  const settingsOpen = !preview && isSettingsRoute(screen);
  const platformHome =
    (settingsOpen ? settingsOrigin : screen) === HOME && !preview;
  const state = preview ? demo || makeDemo() : store;
  const visibleRoute = settingsOpen
    ? settingsOrigin
    : screen === "179:28588"
      ? comparisonOrigin
      : screen;
  useLayoutEffect(() => {
    document
      .querySelector<HTMLElement>(".workspace")
      ?.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [visibleRoute, state.activeBrandId]);
  const [guestTheme, setGuestTheme] = useState<Theme>(readLocalTheme);
  // 로그인 화면에서 직접 고른 모드는 로그인하면 계정 설정으로 옮긴다.
  const guestPicked = useRef<Theme | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;
  // 화면 모드: 밝게·어둡게·기기 설정. <html data-theme>로 색 토큰을 바꾼다.
  // 로그인 뒤에는 계정 설정, 로그인 전·불러오는 중에는 이 브라우저에 마지막으로 고른 값(처음은 밝게).
  const accountTheme = isTheme(state.account.theme) ? state.account.theme : "system";
  const themeSetting = session === "ready" ? accountTheme : guestTheme;
  useEffect(() => applyTheme(themeSetting), [themeSetting]);
  useEffect(() => {
    if (session === "ready" && !DEMO) saveLocalTheme(accountTheme);
  }, [session, accountTheme]);
  const toggleGuestTheme = () => {
    const next = resolveTheme(guestTheme) === "dark" ? "light" : "dark";
    guestPicked.current = next;
    saveLocalTheme(next);
    setGuestTheme(next);
  };
  const current = catalog.find((s) => s.id === screen),
    kind = screenKind(current),
    brand = state.brands.find((b) => b.id === state.activeBrandId);
  const selected =
    kind !== "brand" && kind !== "account"
      ? state.entries.find(
          (e) =>
            e.id === state.selected[kind] && e.brandId === state.activeBrandId,
        )
      : undefined;
  const editingExistingBrand =
    !!brand && !registeringBrand && (brandEditing || isBrandEditor(screen));
  const scope =
    kind === "brand"
      ? editingExistingBrand
        ? `brand:${brand?.id}`
        : "new-brand"
      : kind === "account"
        ? "account"
        : `${state.activeBrandId || "none"}:${kind}:${selected?.id || "new"}`;
  const fields =
    state.drafts[scope] || (editingExistingBrand ? brandFields(brand) : {});
  const previewTrail = useRef<string[]>([]);
  const serviceTrail = useRef<string[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mutate = (fn: (s: Store) => Store) => {
    if (preview) setDemo((s) => fn(s || makeDemo()));
    else setStore(fn);
  };
  const notify = (s: string) => {
    setToast(s);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 3500);
  };
  const changeField = (k: string, v: string) =>
    mutate((s) => ({
      ...s,
      drafts: {
        ...s.drafts,
        [scope]: { ...fields, ...s.drafts[scope], [k]: v },
      },
    }));
  const go = (id: string) => {
    if (
      !preview &&
      [
        "337:25115",
        "179:34540",
        "179:34595",
        "179:34645",
        "179:28746",
        "179:35007",
        "179:35089",
        "179:35150",
      ].includes(id) &&
      ![
        "337:25115",
        "179:34540",
        "179:34595",
        "179:34645",
        "179:28746",
        "179:35007",
        "179:35089",
        "179:35150",
      ].includes(screen)
    ) {
      setDocumentOrigin(screen);
      sessionStorage.setItem("ax-document-origin", screen);
    }
    if (!preview && id === "179:28588" && screen !== id) {
      const origin = screenKind(current) === "document" ? screen : "1113:49908";
      setComparisonOrigin(origin);
      sessionStorage.setItem("ax-comparison-origin", origin);
    }
    if (
      !preview &&
      isSettingsRoute(id) &&
      !isSettingsRoute(screen) &&
      !isBrandEditor(screen) &&
      screen !== BRAND
    ) {
      setSettingsOrigin(screen);
      sessionStorage.setItem("ax-settings-origin", screen);
    }
    if (preview && screen !== id) previewTrail.current.push(screen);
    if (!preview && screen !== id) serviceTrail.current.push(screen);
    setScreen(id);
    location.hash = id;
    setError("");
    setModal("");
    if (!isSettingsRoute(id) && !(settingsOpen && id === settingsOrigin)) {
      setSearch("");
      setFilter("전체");
    }
  };
  useEffect(() => {
    if (!preview) return;
    const reset = (e: Event) => {
      setDemo(makeDemo());
      setModal("");
      setError("");
      setToast("");
      go((e as CustomEvent).detail.screen);
    };
    window.addEventListener("ax:reset-preview", reset);
    return () => window.removeEventListener("ax:reset-preview", reset);
  }, [preview]);
  useEffect(() => {
    if (!preview && [BRAND, BRAND2, BRAND3].includes(screen) && !brandEditing) {
      setRegisteringBrand(true);
      sessionStorage.setItem("ax-brand-mode", "new");
      go(BRAND_OPTIONAL_STEPS[0]);
    }
  }, [screen, preview, brandEditing]);
  useEffect(() => {
    fetch("/screens/catalog.json")
      .then((r) => r.json())
      .then(setCatalog);
    const h = () => {
      setScreen(location.hash.slice(1) || HOME);
      setError("");
    };
    addEventListener("hashchange", h);
    return () => removeEventListener("hashchange", h);
  }, []);
  const sync = useRef<ReturnType<typeof createSync> | null>(null);
  const signIn = async () => {
    const user = await auth.me();
    let loaded = await loadWorkspace(user);
    const picked = guestPicked.current;
    if (picked && picked !== loaded.account.theme) {
      loaded = { ...loaded, account: { ...loaded.account, theme: picked } };
      auth.theme(picked).catch(() => undefined);
    }
    guestPicked.current = null;
    sync.current = createSync(loaded, (message) => setError(message));
    setStore(loaded);
    setSession("ready");
  };
  useEffect(() => {
    if (DEMO) return;
    signIn().catch((e) => setSession(e?.status === 401 ? "anon" : "failed"));
    const leave = (e: BeforeUnloadEvent) => {
      if (sync.current?.busy()) e.preventDefault();
    };
    addEventListener("beforeunload", leave);
    return () => removeEventListener("beforeunload", leave);
  }, []);
  useEffect(() => {
    if (!DEMO) sync.current?.push(store);
  }, [store]);
  useEffect(() => {
    if (!DEMO) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      setError(
        "저장 공간이 부족해요. 데이터 백업을 받은 후 불필요한 이미지를 정리해 주세요.",
      );
    }
  }, [store]);
  useEffect(() => {
    fetch("/screens/184-15300.json")
      .then((r) => r.json())
      .then((tree: DesignNode) => {
        const out: Record<string, string> = {};
        walk(tree, (n) => {
          const name = String(n.props["data-name"] || "");
          let key = "";
          if (name.startsWith("NAV /")) key = name.split("/")[1].trim();
          else if (name === "Workspace home") key = "home";
          else if (name === "AX / Icon / folder-plus") key = "add";
          else if (name === "AX / AVATAR / IMAGE / DEFAULT") key = "profile";
          if (key)
            walk(n, (c) => {
              if (c.tag === "img" && c.props.src)
                out[key] = String(c.props.src);
            });
        });
        setIcons(out);
      });
  }, []);
  const find = (match: string) =>
    catalog.find((s) => s.name.startsWith(match))?.id;
  const jump = (match: string) => {
    const id = find(match);
    if (id) go(id);
  };
  const draftSet = (targetKind: Kind, entry?: Entry) =>
    mutate((s) => ({
      ...s,
      selected: {
        ...s.selected,
        [targetKind]: entry?.id,
        ...(entry && targetKind !== "project"
          ? {
              project: entry.projectId,
              ...(targetKind !== "product"
                ? {
                    product:
                      (entry.fields.productIds || "").split(",")[0] ||
                      s.entries.find(
                        (p) =>
                          p.kind === "product" &&
                          p.brandId === entry.brandId &&
                          p.projectId === entry.projectId,
                      )?.id,
                  }
                : {}),
            }
          : {}),
      },
      drafts: {
        ...s.drafts,
        [`${s.activeBrandId}:${targetKind}:${entry?.id || "new"}`]: entry
          ? { ...entry.fields, [`${names[targetKind]}명`]: entry.name }
          : {},
      },
    }));
  const create = (k: Kind) => {
    if (!brand) {
      go(BRAND);
      return;
    }
    draftSet(k);
    go(forms[k]);
  };
  const startSns = (
    brandId = state.activeBrandId,
    projectId = "",
    convId = "",
    note = "",
  ) => {
    if (!brandId) return;
    mutate((s) => ({
      ...s,
      selected: { ...s.selected, document: undefined },
      drafts: {
        ...s.drafts,
        [`${brandId}:document:new`]: {
          양식: "SNS 글",
          projectId,
          ...(convId ? { convId } : {}),
          ...(note ? { 안내사항: note } : {}),
          ...(projectId
            ? {
                문서명: `${s.entries.find((e) => e.id === projectId)?.name || "프로젝트"} SNS 글`,
              }
            : {}),
        },
      },
    }));
    go("179:22547");
  };
  const chooseBrand = (id: string) => {
    setRegisteringBrand(false);
    setBrandEditing(false);
    sessionStorage.removeItem("ax-brand-mode");
    mutate((s) => switchBrand(s, id));
    go(BRAND_HOME);
  };
  const startBrand = () => {
    setBrandEditing(false);
    setRegisteringBrand(true);
    sessionStorage.setItem("ax-brand-mode", "new");
    go(BRAND_OPTIONAL_STEPS[0]);
  };
  const openEntry = (e: Entry) => {
    draftSet(e.kind, e);
    if (e.kind === "project") go("179:21576");
    else if (e.kind === "product") go("179:21890");
    else if (e.kind === "document")
      go(
        e.fields.양식 === "SNS 글"
          ? "179:22592"
          : e.fields.양식 === "프로젝트 사업계획서"
            ? "179:28343"
            : e.fields.양식 === "브랜드 사업계획서"
              ? "179:28463"
              : "179:28124",
      );
    else if (e.kind === "reference") {
      setModalFields({ ...e.fields, id: e.id, name: e.name });
      setModal("reference-detail");
    } else if (e.kind === "chat") go("179:22099");
    else {
      setModalFields({
        ...e.fields,
        id: e.id,
        name: e.name,
        ...(e.kind === "schedule"
          ? {
              projectId: e.projectId || "",
              status:
                e.status === "완료" || e.status === "진행 중"
                  ? e.status
                  : "예정",
            }
          : {}),
      });
      setModal(e.kind === "schedule" ? "task" : "transaction-detail");
    }
  };
  const commitBrand = (destination = "1272:76071") => {
    const f = { ...fields, ...stateRef.current.drafts[scope] },
      name = valueOf(f, "브랜드명", "브랜드 이름");
    if (!name.trim()) {
      setError("브랜드명을 입력해 주세요.");
      go(registeringBrand ? BRAND_OPTIONAL_STEPS[0] : BRAND);
      setError("브랜드명을 입력해 주세요.");
      return;
    }
    mutate((s) => {
      const id = editingExistingBrand && brand ? brand.id : uid();
      const b = {
        id,
        name: name.trim(),
        author: valueOf(f, "작가명"),
        image: f.image,
        fields: f,
      };
      return {
        ...s,
        brands: editingExistingBrand
          ? s.brands.map((x) => (x.id === id ? b : x))
          : [...s.brands, b],
        activeBrandId: id,
        selected: editingExistingBrand ? s.selected : {},
        drafts: {
          ...s.drafts,
          ...(editingExistingBrand ? {} : { "new-brand": {} }),
        },
      };
    });
    setRegisteringBrand(false);
    sessionStorage.setItem("ax-brand-mode", "edit");
    go(destination);
    notify(
      editingExistingBrand
        ? "브랜드 정보를 저장했어요."
        : "브랜드를 등록했어요.",
    );
  };
  const commit = (k: Kind, extra: Fields = {}, destination?: string) => {
    const f = { ...stateRef.current.drafts[scope], ...extra };
    const title =
      valueOf(
        f,
        `${names[k]}명`,
        "제품 이름",
        "프로젝트 이름",
        "제목",
        "문서 제목",
        "할 일",
        "거래명",
      ) || selected?.name;
    if (!title) {
      setError(`${names[k]} 이름을 입력해 주세요.`);
      return false;
    }
    try {
      mutate((s) => {
        const next = saveEntry(s, k, f, title, selected?.id);
        const target = next.selected[k];
        return {
          ...next,
          drafts: {
            ...next.drafts,
            [`${next.activeBrandId}:${k}:${target}`]: f,
          },
        };
      });
      notify(`${names[k]} 정보를 저장했어요.`);
      if (destination) go(destination);
      return true;
    } catch (e) {
      setError((e as Error).message);
      return false;
    }
  };
  const selectText = (s: string) => {
    changeField("선택", s);
    notify(`${s} 선택했어요.`);
  };
  const taskModal = (
    name = "",
    date = workspaceDate(),
    projectId = state.selected.project || "",
  ) => {
    setModalFields({
      name,
      날짜: date,
      내용: "",
      projectId,
      color: "default",
      status: "예정",
    });
    setModal("task");
  };
  useEffect(() => {
    if (preview || !current) return;
    if (
      kind === "schedule" &&
      /SC-0[345678]|SC-10|SC-14|SC-06D/.test(current.name)
    ) {
      const entry =
        state.entries.find(
          (e) =>
            e.brandId === state.activeBrandId &&
            e.id === state.selected.schedule,
        ) || brandEntries(state, "schedule")[0];
      const freshTask = /SC-03|SC-04|SC-05/.test(current.name);
      if (entry && !freshTask) {
        mutate((s) => ({
          ...s,
          selected: { ...s.selected, schedule: entry.id },
        }));
        setModalFields({
          ...entry.fields,
          id: entry.id,
          name: entry.name,
          projectId: entry.projectId || "",
        });
      } else setModalFields({ name: "", 날짜: workspaceDate(), 내용: "" });
      setModal(/SC-08/.test(current.name) ? "delete" : "task");
    }
    if (
      kind === "accounting" &&
      /AC-0[2346789]|AC-10|AC-11|AC-12|AC-14|AC-15/.test(current.name)
    ) {
      const entry =
        state.entries.find(
          (e) =>
            e.brandId === state.activeBrandId &&
            e.id === state.selected.accounting,
        ) || brandEntries(state, "accounting")[0];
      const create = /AC-02|AC-03|AC-04|AC-06/.test(current.name);
      setModalFields(
        create
          ? {
              name: "",
              유형: "수입",
              날짜: workspaceDate(),
              금액: "",
              입금액: "0",
            }
          : entry
            ? { ...entry.fields, id: entry.id, name: entry.name }
            : {},
      );
      setModal(
        create
          ? "transaction"
          : /AC-08|AC-09/.test(current.name)
            ? "deposit"
            : "transaction-detail",
      );
    }
  }, [screen, current?.id, preview]);
  const sequence = (direction: number) => {
    if (!current) return;
    const group = catalog.filter((s) => s.group === current.group);
    const next = group[group.findIndex((s) => s.id === screen) + direction];
    if (next) go(next.id);
  };
  useEffect(() => {
    if (!new URLSearchParams(location.search).has("audit")) return;
    const reset = (e: Event) => {
      const s = withUtBrands(fresh());
      const owned = s.entries.filter((x) => x.brandId === s.activeBrandId);
      for (const entry of owned) {
        s.selected[entry.kind] = entry.id;
        s.drafts[`${entry.brandId}:${entry.kind}:${entry.id}`] = {
          ...entry.fields,
          [`${names[entry.kind]}명`]: entry.name,
        };
      }
      setStore(s);
      setPreview(false);
      setModal("");
      setToast("");
      setError("");
      setBrandEditing(false);
      setRegisteringBrand(false);
      sessionStorage.removeItem("ax-brand-mode");
      go((e as CustomEvent).detail.screen);
    };
    window.addEventListener("ax:reset-service", reset);
    return () => window.removeEventListener("ax:reset-service", reset);
  }, []);
  // ── 서버 AI 수정안('AI 도움' 패널·문서 AI 어시) ──
  const setDraft = (key: string, patch: Fields) =>
    mutate((s) => ({
      ...s,
      drafts: { ...s.drafts, [key]: { ...(s.drafts[key] || {}), ...patch } },
    }));
  const screenNamed = (prefix: string) =>
    catalog.find((s) => s.name.startsWith(prefix))?.id;
  const aiPlace = () => ({
    brandId: state.activeBrandId || "",
    projectId:
      selected?.kind === "project"
        ? selected.id
        : selected?.projectId || state.selected.project || undefined,
  });
  const aiContext = (skip: string) =>
    Object.entries({ ...selected?.fields, ...fields })
      .filter(
        ([k, v]) =>
          v &&
          v.length < 2000 &&
          labelKey(k) !== labelKey(skip) &&
          !/^(AI |choice:|확인:|section:|image|history|messages)/.test(k) &&
          !v.startsWith("data:"),
      )
      .slice(0, 12)
      .map(([label, value]) => ({ label, value }));
  function runServerAi(both: string, t: string): boolean {
    const title = current?.name || "";
    const panel = AI_PANELS[title.slice(0, 3)];
    const key = scope;
    if (panel && /제안 받기|다시 시도/.test(t)) {
      if (!state.activeBrandId) return false;
      const base = title.slice(0, 3);
      notify("AI 수정안을 만들고 있어요.");
      suggest({
        ...aiPlace(),
        kind: panel.kind,
        field: panel.label,
        text: valueOf(fields, panel.label),
        request: fields["AI 요청"],
        context: aiContext(panel.label),
      })
        .then((proposal) => {
          setDraft(key, { "AI 수정안": proposal });
          const id = screenNamed(base + "-1");
          if (id) go(id);
        })
        .catch((e) => {
          notify(e.message);
          const id = screenNamed(base + "-2");
          if (id) go(id);
        });
      return true;
    }
    if (panel && /선택 항목에 반영/.test(t)) {
      if (!fields["AI 수정안"]) {
        notify("먼저 수정안을 받아 주세요.");
        return true;
      }
      changeField(labelKey(panel.label), fields["AI 수정안"]);
      const id = screenNamed(title.slice(0, 3) + "-3");
      if (id) go(id);
      notify("수정안을 반영했어요. 저장해야 남아요.");
      return true;
    }
    if (kind === "document" && /(^|[^내])보내기|다시 시도|재시도/.test(both)) {
      if (!state.activeBrandId) return false;
      const threadKey = `${key}:ai`;
      const thread = readThread(state.drafts[threadKey]?.대화);
      const retry = /다시 시도|재시도/.test(both);
      const request = retry
        ? [...thread].reverse().find((m) => m.role === "user")?.text || ""
        : (fields["AI 요청"] || "").trim();
      if (!request) {
        notify("AI에 요청할 내용을 입력해 주세요.");
        return true;
      }
      if (thread.at(-1)?.pending) return true;
      const putThread = (rows: AiMessage[]) =>
        setDraft(threadKey, { 대화: writeThread(rows) });
      const asked = retry
        ? thread.filter((_, i) => i !== thread.length - 1 || !thread[i].error)
        : [...thread, { role: "user" as const, text: request }];
      const origin = screen;
      fieldTarget(origin)
        .then((target) => {
          putThread([
            ...asked,
            {
              role: "ai",
              text: "",
              label: target.label.replace(/\s*\((필수|선택)\)/g, "").trim(),
              pending: true,
            },
          ]);
          if (!retry) setDraft(key, { "AI 요청": "" });
          return suggest({
            ...aiPlace(),
            kind: valueOf({ ...selected?.fields, ...fields }, "양식") === "SNS 글" ? "sns" : "doc",
            field: target.label,
            text: valueOf(fields, target.key) || valueOf(selected?.fields || {}, target.key),
            request,
            context: aiContext(target.label),
          }).then((proposal) => ({
            proposal,
            label: target.label.replace(/\s*\((필수|선택)\)/g, "").trim(),
          }));
        })
        .then(({ proposal, label }) => {
          setDraft(key, { "AI 수정안": proposal, aiApplied: "false" });
          putThread([
            ...asked,
            {
              role: "ai",
              label,
              text: `${label} 수정안을 만들었어요. 수정안을 비교한 뒤 반영해 주세요.`,
              proposal,
            },
          ]);
        })
        .catch((e) =>
          putThread([
            ...asked,
            { role: "ai", error: true, text: e?.message || "수정안을 받지 못했어요. 다시 시도해 주세요." },
          ]),
        );
      return true;
    }
    if (kind === "document" && /할 일로 정리/.test(t)) {
      const last = [...readThread(state.drafts[`${key}:ai`]?.대화)]
        .reverse()
        .find((m) => m.role === "ai" && m.proposal);
      if (!last) {
        notify("먼저 AI 수정안을 받아 주세요.");
        return true;
      }
      const docName = selected?.name || fields.문서명 || "문서";
      try {
        mutate((s) =>
          saveEntry(
            s,
            "schedule",
            {
              날짜: workspaceDate(),
              내용: `${docName} · ${last.label || "항목"}

${last.proposal}`,
              status: "예정",
              projectId: selected?.projectId || state.selected.project || "",
            },
            `${last.label || "문서 항목"} 수정안 확인`,
          ),
        );
        notify("오늘 일정에 '수정안 확인' 할 일을 추가했어요.");
      } catch (e) {
        notify((e as Error).message);
      }
      return true;
    }
    return false;
  }
  const action = (name: string, text: string, id: string) => {
    window.dispatchEvent(
      new CustomEvent("ax:action", { detail: { screen, name, text, id } }),
    );
    const t = text.trim(),
      both = `${name} ${t}`;
    const perform = (r: PreviewAction) => {
      window.dispatchEvent(
        new CustomEvent("ax:resolved", {
          detail: { screen, name, text, ...r },
        }),
      );
      if (r.type === "go") go(r.target);
      else if (r.type === "state") changeField(r.key, r.value);
      else if (r.type === "message") notify(r.message);
      else if (r.type === "download") {
        const body =
          Object.entries({ ...selected?.fields, ...fields })
            .filter(([k]) => !k.startsWith("choice:"))
            .map(([k, v]) => `${k}\n${v}`)
            .join("\n\n") || "문서 미리보기";
        const title = selected?.name || "AX STUDIO 문서";
        if (r.format === "word")
          downloadWord(title, body).catch((e) => notify(e.message));
        else if (r.format === "pdf")
          downloadPdf(title, body).catch((e) => notify(e.message));
        else download(title + ".md", body, "text/markdown");
      } else {
        const target =
          previewTrail.current.pop() ||
          (/SC-|SC \/|일정/.test(current?.name || "")
            ? routes.schedule
            : /AC-|정산/.test(current?.name || "")
              ? routes.accounting
              : /GL \/|설정|PROFILE/.test(current?.name || "")
                ? HOME
                : /AI-|참고 범위/.test(current?.name || "")
                  ? routes.chat
                  : routes.docs);
        setModal("");
        setScreen(target);
        location.hash = target;
      }
    };
    if (preview) {
      const r = previewAction(screen, name, text, catalog);
      if (r) {
        perform(r);
        return;
      }
    }

    if (
      !DEMO &&
      !preview &&
      selected?.kind === "document" &&
      valueOf(selected.fields, "양식") !== "SNS 글" &&
      /내려받기|다운로드/.test(both) &&
      /Word|PDF|텍스트|\.md/.test(both)
    ) {
      const format = /Word/.test(both) ? "docx" : /PDF/.test(both) ? "pdf" : "md";
      notify("저장된 내용으로 문서를 만들고 있어요.");
      exportDocument(selected, format)
        .then(() => notify("문서를 내려받았어요."))
        .catch((e) => notify(e.message));
      return;
    }
    if (!DEMO && !preview && runServerAi(both, t)) return;
    if (name.startsWith("NAV /")) {
      const k = name.split("/")[1].trim() as keyof typeof routes;
      if (routes[k]) go(routes[k]);
      return;
    }
    if (/이미지.*(삭제|해제)/.test(both)) {
      changeField("image", "");
      notify("이미지를 해제했어요.");
      return;
    }
    if (/닫기|Close|취소/.test(both)) {
      if (screen === BRAND_SETTINGS) {
        go(HOME);
        return;
      }
      if (modal) setModal("");
      else {
        const previous =
          serviceTrail.current.pop() ||
          (kind === "document"
            ? routes.docs
            : kind === "product"
              ? routes.products
              : kind === "schedule"
                ? routes.schedule
                : kind === "accounting"
                  ? routes.accounting
                  : kind === "chat"
                    ? routes.chat
                    : HOME);
        setScreen(previous);
        location.hash = previous;
      }

      return;
    }
    if (/복사/.test(both)) {
      navigator.clipboard
        ?.writeText(valueOf(fields, "본문", "내용") || t)
        .then(() => notify("복사했어요."))
        .catch(() => notify("브라우저에서 복사를 허용해 주세요."));
      return;
    }
    // '미리보기·다운로드'는 내려받기 전에 미리보기 화면부터 연다
    if (/미리보기/.test(t) && /다운로드/.test(t)) {
      go("179:35007");
      return;
    }
    if (/Word|텍스트|\.md/.test(both) && /내려받기|다운로드/.test(both)) {
      const title = selected?.name || fields.문서명 || "AX STUDIO 문서";
      const body = Object.entries({ ...selected?.fields, ...fields })
        .filter(([k]) => !["image", "productIds"].includes(k))
        .map(([k, v]) => `## ${k}\n\n${v}`)
        .join("\n\n");
      if (/Word/.test(both))
        downloadWord(title, body)
          .then(() => notify("Word 문서를 내려받았어요."))
          .catch((e) => notify(e.message));
      else {
        download(title + ".md", `# ${title}\n\n${body}`, "text/markdown");
        notify("텍스트를 내려받았어요.");
      }
      return;
    }
    if (/PDF|내려받기|다운로드/.test(both)) {
      downloadPdf(
        selected?.name || fields.문서명 || "AX STUDIO 문서",
        Object.entries({ ...selected?.fields, ...fields })
          .filter(([k]) => !["image", "productIds"].includes(k))
          .map(([k, v]) => `${k}\n${v}`)
          .join("\n\n"),
      )
        .then(() => notify("PDF를 내려받았어요."))
        .catch((e) => notify(e.message));
      return;
    }
    if (/내보내기/.test(both)) {
      download(
        "AX-STUDIO-문서.html",
        `<!doctype html><meta charset="utf-8"><title>${selected?.name || "문서"}</title><h1>${selected?.name || "문서"}</h1>${Object.entries(
          { ...selected?.fields, ...fields },
        )
          .map(
            ([k, v]) =>
              `<h2>${escapeHtml(k)}</h2><p>${escapeHtml(v).replaceAll("\n", "<br>")}</p>`,
          )
          .join("")}`,
        "text/html",
      );
      notify("문서를 내려받았어요.");
      return;
    }
    if (/할 일(로| 등록| 추가)|일정에 추가|게시할 일/.test(both)) {
      taskModal(selected?.name || "");
      return;
    }
    if (/브랜드 등록|새 브랜드/.test(both) && !/완료/.test(both)) {
      startBrand();
      return;
    }
    if (/브랜드 정보 (정리|입력|수정)/.test(both)) {
      if (!brand) {
        startBrand();
        return;
      }
      setBrandEditing(true);
      setRegisteringBrand(false);
      sessionStorage.setItem("ax-brand-mode", "edit");
      mutate((s) => ({
        ...s,
        drafts: {
          ...s.drafts,
          [`brand:${brand.id}`]: {
            ...brandFields(brand),
            ...s.drafts[`brand:${brand.id}`],
          },
        },
      }));
      go(BRAND_OPTIONAL_STEPS[0]);
      return;
    }
    if (screen === BRAND_SETTINGS) {
      if (/Close|Dismiss|닫기/.test(both)) {
        go(HOME);
        return;
      }
      if (name.startsWith("Tab /")) {
        const routes: Record<string, string> = {
          general: "299:23560",
          data: "299:23718",
          security: "299:23791",
          profile: "299:23402",
        };
        go(routes[name.split("/")[1].trim()] || BRAND_SETTINGS);
        return;
      }
      if (t === "보완하기") {
        setBrandEditing(true);
        setRegisteringBrand(false);
        sessionStorage.setItem("ax-brand-mode", "edit");
        go(BRAND_OPTIONAL_STEPS[0]);
        return;
      }
      if (t === "수정") {
        setBrandEditing(true);
        setRegisteringBrand(false);
        sessionStorage.setItem("ax-brand-mode", "edit");
        go(BRAND);
        return;
      }
      if (t === "보기") {
        go(routes.projects);
        return;
      }
    }
    if (BRAND_OPTIONAL_STEPS.includes(screen)) {
      const step = BRAND_OPTIONAL_STEPS.indexOf(screen);
      if (/^\d\. /.test(t)) {
        go(BRAND_OPTIONAL_STEPS[Number(t[0]) - 1]);
        return;
      }
      if (name.startsWith("Edit button")) {
        const label = name.split("summary:")[1] || "";
        const target = /이야기/.test(label)
          ? 0
          : /말투/.test(label)
            ? 1
            : /로고/.test(label)
              ? 2
              : /외부/.test(label)
                ? 3
                : -1;
        go(target < 0 ? BRAND : BRAND_OPTIONAL_STEPS[target]);
        return;
      }
      if (/저장하고 설정으로/.test(t)) {
        commitBrand(editingExistingBrand ? BRAND_SETTINGS : "1272:76071");
        return;
      }
      if (/Previous|이전/.test(both)) {
        go(
          step
            ? BRAND_OPTIONAL_STEPS[step - 1]
            : editingExistingBrand
              ? BRAND_SETTINGS
              : HOME,
        );
        return;
      }
      if (/Next|Secondary|다음|입력 내용 확인|건너뛰기/.test(both)) {
        if (
          !editingExistingBrand &&
          step === 0 &&
          !valueOf(fields, "브랜드명").trim()
        ) {
          setError("브랜드명을 입력해 주세요.");
          return;
        }
        go(BRAND_OPTIONAL_STEPS[Math.min(step + 1, 4)]);
        return;
      }
      if (
        /^Choice \//.test(name) &&
        ![...BRAND_CATEGORY_OPTIONS, "직접 입력"].includes(t)
      ) {
        const values = valueOf(fields, "브랜드 말투")
          .split(", ")
          .filter(Boolean);
        const next = values.includes(t)
          ? values.filter((x) => x !== t).join(", ")
          : [...values, t].join(", ");
        // 저장 키는 라벨 키(브랜드말투) 하나로. 띄어 쓴 예전 키는 지워 읽는 값과 쓰는 값이 갈리지 않게 한다.
        mutate((s) => {
          const { ["브랜드 말투"]: _old, ...rest } = {
            ...fields,
            ...s.drafts[scope],
          };
          return {
            ...s,
            drafts: { ...s.drafts, [scope]: { ...rest, 브랜드말투: next } },
          };
        });
        return;
      }
      if (/^Choose /.test(name)) {
        changeField("대표 컬러", t);
        return;
      }
    }
    if (kind === "brand") {
      if (/브랜드 등록 완료|브랜드 정보 저장|저장하고 완료/.test(t)) {
        commitBrand();
        return;
      }
      if (name.startsWith("Edit button")) {
        go(BRAND);
        return;
      }
      if (/Previous|이전/.test(both)) {
        screen === BRAND ? go(HOME) : sequence(-1);
        return;
      }
      if (/Next|다음|확인하기/.test(both)) {
        if (screen === BRAND && !valueOf(fields, "브랜드명", "브랜드 이름")) {
          setError("브랜드명을 입력해 주세요.");
          return;
        }
        go(
          screen === BRAND
            ? BRAND2
            : screen === BRAND2
              ? BRAND3
              : catalog[catalog.findIndex((s) => s.id === screen) + 1]?.id ||
                BRAND3,
        );
        return;
      }
      if (/저장|시작|완료|등록|확인/.test(both) && !/^Choice/.test(name)) {
        commitBrand();
        return;
      }
      if (/^Choice|직접 입력/.test(name)) {
        if (t === "직접 입력") {
          setModalFields({
            name: CUSTOM_BRAND_CATEGORY,
            value: customBrandCategory(fields),
          });
          setModal("brand-category");
        } else {
          const values = (fields["작업 분야"] || "")
            .split(", ")
            .filter(Boolean);
          changeField(
            "작업 분야",
            values.includes(t)
              ? values.filter((x) => x !== t).join(", ")
              : [...values, t].join(", "),
          );
        }
        return;
      }
    }
    if (
      /프로젝트 생성|프로젝트 만들기|새 프로젝트/.test(both) &&
      kind !== "project"
    ) {
      create("project");
      return;
    }
    if (/제품 등록|첫 제품 등록/.test(both) && !/등록하고/.test(both)) {
      create("product");
      return;
    }
    if (/새 문서|문서 만들기/.test(both)) {
      create("document");
      return;
    }
    if (/프로젝트 선택|프로젝트 목록/.test(both)) {
      go(routes.projects);
      return;
    }
    if (/제품 정보|제품 목록/.test(both) && kind !== "product") {
      go(routes.products);
      return;
    }
    if (kind === "project") {
      if (/제품.*(선택|연결)/.test(both)) {
        setModal("product-picker");
        return;
      }
      if (/생성|저장|만들기|시작하기/.test(both) && screen !== "179:21576") {
        commit("project", {}, "179:21576");
        return;
      }
      if (/수정/.test(both)) {
        go("1205:71258");
        return;
      }
    }
    if (kind === "product") {
      if (/나가기|초안 저장/.test(both)) {
        commit("product", { status: "작성 중" }, routes.products);
        return;
      }
      if (/다음/.test(both)) {
        if (screen === "179:21680" && !valueOf(fields, "제품명", "제품 이름")) {
          setError("제품명을 입력해 주세요.");
          return;
        }
        go(screen === "179:21680" ? "179:21720" : "179:21798");
        return;
      }
      if (/이전/.test(both)) {
        go(screen === "179:21798" ? "179:21720" : "179:21680");
        return;
      }
      if (/등록하고|등록 완료|저장하기/.test(both)) {
        commit(
          "product",
          {
            initialStock:
              valueOf(fields, "현재 재고", "제작 수량", "초기 수량") || "0",
          },
          routes.products,
        );
        return;
      }
      if (/컬러 추가|크기.*추가/.test(both)) {
        setModalFields({
          value: "",
          option: /컬러/.test(both) ? "컬러" : "크기",
        });
        setModal("option");
        return;
      }
      if (/조합 생성/.test(both)) {
        if (!fields.컬러 || !fields.크기) {
          setError("컬러와 크기를 먼저 추가해 주세요.");
          return;
        }
        changeField(
          "조합",
          fields.컬러
            .split(",")
            .flatMap((c) => fields.크기.split(",").map((s) => `${c} / ${s}`))
            .join("\n"),
        );
        notify("옵션 조합을 만들었어요.");
        return;
      }
      if (/제작.*기록|판매.*기록|재고 조정/.test(both)) {
        setModalFields({
          mode: /판매/.test(both)
            ? "sold"
            : /조정/.test(both)
              ? "adjustment"
              : "produced",
          amount: "",
        });
        setModal("quantity");
        return;
      }
      if (/수정/.test(both)) {
        go("179:35627");
        return;
      }
      if (/휴지통|삭제/.test(both)) {
        setModal("delete");
        return;
      }
    }
    if (kind === "document") {
      if (/CONFIG \/|구성·제품 변경|참고 제품/.test(both)) {
        go("337:25115");
        return;
      }
      if (/문서 관리|문서 목록/.test(both)) {
        go(routes.docs);
        return;
      }
      if (/연결된 할 일 확인/.test(both)) {
        const doc = state.entries.find(
          (e) => e.id === state.selected.document,
        );
        mutate((s) => ({
          ...s,
          drafts: {
            ...s.drafts,
            [`${s.activeBrandId}:calendar`]: {
              ...s.drafts[`${s.activeBrandId}:calendar`],
              project: doc?.projectId || "",
              scope: "all",
              trash: "false",
              view: "목록",
            },
          },
        }));
        go("184:15862");
        return;
      }
      if (
        /양식|펀딩 상세페이지|프로젝트 사업계획서|브랜드 사업계획서/.test(
          both,
        ) &&
        /Choice|Card|Template|양식/.test(name)
      ) {
        changeField("양식", t);
        return;
      }
      if (screen === "179:27912" && /다음|선택|작성/.test(both)) {
        go("179:27961");
        return;
      }
      if (/^Product|제품.*선택/.test(name)) {
        changeField("제품", t);
        return;
      }
      if (/작성 시작|문서 생성/.test(both)) {
        changeField(
          "문서명",
          `${brand?.name || ""} ${fields.양식 || "펀딩 상세페이지"}`,
        );
        go("179:28124");
        return;
      }
      const planTab = name.match(/^Choice \/ B0([1-8])/);
      if (planTab) {
        const family =
          /DOC \/ brand/.test(current?.name || "") ||
          fields.양식 === "브랜드 사업계획서"
            ? "brand"
            : "project";
        const target = catalog.find((s) =>
          s.name.startsWith(`DOC / ${family} / ${planTab[1]}·8`),
        );
        if (target) go(target.id);
        return;
      }
      if (/Outline\s*\//.test(name)) {
        const term = name.split("/")[1].trim();
        const doc = catalog.find(
          (s) =>
            s.name.startsWith("DOC / funding /") &&
            (s.name.endsWith(term) ||
              s.name.includes(
                term === "옵션·리워드"
                  ? "리워드 구성"
                  : term === "제작자 이야기"
                    ? "만든 배경"
                    : term,
              )),
        );
        if (doc) go(doc.id);
        return;
      }
      if (/Step next|다음/.test(both)) {
        const m = current?.name.match(/DOC \/ (\w+) \/ (\d)·8/);
        if (m) {
          const next = catalog.find((s) =>
            s.name.startsWith(`DOC / ${m[1]} / ${+m[2] + 1}·8`),
          );
          if (next) go(next.id);
          else go("179:34540");
        } else sequence(1);
        return;
      }
      if (/Step previous|이전/.test(both)) {
        const m = current?.name.match(/DOC \/ (\w+) \/ (\d)·8/);
        if (m) {
          const prev = catalog.find((s) =>
            s.name.startsWith(`DOC / ${m[1]} / ${+m[2] - 1}·8`),
          );
          if (prev) go(prev.id);
        } else sequence(-1);
        return;
      }
      if (/검토하기|문서 검토/.test(both)) {
        go("179:34540");
        return;
      }
      if (/직접 확인|확인했|확인 완료/.test(both)) {
        changeField(`확인:${t}`, "true");
        notify("확인한 항목으로 표시했어요.");
        return;
      }
      if (/작성 완료|완료하기/.test(both)) {
        if (!Object.values(fields).some((v) => v.trim())) {
          setError("문서 내용을 작성해 주세요.");
          return;
        }
        commit(
          "document",
          { status: "작성 완료" },
          /사업계획서/.test(valueOf({ ...selected?.fields, ...fields }, "양식"))
            ? "179:34983"
            : "179:34960",
        );
        return;
      }
      if (/항목 저장|Save state/.test(both)) {
        const step = current?.name.match(/(\d)·8/);
        commit("document", {
          status: "작성 중",
          ...(step ? { ["section:" + step[1]]: "saved" } : {}),
        });
        return;
      }
      if (/저장/.test(both)) {
        commit("document", { status: "작성 중" }, routes.docs);
        return;
      }
      if (/미리보기/.test(both)) {
        go("179:35007");
        return;
      }
      if (/수정안 비교/.test(both)) {
        go("179:28588");
        return;
      }
      if (/수정안.*(반영|적용)|이 글 사용/.test(both)) {
        changeField(
          "본문",
          fields["AI 수정안"] ||
            `${valueOf(fields, "본문", "내용")}\n제품의 특징과 제작 과정을 담아 소개합니다.`,
        );
        changeField("aiApplied", "true");
        changeField("reviewStatus", "검토 완료");
        go("179:28530");
        notify("수정안을 문서에 반영했어요.");
        return;
      }
      if (/이미지 편집/.test(both)) {
        go("179:28746");
        return;
      }
      if (/참고 자료/.test(both)) {
        setModal("references");
        return;
      }
    }
    if (/SNS 글/.test(both)) {
      startSns();
      return;
    }
    if (/새 대화/.test(both)) {
      draftSet("chat");
      go("179:22044");
      return;
    }
    if (/참고 범위|기본 참고/.test(both)) {
      setModal("references");
      return;
    }
    if (/보내기|다시 시도|재시도/.test(both)) {
      notify("로컬 예시 답변을 준비했어요.");
      changeField("aiApplied", "false");
      changeField(
        "AI 수정안",
        "제품의 특징과 제작 과정을 중심으로 소개해 보세요. 사진·가격·배송 일정을 함께 정리하면 좋아요.",
      );
      if (kind === "chat") go("179:22069");
      return;
    }
    if (/선택|Choice|Filter|Toggle|Checkbox|Radio/.test(name)) {
      selectText(t);
      return;
    }
    if (/이전|Previous/.test(both)) {
      sequence(-1);
      return;
    }
    if (/다음|Next|계속/.test(both)) {
      sequence(1);
      return;
    }
    const candidates = catalog.filter(
      (s) => s.id !== screen && s.name.includes(t) && t.length > 3,
    );
    if (candidates.length === 1) {
      go(candidates[0].id);
      return;
    }
    if (/hover|Hover/.test(name)) return;
    const resolved = previewAction(screen, name, text, catalog);
    if (resolved) {
      perform(resolved);
      return;
    }
    // 'DOC-14 문서 정보 저장 안내'의 확인은 안내를 닫고 문서로 돌아간다
    if (screen === "179:34472" && /^확인$/.test(t)) {
      go(documentOrigin);
      return;
    }
    // 정해 둔 동작이 없는 저장·확인 버튼만 일반 안내(정해 둔 이동·상태가 먼저)
    if (/저장|적용|확인/.test(both)) {
      notify("변경 내용을 저장했어요.");
      return;
    }
    window.dispatchEvent(
      new CustomEvent("ax:unhandled", { detail: { screen, name, text, id } }),
    );
    setError(`“${t || name}” 동작의 대상 항목을 선택해 주세요.`);
  };
  const menuScreen = settingsOpen ? settingsOrigin : screen;
  const menuKind = screenKind(catalog.find((s) => s.id === menuScreen));
  const activeMenu = ["179:22547", "179:22592", "179:22634"].includes(
    menuScreen,
  )
    ? "docs"
    : menuScreen === BRAND_HOME ||
        menuScreen === "1272:76071" ||
        menuScreen === "1269:76016"
      ? "home"
      : menuKind === "brand"
        ? ""
        : menuKind === "project"
          ? "projects"
          : menuKind === "product"
            ? "products"
            : menuKind === "document"
              ? "docs"
              : menuKind === "account"
                ? "settings"
                : menuKind === "chat"
                  ? "chat"
                  : kind;
  const nav = (key: keyof typeof routes) => {
    if (
      !brand &&
      !["home", "settings", "notifications", "brands"].includes(key)
    ) {
      startBrand();
      return;
    }
    go(key === "home" ? BRAND_HOME : routes[key]);
  };
  const launchHomeTask = (task: HomeTask, brandId: string) => {
    mutate((s) => (s.activeBrandId === brandId ? s : switchBrand(s, brandId)));
    setHomeTask(null);
    if (task === "product") {
      draftSet("product");
      go(forms.product);
    } else if (task === "chat") {
      draftSet("chat");
      go(routes.chat);
    } else if (task === "sns") {
      startSns(brandId);
    } else {
      mutate((s) => ({
        ...s,
        selected: { ...s.selected, document: undefined },
        drafts: {
          ...s.drafts,
          [`${brandId}:document:new`]: {
            양식:
              task === "funding" ? "펀딩 상세페이지" : "프로젝트 사업계획서",
          },
        },
      }));
      go(task === "funding" ? "179:27961" : "179:27912");
    }
  };
  const aiPanel = !DEMO && !preview ? AI_PANELS[(current?.name || "").slice(0, 3)] : undefined;
  const replacements: Record<string, string> = {
    ...(aiPanel && /^[PSA]+AI-1/.test(current?.name || "")
      ? Object.fromEntries(
          AI_SAMPLES.map(([before, after]) => [
            [before, valueOf(fields, aiPanel.label) || "아직 작성한 내용이 없어요."],
            [after, fields["AI 수정안"] || "수정안을 받지 못했어요. 다시 시도해 주세요."],
          ]).flat(),
        )
      : {}),
    "\uc9c1\uc811 \uc0c9\uc744 \uc785\ud788\uace0 \uad6c\uc6cc\ub0b8 \uce60\ubcf4 \uc7a5\uc2dd\uc73c\ub85c \uc624\ub798 \uc4f8 \ubb3c\uac74\uc744 \ub9cc\ub4ed\ub2c8\ub2e4.":
      "\uc81c\uc791 \uacfc\uc815\uacfc \uc791\uc5c5\uc5d0\uc11c \uc911\uc694\ud558\uac8c \uc0dd\uac01\ud558\ub294 \uc810\uc744 \uc801\uc5b4\uc8fc\uc138\uc694.",
    "\uc624\ub298\uc758 \uc637\ucc28\ub9bc\uc5d0 \uc791\uc740 \uc0c9 \ud558\ub098\ub97c \ub354\ud574\ubcf4\uc138\uc694.":
      "\uc608: \uc7ac\ub8cc\uc758 \ud2b9\uc9d5\uc744 \uc77c\uc0c1\uc801\uc778 \ub9d0\ub85c \uc18c\uac1c\ud574\uc694.",
    "이번 프로젝트의 목표를 정하고 시작해요": "새 프로젝트",
    "프로젝트명과 목표부터 적어주세요. 제품·날짜·필요한 결과물은 나중에 바꿀 수 있어요.":
      "이번 작업의 이름과 목표를 정해 주세요. 나머지는 나중에 추가할 수 있어요.",
    ...(!editingExistingBrand && screen === BRAND_OPTIONAL_STEPS[0]
      ? {
          "추가 정보 · 선택": "브랜드 등록",
          "작업에 담긴 이야기를 들려주세요.":
            "브랜드와 작업 이야기를 소개해 주세요.",
          "모두 선택 항목이에요. 지금 떠오르는 내용만 적어도 괜찮아요.":
            "브랜드명은 필수예요. 나머지는 아는 만큼 적고 나중에 보완해도 괜찮아요.",
        }
      : {}),
    "저장하고 설정으로":
      registeringBrand || !brand ? "브랜드 등록 완료" : "저장하고 설정으로",
    "온결 공방": valueOf(fields, "브랜드명") || brand?.name || "브랜드",
    "직접 만든 칠보 장신구로 일상에 작은 색을 더하는 공방입니다.":
      valueOf(brand?.fields || {}, "한 줄 소개") ||
      "브랜드 소개는 브랜드 정보에서 추가할 수 있어요.",
    ...(() => {
      const docName =
        state.entries.find(
          (e) =>
            e.id === state.selected.document &&
            e.brandId === state.activeBrandId,
        )?.name || valueOf(fields, "문서명");
      return docName
        ? {
            "칠보 팔찌 펀딩 상세페이지": docName,
            "칠보 팔찌 제품 사업계획서": docName,
          }
        : {};
    })(),
    "칠보 팔찌 컬렉션":
      state.entries.find((e) => e.id === state.selected.project)?.name ||
      brand?.name ||
      "프로젝트",
    "칠보 컬러 팔찌":
      state.entries.find((e) => e.id === state.selected.product)?.name ||
      "제품",
  };
  const Icon = ({ name }: { name: string }) =>
    icons[name] ? (
      <img src={icons[name]} alt="" />
    ) : (
      <span aria-hidden="true">{name === "add" ? "+" : "·"}</span>
    );
  const isAccount = /^AU-|온보딩 페이지/.test(current?.name || "");
  function renderMain(viewScreen = screen): React.ReactNode {
    const screen = viewScreen;
    const current = catalog.find((s) => s.id === screen);
    const kind = screenKind(current);
    const selected =
      kind !== "brand" && kind !== "account"
        ? state.entries.find(
            (e) =>
              e.id === state.selected[kind] &&
              e.brandId === state.activeBrandId,
          )
        : undefined;
    const fields =
      viewScreen === menuScreen && settingsOpen
        ? state.drafts[
            `${state.activeBrandId}:${kind}:${selected?.id || "new"}`
          ] ||
          selected?.fields ||
          {}
        : state.drafts[scope] ||
          (editingExistingBrand ? brandFields(brand) : {});
    const documentFields = { ...selected?.fields, ...fields };
    const completed =
      selected?.status === "작성 완료"
        ? 8
        : Object.entries(documentFields).filter(
            ([k, v]) => /^section:[1-8]$/.test(k) && v === "saved",
          ).length;
    const documentMeta =
      kind === "document"
        ? {
            images: state.entries
              .filter(
                (e) =>
                  e.kind === "product" &&
                  e.brandId === state.activeBrandId &&
                  !e.deleted &&
                  e.fields.image &&
                  (documentFields.productIds || "").split(",").includes(e.id),
              )
              .map((e) => ({
                id: `product:${e.id}`,
                src: e.fields.image,
                name: e.name,
                productId: e.id,
              })),
            products: state.entries
              .filter(
                (e) =>
                  e.kind === "product" &&
                  e.brandId === state.activeBrandId &&
                  !e.deleted &&
                  (documentFields.productIds || "").split(",").includes(e.id),
              )
              .map((e) => ({
                name: e.name,
                price: valueOf(e.fields, "기본판매가"),
                facts: [
                  ["소재", valueOf(e.fields, "소재")],
                  ["컬러", valueOf(e.fields, "컬러")],
                  ["크기·규격", valueOf(e.fields, "크기", "크기·규격")],
                  ["옵션", valueOf(e.fields, "옵션")],
                ]
                  .filter(([, v]) => v)
                  .map(([k, v]) => `${k} ${v}`)
                  .join(" / "),
              })),
            title: selected?.name || fields.문서명 || "새 문서",
            subtitle: `${state.entries.find((e) => e.id === selected?.projectId)?.name || brand?.name || "브랜드"} · ${documentFields.양식 || "문서"}`,
            completed,
            // 서버 AI를 쓰는 화면만 실제 대화(데모는 Figma 예시 대화 그대로)
            aiThread: DEMO ? undefined : readThread(state.drafts[`${scope}:ai`]?.대화),
            step: Number(current?.name.match(/\/ ([1-8])·8/)?.[1] || 1),
            dirty: Object.entries(fields).some(
              ([k, v]) =>
                !/^AI |^choice:|^선택$|^aiApplied$|^reviewStatus$/.test(k) &&
                k !== "문서명" &&
                v !== (selected?.fields[k] || ""),
            ),
          }
        : undefined;
    if (preview)
      return (
        <DesignView
          screen={screen}
          fields={fields}
          setField={changeField}
          action={action}
          preview
          replacements={{}}
          notify={notify}
        />
      );
    if (
      [
        "179:35007",
        "179:35089",
        "179:35150",
        "1205:71384",
        "1247:75752",
      ].includes(screen)
    ) {
      const f = { ...selected?.fields, ...fields };
      const family =
        f.양식 === "프로젝트 사업계획서"
          ? "project"
          : f.양식 === "브랜드 사업계획서"
            ? "brand"
            : "funding";
      const sections = catalog
        .filter((s) => s.name.startsWith(`DOC / ${family} / `))
        .sort(
          (a, b) =>
            Number(a.name.match(/([1-8])·8/)?.[1] || 0) -
            Number(b.name.match(/([1-8])·8/)?.[1] || 0),
        );
      return (
        <DocumentPreview
          entry={selected}
          fields={f}
          projectName={
            state.entries.find((e) => e.id === selected?.projectId)?.name ||
            brand?.name ||
            "브랜드"
          }
          sections={sections}
          back={() => go(documentOrigin)}
          list={() => go(routes.docs)}
          exportFile={(format) =>
            action("Action / 다운로드", `${format} 내려받기`, "handoff-preview")
          }
        />
      );
    }
    if (screen === "179:21389" || screen === "1205:71258") {
      const editing = screen === "1205:71258";
      if (
        editing &&
        (!selected || selected.kind !== "project" || selected.deleted)
      )
        return (
          <div className="page">
            <h1>수정할 프로젝트를 선택해 주세요.</h1>
            <Button onClick={() => go(routes.projects)}>프로젝트 목록</Button>
          </div>
        );
      const linkedIds = editing
        ? [
            ...new Set([
              ...(selected?.fields.productIds || "").split(",").filter(Boolean),
              ...brandEntries(state, "product")
                .filter((p) => p.projectId === selected?.id)
                .map((p) => p.id),
            ]),
          ].join(",")
        : "";
      const formFields = editing
        ? {
            ...selected?.fields,
            프로젝트명: selected?.name || "",
            목표일: valueOf(
              selected?.fields || {},
              "목표일",
              "종료일",
              "목표 일정",
            ),
            productIds: linkedIds,
            ...fields,
          }
        : fields;
      return (
        <ProjectCreate
          key={`${screen}:${selected?.id || "new"}`}
          editing={editing}
          fields={formFields}
          setField={(key, value) =>
            mutate((s) => ({
              ...s,
              drafts: {
                ...s.drafts,
                [scope]: { ...formFields, ...s.drafts[scope], [key]: value },
              },
            }))
          }
          brandName={brand?.name || "브랜드"}
          products={brandEntries(state, "product")}
          save={() => {
            const patch = { ...formFields, ...stateRef.current.drafts[scope] };
            if (commit("project", patch, "179:21576") && editing) {
              const ids = (patch.productIds || "").split(",").filter(Boolean);
              mutate((s) => ({
                ...s,
                entries: s.entries.map((p) =>
                  p.kind === "product" &&
                  p.brandId === s.activeBrandId &&
                  p.projectId === selected?.id &&
                  !ids.includes(p.id)
                    ? { ...p, projectId: undefined }
                    : p,
                ),
              }));
            }
          }}
          cancel={() => {
            if (editing && selected) draftSet("project", selected);
            go(editing ? "179:21576" : routes.projects);
          }}
        />
      );
    }
    if (isAccount)
      return (
        <>
          <AccountFlow
            home={() => go(HOME)}
            signedIn={signIn}
            screen={screen}
            go={go}
            state={state}
            mutate={mutate}
            notify={notify}
          />
          {session !== "ready" && (
            <ThemeToggle
              dark={resolveTheme(guestTheme) === "dark"}
              onToggle={toggleGuestTheme}
            />
          )}
        </>
      );
    if (screen === routes.brands)
      return (
        <div className="page">
          <PageHeader
            title="내 브랜드"
            description="작업할 브랜드를 선택하세요."
            actions={
              <Button primary onClick={startBrand}>
                브랜드 등록
              </Button>
            }
          />
          <div className="gallery">
            {state.brands.map((b) => (
              <button
                key={b.id}
                className="card brand-tile"
                onClick={() => chooseBrand(b.id)}
              >
                {b.image ? (
                  <img src={b.image} alt="" />
                ) : (
                  <span className="avatar">{Array.from(b.name)[0]}</span>
                )}
                <strong>{b.name}</strong>
                <span>{b.author || "브랜드 정보 관리"}</span>
              </button>
            ))}
          </div>
        </div>
      );
    if (["337:25115", "179:34540", "179:34595", "179:34645"].includes(screen)) {
      const origin = [
        "337:25115",
        "179:34540",
        "179:34595",
        "179:34645",
      ].includes(documentOrigin)
        ? "179:28124"
        : documentOrigin;
      const doc = state.entries.find(
          (e) =>
            e.id === state.selected.document &&
            e.brandId === state.activeBrandId,
        ),
        docScope = `${state.activeBrandId}:document:${doc?.id || "new"}`,
        docFields = { ...doc?.fields, ...state.drafts[docScope] };
      const savePatch = (patch: Fields) => {
        mutate((s) => {
          const data: Fields = {
            ...docFields,
            ...patch,
            status: patch.status || doc?.status || "작성 중",
          };
          const saved = saveEntry(
            s,
            "document",
            data,
            doc?.name || data.문서명 || `${brand?.name} 문서`,
            doc?.id,
          );
          return {
            ...saved,
            drafts: {
              ...saved.drafts,
              [`${s.activeBrandId}:document:${saved.selected.document}`]: data,
            },
          };
        });
        go(origin);
        notify("문서에 저장했어요.");
      };
      const family =
        docFields.양식 === "프로젝트 사업계획서"
          ? "project"
          : docFields.양식 === "브랜드 사업계획서"
            ? "brand"
            : "funding";
      const sections = catalog
        .filter((c) => c.name.startsWith(`DOC / ${family} / `))
        .filter((c) => /\/ [1-8]·8/.test(c.name))
        .sort(
          (a, b) =>
            Number(a.name.match(/\/ ([1-8])·8/)?.[1]) -
            Number(b.name.match(/\/ ([1-8])·8/)?.[1]),
        );
      return (
        <>
          <div className="comparison-origin" inert aria-hidden="true">
            {renderMain(origin)}
          </div>
          {screen === "337:25115" ? (
            <DocumentProducts
              products={brandEntries(state, "product")}
              fields={docFields}
              onClose={() => go(origin)}
              onApply={savePatch}
            />
          ) : (
            <DocumentReview
              name={doc?.name || docFields.문서명 || "문서"}
              fields={docFields}
              sections={sections}
              onClose={() => go(origin)}
              onEdit={go}
              onPreview={() => go("179:35007")}
              onComplete={() => {
                savePatch({ status: "작성 완료" });
                go(
                  /사업계획서/.test(valueOf(docFields, "양식"))
                    ? "179:34983"
                    : "179:34960",
                );
              }}
            />
          )}
        </>
      );
    }
    if (screen === "179:28588") {
      const origin =
        comparisonOrigin === screen ? "1113:49908" : comparisonOrigin;
      const doc = state.entries.find(
        (e) =>
          e.id === state.selected.document && e.brandId === state.activeBrandId,
      );
      const documentScope = `${state.activeBrandId}:document:${doc?.id || "new"}`;
      const comparisonFields = {
        ...doc?.fields,
        ...state.drafts[documentScope],
      };
      const product = state.entries.find(
        (e) =>
          e.id === state.selected.product && e.brandId === state.activeBrandId,
      );
      const fallback = !DEMO ? "" : [
        brand?.fields["한 줄 소개"],
        product?.name,
        product?.fields.제작의도,
      ]
        .filter(Boolean)
        .join("\n\n");
      return (
        <>
          <div className="comparison-origin" inert aria-hidden="true">
            {renderMain(origin)}
          </div>
          <DocumentComparison
            origin={origin}
            fields={comparisonFields}
            fallback={fallback}
            onClose={() => go(origin)}
            onApply={(patch) => {
              mutate((s) => {
                const existing = s.entries.find(
                  (e) =>
                    e.id === s.selected.document &&
                    e.brandId === s.activeBrandId,
                );
                const oldScope = `${s.activeBrandId}:document:${existing?.id || "new"}`;
                const data: Fields = {
                  ...existing?.fields,
                  ...s.drafts[oldScope],
                  ...patch,
                  ...(catalog
                    .find((c) => c.id === origin)
                    ?.name.match(/\/ ([1-8])·8/)?.[1]
                    ? {
                        [`section:${catalog.find((c) => c.id === origin)?.name.match(/\/ ([1-8])·8/)?.[1]}`]:
                          "saved",
                      }
                    : {}),
                  aiApplied: "true",
                  reviewStatus: "검토 완료",
                  status:
                    existing?.status === "작성 완료" ? "작성 완료" : "작성 중",
                };
                const saved = saveEntry(
                  s,
                  "document",
                  data,
                  existing?.name ||
                    data.문서명 ||
                    `${brand?.name || "브랜드"} 문서`,
                  existing?.id,
                );
                return {
                  ...saved,
                  drafts: {
                    ...saved.drafts,
                    [`${s.activeBrandId}:document:${saved.selected.document}`]:
                      data,
                  },
                };
              });
              go(origin);
              notify("수정안을 저장하고 문서에 반영했어요.");
            }}
          />
        </>
      );
    }
    if (screen === HOME)
      return (
        <PlatformHome
          state={state}
          icons={icons}
          choose={chooseBrand}
          add={startBrand}
          start={(task) =>
            state.brands.length ? setHomeTask(task) : startBrand()
          }
          open={(entry) => {
            mutate((s) => switchBrand(s, entry.brandId));
            openEntry(entry);
          }}
          settings={() => go(routes.settings)}
        />
      );
    if ([BRAND_HOME, "1272:76071", "1269:76016"].includes(screen))
      return (
        <BrandHome
          state={state}
          brand={brand}
          icons={icons}
          platform={() => go(HOME)}
          create={(kind) => create(kind)}
          nav={(key) => {
            if (key === "schedule-list") {
              mutate((s) => ({
                ...s,
                drafts: {
                  ...s.drafts,
                  [`${s.activeBrandId}:calendar`]: {
                    ...s.drafts[`${s.activeBrandId}:calendar`],
                    project: "",
                    scope: "all",
                    trash: "false",
                    view: "목록",
                    month: workspaceDate().slice(0, 7),
                    day: workspaceDate(),
                  },
                },
              }));
              go("184:15862");
              return;
            }
            if (key === "schedule")
              mutate((s) => ({
                ...s,
                drafts: {
                  ...s.drafts,
                  [`${s.activeBrandId}:calendar`]: {
                    ...s.drafts[`${s.activeBrandId}:calendar`],
                    project: "",
                    scope: "all",
                    trash: "false",
                  },
                },
              }));
            nav(key as keyof typeof routes);
          }}
          open={openEntry}
          edit={() => action("", "브랜드 정보 정리", "")}
          start={(task) => brand && launchHomeTask(task, brand.id)}
        />
      );
    if (listKinds[screen])
      return (
        <EntryList
          kind={listKinds[screen]}
          state={state}
          search={search}
          setSearch={setSearch}
          filter={screen === "1240:128153" ? "휴지통" : filter}
          setFilter={setFilter}
          create={create}
          open={openEntry}
          mutate={mutate}
          notify={notify}
          go={go}
        />
      );
    if (
      [
        "179:21680",
        "179:21720",
        "179:21798",
        "179:21846",
        "179:35627",
        "1240:128223",
        "1240:128311",
      ].includes(screen)
    )
      return (
        <ProductWizard
          screen={screen}
          fields={fields}
          setField={changeField}
          go={go}
          notify={notify}
          isFirst={brandEntries(state, "product").length === 0}
          editing={!!selected}
          save={(draft) => {
            if (Number(fields.initialStock || 0) < 0) {
              notify("현재 재고는 0 이상이어야 해요.");
              return;
            }
            commit(
              "product",
              { status: draft ? "작성 중" : "등록 완료" },
              routes.products,
            );
          }}
        />
      );
    if (screen === "179:21890" && selected)
      return (
        <ProductDetail
          entry={selected}
          edit={() => go("179:35627")}
          quantity={(mode) => {
            setModalFields({ mode, amount: "" });
            setModal("quantity");
          }}
          remove={() => setModal("delete")}
        />
      );
    if (screen === "179:21576")
      return (
        <ProjectHome
          entry={state.entries.find((e) => e.id === state.selected.project)}
          state={state}
          open={openEntry}
          edit={() => {
            const project = state.entries.find(
              (e) =>
                e.id === state.selected.project &&
                e.brandId === state.activeBrandId &&
                e.kind === "project",
            );
            if (project) draftSet("project", project);
            go("1205:71258");
          }}
          start={(task) => {
            const projectId = state.selected.project;
            if (!projectId) return;
            if (task === "task") {
              taskModal("", workspaceDate(), projectId);
              return;
            }
            if (task === "sns") {
              startSns(state.activeBrandId, projectId);
              return;
            }
            mutate((s) => ({
              ...s,
              selected: { ...s.selected, document: undefined },
              drafts: {
                ...s.drafts,
                [`${s.activeBrandId}:document:new`]: {
                  projectId,
                  productIds:
                    s.entries.find((e) => e.id === projectId)?.fields
                      .productIds || "",
                },
              },
            }));
            go("179:27912");
          }}
          saveMemos={(value) => {
            const projectId = state.selected.project;
            if (!projectId) return;
            mutate((s) => {
              const project = s.entries.find(
                (e) => e.id === projectId && e.brandId === s.activeBrandId,
              );
              if (!project) return s;
              const next = updateEntry(s, projectId, {
                fields: { ...project.fields, 메모보드: value },
              });
              const key = `${s.activeBrandId}:project:${projectId}`;
              return next.drafts[key]
                ? {
                    ...next,
                    drafts: {
                      ...next.drafts,
                      [key]: { ...next.drafts[key], 메모보드: value },
                    },
                  }
                : next;
            });
          }}
          link={(ids) => {
            const projectId = state.selected.project;
            if (!projectId) return;
            mutate((s) => {
              const project = s.entries.find(
                (e) => e.id === projectId && e.brandId === s.activeBrandId,
              );
              if (!project) return s;
              const productIds = ids.join(",");
              const next = updateEntry(s, projectId, {
                fields: { ...project.fields, productIds },
              });
              return {
                ...next,
                entries: next.entries.map((e) =>
                  e.kind === "product" &&
                  e.brandId === s.activeBrandId &&
                  e.projectId === projectId &&
                  !ids.includes(e.id)
                    ? { ...e, projectId: undefined }
                    : e,
                ),
                drafts: {
                  ...next.drafts,
                  [`${s.activeBrandId}:project:${projectId}`]: {
                    ...next.drafts[`${s.activeBrandId}:project:${projectId}`],
                    ...project.fields,
                    productIds,
                  },
                },
              };
            });
            notify("연결 제품을 저장했어요.");
          }}
        />
      );
    if (
      [
        "179:27912",
        "179:27961",
        "179:27988",
        "179:28015",
        "179:28043",
      ].includes(screen)
    )
      return (
        <DocumentSetup
          screen={screen}
          state={state}
          fields={fields}
          setField={changeField}
          go={go}
        />
      );
    if (screen === "179:28746")
      return (
        <ImageEditor
          source={
            readDocumentImages(fields).find(
              (i) => i.id === fields.selectedDocumentImage,
            )?.src ||
            fields.image ||
            selected?.fields.image ||
            ""
          }
          save={(v) => {
            mutate((s) => {
              const doc = s.entries.find(
                  (e) =>
                    e.id === s.selected.document &&
                    e.brandId === s.activeBrandId,
                ),
                key = `${s.activeBrandId}:document:${doc?.id || "new"}`,
                data: Fields = { ...doc?.fields, ...s.drafts[key] };
              const images = readDocumentImages(data),
                target =
                  images.find((i) => i.id === data.selectedDocumentImage) ||
                  images[0];
              data.documentImages = JSON.stringify(
                target
                  ? images.map((i) =>
                      i.id === target.id ? { ...i, src: v } : i,
                    )
                  : [{ id: "document-image", src: v, name: "문서 이미지" }],
              );
              data.image = v;
              const saved = saveEntry(
                s,
                "document",
                data,
                doc?.name || data.문서명 || `${brand?.name} 문서`,
                doc?.id,
              );
              return {
                ...saved,
                drafts: {
                  ...saved.drafts,
                  [`${s.activeBrandId}:document:${saved.selected.document}`]:
                    data,
                },
              };
            });
          }}
          close={() =>
            go(documentOrigin === "179:28746" ? "179:28124" : documentOrigin)
          }
          notify={notify}
        />
      );
    if (screen === "179:27862") {
      const refType = fields.유형 || "파일";
      const refProject =
        fields.projectId ?? (state.selected.project || "");
      const projects = brandEntries(state, "project");
      return (
        <div className="page form-page reference-form">
          <PageHeader
            title="참고 자료 추가"
            description="작업에 쓰는 파일·기록·거래처를 프로젝트에 모아 두면 AI 대화와 문서 작성에서 다시 쓸 수 있어요."
          />
          <fieldset className="sns-purpose">
            <legend>어떤 자료인가요?</legend>
            <div className="row">
              {[
                ["파일", "견적서·사진·메모 파일"],
                ["기록", "회의 메모·아이디어·조사 내용"],
                ["거래처", "공방·업체·판매처 연락처"],
              ].map(([t, hint]) => (
                <Button
                  key={t}
                  aria-pressed={refType === t}
                  title={hint}
                  onClick={() => changeField("유형", t)}
                >
                  {t}
                </Button>
              ))}
            </div>
          </fieldset>
          <label className="field">
            <span>연결할 프로젝트</span>
            <select
              value={refProject}
              onChange={(e) => changeField("projectId", e.target.value)}
            >
              <option value="">브랜드 공통</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
          <Field
            label={refType === "거래처" ? "거래처 이름" : "자료 이름"}
            required
            value={fields.자료이름 || ""}
            onChange={(v) => changeField("자료이름", v)}
            placeholder={
              refType === "거래처"
                ? "예: 성수 포장재 상사"
                : refType === "기록"
                  ? "예: 12월 펀딩 준비 회의 메모"
                  : "예: 칠보 재료 견적서"
            }
          />
          {refType !== "거래처" && (
            <Field
              label="링크"
              value={fields.URL || ""}
              onChange={(v) => changeField("URL", v)}
              placeholder="https://"
            />
          )}
          <Field
            label={refType === "거래처" ? "연락처·메모" : "내용"}
            value={fields.내용 || ""}
            onChange={(v) => changeField("내용", v)}
            multiline
            placeholder={
              refType === "거래처"
                ? "담당자, 연락처, 거래 조건 등을 적어 주세요."
                : "AI가 참고할 내용을 적어 주세요. 텍스트 파일을 고르면 내용이 채워져요."
            }
          />
          {refType === "파일" && (
            <div className="row">
              <label className="btn">
                참고 파일 고르기
                <input
                  className="sr-only"
                  type="file"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      changeField("파일명", file.name);
                      if (!fields.자료이름)
                        changeField("자료이름", file.name.replace(/\.[^.]+$/, ""));
                      if (file.type.startsWith("text/") || /\.(md|csv|txt)$/i.test(file.name))
                        changeField("내용", await file.text());
                      notify("참고 파일 정보를 추가했어요.");
                    }
                  }}
                />
              </label>
              <span className="muted">
                {fields.파일명 || "아직 고른 파일이 없어요."}
              </span>
            </div>
          )}
          <PageActions>
            <Button onClick={() => go("179:27478")}>취소</Button>
            <Button
              primary
              onClick={() => {
                if (!fields.자료이름) {
                  notify(
                    refType === "거래처"
                      ? "거래처 이름을 입력해 주세요."
                      : "자료 이름을 입력해 주세요.",
                  );
                  return;
                }
                mutate((s) =>
                  saveEntry(
                    s,
                    "reference",
                    { ...fields, 유형: refType, projectId: refProject },
                    fields.자료이름,
                  ),
                );
                go("179:27478");
                notify(
                  refType === "거래처"
                    ? "거래처를 저장했어요. 정산에서 거래처로 고를 수 있어요."
                    : "참고 자료를 저장했어요. AI 대화에서 바로 참고할 수 있어요.",
                );
              }}
            >
              자료 저장
            </Button>
          </PageActions>
        </div>
      );
    }
    if (["179:22547", "179:22592", "179:22634"].includes(screen))
      return (
        <SnsWorkflow
          state={state}
          mutate={mutate}
          screen={screen}
          go={go}
          notify={notify}
          task={(name, date, projectId) => taskModal(name, date, projectId)}
          openChat={(id) => {
            mutate((s) => ({ ...s, selected: { ...s.selected, chat: id } }));
            go("179:22099");
          }}
        />
      );
    if (kind === "schedule" && !/SAI-/.test(current?.name || ""))
      return (
        <Calendar
          state={state}
          screen={screen}
          go={go}
          open={openEntry}
          task={taskModal}
          mutate={mutate}
          notify={notify}
        />
      );
    if (kind === "accounting" && !/AAI-/.test(current?.name || ""))
      return (
        <Accounting
          state={state}
          open={openEntry}
          add={() => {
            setModalFields({
              유형: "수입",
              날짜: workspaceDate(),
              금액: "",
              입금액: "0",
              name: "",
            });
            setModal("transaction");
          }}
        />
      );
    if (
      [
        "179:22044",
        "179:21965",
        "179:22069",
        "179:22099",
        "179:22326",
        "179:22994",
      ].includes(screen)
    )
      return (
        <Chat
          state={state}
          mutate={mutate}
          open={openEntry}
          notify={notify}
          task={taskModal}
          references={() => setModal("references")}
          sns={(convId, projectId, note) =>
            startSns(
              state.activeBrandId,
              projectId || "",
              convId || "",
              note || "",
            )
          }
          funding={() => brand && launchHomeTask("funding", brand.id)}
          schedule={(date) => {
            if (date)
              mutate((s) => ({
                ...s,
                drafts: {
                  ...s.drafts,
                  [`${s.activeBrandId}:calendar`]: {
                    ...s.drafts[`${s.activeBrandId}:calendar`],
                    day: date,
                    month: date.slice(0, 7),
                    view: "월",
                    project:
                      s.entries.find((e) => e.id === s.selected.chat)
                        ?.projectId ||
                      s.selected.project ||
                      brandEntries(s, "project")[0]?.id ||
                      "",
                  },
                },
              }));
            go(routes.schedule);
          }}
        />
      );
    if (BRAND_OPTIONAL_STEPS.includes(screen))
      return (
        <DesignView
          screen={screen}
          fields={fields}
          setField={changeField}
          action={action}
          preview={false}
          documentMeta={documentMeta}
          replacements={replacements}
          notify={notify}
          intro={
            !editingExistingBrand && screen === BRAND_OPTIONAL_STEPS[0] ? (
              <BrandRegistrationFields
                fields={fields}
                setField={changeField}
                action={action}
                notify={notify}
              />
            ) : undefined
          }
        />
      );
    if (
      screen === routes.notifications ||
      /NOTIFICATIONS/.test(current?.name || "")
    )
      return (
        <Notifications
          state={state}
          mutate={mutate}
          open={openEntry}
          home={() => go(HOME)}
        />
      );
    return (
      <DesignView
        screen={screen}
        fields={fields}
        setField={changeField}
        action={action}
        preview={false}
        documentMeta={documentMeta}
        replacements={replacements}
        notify={notify}
      />
    );
  }
  if (!DEMO && !preview && session !== "ready" && !(session === "anon" && isAccount))
    return (
      <SessionGate
        session={session}
        catalogReady={catalog.length > 0}
        toLogin={() => go(LOGIN_SCREEN)}
      />
    );
  return (
    <>
      {!isAccount && !preview && (
        <MobileNavigation
          brands={state.brands}
          active={brand}
          menu={activeMenu}
          icons={icons}
          navigate={(key) => nav(key as keyof typeof routes)}
          choose={chooseBrand}
          add={startBrand}
          platform={platformHome}
          openPlatform={() => go(HOME)}
          openAi={() =>
            state.brands.length ? setHomeTask("chat") : startBrand()
          }
        />
      )}
      <div
        className={`app ${!isAccount && !preview ? "has-mobile-nav" : ""} ${platformHome ? "platform-shell" : ""}`}
      >
        {!isAccount && !preview && (
          <>
            <aside className="rail">
              <span className="logo">AX</span>
              <button
                className="icon-btn"
                aria-label="AX 홈"
                onClick={() => go(HOME)}
              >
                <Icon name="home" />
              </button>
              {platformHome && (
                <button
                  className="icon-btn rail-brand-toggle"
                  aria-label="브랜드 목록 펼치기"
                  aria-expanded={railBrandsOpen}
                  onClick={() => setRailBrandsOpen(!railBrandsOpen)}
                >
                  <span className="rail-brands-icon">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                </button>
              )}
              <div
                className="brand-list"
                hidden={platformHome && !railBrandsOpen}
              >
                {state.brands.map((b) => (
                  <button
                    key={b.id}
                    title={b.name}
                    aria-label={`${b.name} 브랜드 선택`}
                    className={`icon-btn brand-letter ${b.id === state.activeBrandId && !platformHome ? "active" : ""}`}
                    onClick={() => chooseBrand(b.id)}
                  >
                    {b.image ? (
                      <img
                        src={b.image}
                        alt={b.name}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                          e.currentTarget.parentElement!.append(
                            Array.from(b.name)[0],
                          );
                        }}
                      />
                    ) : (
                      Array.from(b.name)[0]
                    )}
                  </button>
                ))}
                <button
                  className="icon-btn"
                  aria-label="브랜드 추가"
                  onClick={startBrand}
                >
                  <Icon name="add" />
                </button>
              </div>
              <button
                className="icon-btn profile"
                aria-label="프로필"
                onMouseEnter={() => {
                  if (!modal && !settingsOpen) setModal("profile");
                }}
                onClick={() => setModal("profile")}
              >
                <img src={state.account.avatar || defaultAvatar} alt="" />
              </button>
            </aside>
            <aside className="navigation">
              <button
                className="brand-context"
                onClick={() => go(routes.brands)}
              >
                <small>브랜드</small>
                <strong>{brand?.name || "브랜드 등록 전"}</strong>
                <span>
                  {brand?.author ||
                    (brand
                      ? "브랜드 선택·관리"
                      : "등록 후 각 기능을 이용해요.")}
                </span>
              </button>
              <nav className="nav-list main">
                {menus.map(([key, label]) => (
                  <button
                    key={key}
                    className={`nav-item ${activeMenu === key ? "active" : ""}`}
                    disabled={!brand && key !== "home"}
                    onClick={() => nav(key)}
                  >
                    <Icon name={key} />
                    {key === "home" ? "브랜드 홈" : label}
                  </button>
                ))}
              </nav>
            </aside>
          </>
        )}
        <main className="workspace">
          {error && (
            <div
              role="alert"
              className="card error"
              style={{ position: "sticky", top: 0, zIndex: 20 }}
            >
              {error}
              <button style={{ float: "right" }} onClick={() => setError("")}>
                닫기
              </button>
            </div>
          )}
          <div
            className="service-view"
            inert={settingsOpen || undefined}
            aria-hidden={settingsOpen || undefined}
          >
            {renderMain(settingsOpen ? settingsOrigin : screen)}
          </div>
        </main>
      </div>
      {preview && (
        <div className="preview-ribbon">
          예시 상태 · 실제 데이터와 분리됨{" "}
          <button
            onClick={() => {
              setPreview(false);
              go(HOME);
            }}
          >
            실제 작업으로
          </button>
        </div>
      )}
      {homeTask && (
        <Modal
          title="작업할 브랜드를 선택해 주세요."
          onClose={() => setHomeTask(null)}
        >
          <p className="muted">선택한 브랜드의 작업 공간에 저장됩니다.</p>
          <div className="home-brand-picker">
            {state.brands.map((b) => (
              <button
                key={b.id}
                onClick={() => {
                  launchHomeTask(homeTask, b.id);
                }}
              >
                <span>{Array.from(b.name)[0]}</span>
                <div>
                  <strong>{b.name}</strong>
                  <small>{valueOf(b.fields, "작업 분야") || b.author}</small>
                </div>
                <b>→</b>
              </button>
            ))}
          </div>
        </Modal>
      )}
      {settingsOpen && (
        <SettingsOverlay
          screen={screen}
          state={state}
          mutate={mutate}
          go={go}
          close={() => go(settingsOrigin)}
          notify={notify}
          editBrand={(basic) =>
            action("", basic ? "수정" : "브랜드 정보 정리", "")
          }
        />
      )}
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
      {modal === "profile" && (
        <Modal
          title="프로필"
          onClose={() => setModal("")}
          className="profile-menu-dialog"
          hideHeader
        >
          <button
            className="profile-menu-identity"
            onClick={() => go(routes.settings)}
          >
            <img src={state.account.avatar || defaultAvatar} alt="" />
            <span>
              <strong>{state.account.name || "작가"}</strong>
              <small>{state.account.email || "이메일 미등록"}</small>
            </span>
          </button>
          <div className="profile-menu-links">
            <Button onClick={() => go(routes.settings)}>설정</Button>
            <Button
              aria-label="알림함"
              onClick={() => go(routes.notifications)}
            >
              알림함
              {workspaceNotices(state, dailyDate).filter((n) => !n.read)
                .length > 0 && (
                <span className="notification-count">
                  {
                    workspaceNotices(state, dailyDate).filter((n) => !n.read)
                      .length
                  }
                </span>
              )}
            </Button>
          </div>
          <Button onClick={() => (DEMO ? go(LOGIN_SCREEN) : signOut())}>
            로그아웃
          </Button>
        </Modal>
      )}
      {modal && modal !== "profile" && (
        <Modal title={modalTitle(modal)} onClose={() => setModal("")}>
          {modal === "option" && (
            <>
              <Field
                label={modalFields.option}
                value={modalFields.value || ""}
                onChange={(v) => setModalFields({ ...modalFields, value: v })}
              />
              <Button
                primary
                onClick={() => {
                  if (!modalFields.value.trim()) return;
                  changeField(
                    modalFields.option,
                    [fields[modalFields.option], modalFields.value]
                      .filter(Boolean)
                      .join(", "),
                  );
                  setModal("");
                }}
              >
                추가
              </Button>
            </>
          )}
          {modal === "task" && (
            <>
              <Field
                label="할 일"
                value={modalFields.name || ""}
                onChange={(v) => setModalFields({ ...modalFields, name: v })}
                required
              />
              <div className="task-meta-fields">
                <Field
                  label="날짜"
                  type="date"
                  value={modalFields.날짜 || ""}
                  onChange={(v) => setModalFields({ ...modalFields, 날짜: v })}
                />
                <label className="field">
                  <span>진행 상태</span>
                  <select
                    aria-label="진행 상태"
                    value={modalFields.status || "예정"}
                    onChange={(e) =>
                      setModalFields({ ...modalFields, status: e.target.value })
                    }
                  >
                    <option value="예정">진행 전</option>
                    <option value="진행 중">진행 중</option>
                    <option value="완료">완료</option>
                  </select>
                </label>
                {!modalFields.id && (
                  <label>
                    <span>반복</span>
                    <select
                      aria-label="반복"
                      value={modalFields.반복 || "none"}
                      onChange={(e) =>
                        setModalFields({ ...modalFields, 반복: e.target.value })
                      }
                    >
                      <option value="none">반복 안 함</option>
                      <option value="weekly">매주 (4번)</option>
                      <option value="monthly">매월 (3번)</option>
                    </select>
                  </label>
                )}
              </div>
              <TaskColorPicker
                value={modalFields.color}
                onChange={(color) => setModalFields({ ...modalFields, color })}
              />

              <Field
                label="내용"
                value={modalFields.내용 || ""}
                onChange={(v) => setModalFields({ ...modalFields, 내용: v })}
                multiline
              />
              <label className="field">
                <span>프로젝트</span>
                <select
                  aria-label="프로젝트"
                  value={modalFields.projectId || ""}
                  onChange={(e) =>
                    setModalFields({
                      ...modalFields,
                      projectId: e.target.value,
                    })
                  }
                >
                  <option value="">브랜드 공통</option>
                  {brandEntries(state, "project").map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.name}
                    </option>
                  ))}
                </select>
              </label>
              <div className="row">
                {modalFields.id && (
                  <Button
                    onClick={() => {
                      mutate((s) =>
                        updateEntry(s, modalFields.id, { deleted: true }),
                      );
                      setModal("");
                      notify("할 일을 휴지통으로 옮겼어요.");
                    }}
                  >
                    삭제
                  </Button>
                )}
                <Button
                  primary
                  onClick={() => {
                    if (!modalFields.name?.trim()) {
                      notify("할 일을 입력해 주세요.");
                      return;
                    }
                    const repeat = !modalFields.id ? modalFields.반복 : "";
                    const dates =
                      (repeat === "weekly" || repeat === "monthly") && modalFields.날짜
                        ? repeatDates(modalFields.날짜, repeat)
                        : [modalFields.날짜 || ""];
                    const series = dates.length > 1 ? crypto.randomUUID() : "";
                    mutate((s) =>
                      dates.reduce(
                        (next, date, i) =>
                          saveEntry(
                            next,
                            "schedule",
                            {
                              ...modalFields,
                              날짜: date,
                              반복: series ? repeat : "none",
                              ...(series ? { 반복묶음: series } : {}),
                            },
                            modalFields.name,
                            i === 0 ? modalFields.id : undefined,
                          ),
                        s,
                      ),
                    );
                    setModal("");
                    notify(
                      dates.length > 1
                        ? `반복 할 일 ${dates.length}개를 저장했어요.`
                        : "할 일을 저장했어요.",
                    );
                  }}
                >
                  할 일 저장
                </Button>
              </div>
            </>
          )}
          {modal === "quantity" &&
            (() => {
              const sale = modalFields.mode === "sold";
              const unit = Number(
                valueOf(
                  selected?.fields || {},
                  "기본 판매가",
                  "기본판매가",
                  "판매가격",
                  "판매가",
                ) || 0,
              );
              const qty = Number(modalFields.amount || 0);
              const money =
                modalFields.money ?? (unit && qty > 0 ? String(unit * qty) : "");
              const ledger = sale && modalFields.ledger !== "off";
              return (
                <>
                  <Field
                    label={sale ? "판매 수량" : "수량"}
                    type="number"
                    value={modalFields.amount || ""}
                    onChange={(v) =>
                      setModalFields({ ...modalFields, amount: v })
                    }
                  />
                  <p>현재 재고 {selected ? stock(selected) : 0}개</p>
                  {sale && (
                    <>
                      <label className="row">
                        <input
                          type="checkbox"
                          checked={ledger}
                          onChange={(e) =>
                            setModalFields({
                              ...modalFields,
                              ledger: e.target.checked ? "on" : "off",
                            })
                          }
                        />
                        정산에 판매 수입으로 함께 기록
                      </label>
                      {ledger && (
                        <>
                          <Field
                            label="판매 금액(원)"
                            type="number"
                            value={money}
                            onChange={(v) =>
                              setModalFields({ ...modalFields, money: v })
                            }
                            description={
                              unit
                                ? `기본 판매가 ${unit.toLocaleString()}원 × 수량으로 채웠어요. 할인했다면 고쳐 주세요.`
                                : "받을 금액을 적어 주세요."
                            }
                          />
                          <label className="row">
                            <input
                              type="checkbox"
                              checked={modalFields.unpaid !== "true"}
                              onChange={(e) =>
                                setModalFields({
                                  ...modalFields,
                                  unpaid: e.target.checked ? "" : "true",
                                })
                              }
                            />
                            이미 입금받았어요
                          </label>
                        </>
                      )}
                    </>
                  )}
                  <Button
                    primary
                    onClick={() => {
                      try {
                        if (!modalFields.amount)
                          throw Error("수량을 입력해 주세요.");
                        if (ledger && !(Number(money) > 0))
                          throw Error("판매 금액을 입력해 주세요.");
                        const before = selected ? stock(selected) : 0;
                        let next = recordQuantity(
                          state,
                          selected?.id || "",
                          modalFields.mode as "sold",
                          Number(modalFields.amount),
                        );
                        if (ledger && selected)
                          next = {
                            ...saveEntry(
                              next,
                              "accounting",
                              {
                                유형: "수입",
                                금액: String(Number(money)),
                                입금액:
                                  modalFields.unpaid === "true"
                                    ? "0"
                                    : String(Number(money)),
                                날짜: workspaceDate(),
                                내용: `${selected.name} ${qty}개 판매`,
                                제품: selected.id,
                                projectId: selected.projectId || "",
                              },
                              `${selected.name} 판매 ${qty}개`,
                            ),
                            selected: next.selected,
                          };
                        mutate(() => next);
                        if (sale) {
                          setModalFields({
                            name: selected?.name || "",
                            qty: String(qty),
                            before: String(before),
                            after: String(before - qty),
                            money: ledger ? String(Number(money)) : "",
                            unpaid: modalFields.unpaid || "",
                          });
                          setModal("sale-done");
                        } else {
                          setModal("");
                          notify("수량 기록을 저장했어요.");
                        }
                      } catch (e) {
                        notify((e as Error).message);
                      }
                    }}
                  >
                    기록 저장
                  </Button>
                </>
              );
            })()}
          {modal === "sale-done" && (
            <div className="stack">
              <p>
                <strong>{modalFields.name}</strong> {modalFields.qty}개 판매를
                기록했어요.
              </p>
              <ul>
                <li>
                  재고 {modalFields.before}개 → {modalFields.after}개
                </li>
                {modalFields.money ? (
                  <li>
                    정산에 수입 {Number(modalFields.money).toLocaleString()}원 ·{" "}
                    {modalFields.unpaid === "true" ? "미입금" : "입금 완료"}
                  </li>
                ) : (
                  <li>정산에는 기록하지 않았어요.</li>
                )}
              </ul>
              <div className="row">
                <Button onClick={() => setModal("")}>닫기</Button>
                {modalFields.money && (
                  <Button
                    primary
                    onClick={() => {
                      setModal("");
                      go(routes.accounting);
                    }}
                  >
                    정산에서 확인
                  </Button>
                )}
              </div>
            </div>
          )}
          {modal === "delete" && (
            <>
              <p>이 항목을 휴지통으로 옮길까요? 휴지통에서 복원할 수 있어요.</p>
              <div className="row">
                <Button onClick={() => setModal("")}>취소</Button>
                <Button
                  primary
                  onClick={() => {
                    if (selected)
                      mutate((s) =>
                        updateEntry(s, selected.id, { deleted: true }),
                      );
                    go(lists[kind as Kind] || HOME);
                    notify("휴지통으로 옮겼어요.");
                  }}
                >
                  휴지통으로 이동
                </Button>
              </div>
            </>
          )}
          {modal === "product-picker" && (
            <>
              <p>이 프로젝트에서 사용할 제품을 선택하세요.</p>
              {brandEntries(state, "product").map((e) => (
                <label className="row" key={e.id}>
                  <input
                    type="checkbox"
                    checked={(fields.productIds || "")
                      .split(",")
                      .includes(e.id)}
                    onChange={(ev) => {
                      const a = (fields.productIds || "")
                        .split(",")
                        .filter(Boolean);
                      changeField(
                        "productIds",
                        ev.target.checked
                          ? [...a, e.id].join(",")
                          : a.filter((x) => x !== e.id).join(","),
                      );
                    }}
                  />
                  {e.name}
                </label>
              ))}
              <Button
                primary
                onClick={() => {
                  setModal("");
                  notify("선택한 제품을 연결했어요.");
                }}
              >
                선택 적용
              </Button>
            </>
          )}
          {modal === "reference-detail" && (
            <div className="stack">
              <h3>{modalFields.name}</h3>
              <dl className="reference-detail-list">
                {(
                  [
                    ["유형", modalFields.유형 || "기록"],
                    [
                      "프로젝트",
                      state.entries.find(
                        (p) =>
                          p.id ===
                          state.entries.find((e) => e.id === modalFields.id)
                            ?.projectId,
                      )?.name || "브랜드 공통",
                    ],
                    ["링크", modalFields.URL],
                    ["파일", modalFields.파일명],
                    [
                      modalFields.유형 === "거래처" ? "연락처·메모" : "내용",
                      modalFields.내용,
                    ],
                  ] as [string, string | undefined][]
                )
                  .filter(([, v]) => v && !v.startsWith("data:"))
                  .map(([k, v]) => (
                    <div key={k}>
                      <dt>
                        <strong>{k}</strong>
                      </dt>
                      <dd style={{ whiteSpace: "pre-wrap" }}>{v}</dd>
                    </div>
                  ))}
              </dl>
              {modalFields.image && (
                <img
                  src={modalFields.image}
                  alt={modalFields.name}
                  style={{ maxWidth: "100%" }}
                />
              )}
              {modalFields.file?.startsWith("data:") && (
                <a
                  className="btn"
                  href={modalFields.file}
                  download={modalFields.name}
                >
                  원본 파일 내려받기
                </a>
              )}
              <div className="row">
                <Button onClick={() => setModal("")}>닫기</Button>
                <Button
                  primary
                  onClick={() => {
                    const id = modalFields.id,
                      name = modalFields.name;
                    mutate((s): Store => {
                      const key = `${s.activeBrandId}:references`;
                      const raw = s.drafts[key]?.ids;
                      const ids: string[] | null = raw ? JSON.parse(raw) : null;
                      return {
                        ...s,
                        selected: { ...s.selected, chat: undefined },
                        drafts: {
                          ...s.drafts,
                          ...(ids && !ids.includes(id)
                            ? {
                                [key]: {
                                  ids: JSON.stringify([...ids, id]),
                                } as Fields,
                              }
                            : {}),
                          [`${s.activeBrandId}:chat-input`]: {
                            text: `'${name}' 자료를 바탕으로 `,
                          },
                        },
                      };
                    });
                    setModal("");
                    go(routes.chat);
                  }}
                >
                  이 자료로 AI에게 묻기
                </Button>
              </div>
            </div>
          )}
          {modal === "references" && (
            <>
              <p>AI가 답할 때 참고할 자료를 골라요. 현재 브랜드의 자료만 보여요.</p>
              {state.entries
                .filter(
                  (e) =>
                    e.brandId === state.activeBrandId &&
                    ["product", "document", "reference"].includes(e.kind) &&
                    !e.deleted,
                )
                .map((e) => (
                  <label className="row" key={e.id}>
                    <input
                      type="checkbox"
                      checked={
                        state.drafts[`${state.activeBrandId}:references`]
                          ?.ids === undefined ||
                        JSON.parse(
                          state.drafts[`${state.activeBrandId}:references`]
                            ?.ids || "[]",
                        ).includes(e.id)
                      }
                      onChange={(ev) =>
                        mutate((s) => {
                          const key = `${s.activeBrandId}:references`;
                          const all = s.entries
                            .filter(
                              (x) =>
                                x.brandId === s.activeBrandId &&
                                ["product", "document", "reference"].includes(
                                  x.kind,
                                ) &&
                                !x.deleted,
                            )
                            .map((x) => x.id);
                          const ids: string[] = JSON.parse(
                            s.drafts[key]?.ids || JSON.stringify(all),
                          );
                          return {
                            ...s,
                            drafts: {
                              ...s.drafts,
                              [key]: {
                                ids: JSON.stringify(
                                  ev.target.checked
                                    ? [...ids, e.id]
                                    : ids.filter((id) => id !== e.id),
                                ),
                              },
                            },
                          };
                        })
                      }
                    />
                    {e.name}
                    <small className="muted">
                      {" "}
                      · {e.kind === "product" ? "제품" : e.kind === "document" ? "문서" : valueOf(e.fields, "유형") || "참고 자료"}
                    </small>
                  </label>
                ))}
              <Button
                primary
                onClick={() => {
                  setModal("");
                  notify("참고 범위를 저장했어요.");
                }}
              >
                적용
              </Button>
            </>
          )}
          {(modal === "transaction" ||
            modal === "transaction-detail" ||
            modal === "deposit") && (
            <TransactionForm
              mode={modal}
              fields={modalFields}
              setFields={setModalFields}
              state={state}
              mutate={mutate}
              notify={notify}
              close={() => setModal("")}
              deposit={() => setModal("deposit")}
            />
          )}
          {modal === "brand-category" && (
            <>
              <Field
                label={modalFields.name}
                value={modalFields.value || ""}
                onChange={(v) => setModalFields({ ...modalFields, value: v })}
                multiline
              />
              <Button
                primary
                onClick={() => {
                  if (modalFields.name === CUSTOM_BRAND_CATEGORY) {
                    const value = (modalFields.value || "").trim();
                    mutate((s) => {
                      const draft = s.drafts[scope] || {};
                      const presets = (draft["작업 분야"] || "")
                        .split(", ")
                        .filter((v) => BRAND_CATEGORY_OPTIONS.includes(v));
                      return {
                        ...s,
                        drafts: {
                          ...s.drafts,
                          [scope]: {
                            ...draft,
                            [CUSTOM_BRAND_CATEGORY]: value,
                            "작업 분야": [
                              ...presets,
                              ...(value ? [value] : []),
                            ].join(", "),
                          },
                        },
                      };
                    });
                  } else changeField(modalFields.name, modalFields.value);
                  setModal("");
                  notify("저장했어요.");
                }}
              >
                저장
              </Button>
            </>
          )}
        </Modal>
      )}
    </>
  );
}
function escapeHtml(s: string) {
  return s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );
}
function modalTitle(m: string) {
  return (
    (
      {
        profile: "내 계정",
        option: "옵션 추가",
        task: "할 일",
        quantity: "수량 기록",
        "sale-done": "판매 기록 완료",
        delete: "삭제 확인",
        "product-picker": "연결 제품 선택",
        references: "참고 자료",
        "reference-detail": "참고 자료 정보",
        transaction: "수입·지출 추가",
        "transaction-detail": "거래 상세",
        deposit: "입금 추가",
        "brand-category": "직접 입력한 작업 분야",
      } as Record<string, string>
    )[m] || m
  );
}
function EntryList({
  kind,
  state,
  search,
  setSearch,
  filter,
  setFilter,
  create,
  open,
  mutate,
  notify,
  go,
}: {
  kind: Kind;
  state: Store;
  search: string;
  setSearch: (s: string) => void;
  filter: string;
  setFilter: (s: string) => void;
  create: (k: Kind) => void;
  open: (e: Entry) => void;
  mutate: (f: (s: Store) => Store) => void;
  notify: (s: string) => void;
  go: (s: string) => void;
}) {
  const matches = (e: Entry, t: string) =>
    ["전체", "휴지통"].includes(t) ||
    (kind === "reference" ? (e.fields.유형 || "기록") === t : e.status === t);
  const all = brandEntries(state, kind, filter === "휴지통"),
    items = [...all]
      .sort((a, b) =>
        (b.updated || b.created).localeCompare(a.updated || a.created),
      )
      .filter((e) =>
        `${e.name} ${Object.values(e.fields).join(" ")}`.includes(search),
      )
      .filter((e) => matches(e, filter));
  return (
    <div className="page collection-page">
      <header className="collection-heading">
        <div>
          <span className="workspace-eyebrow">
            {state.brands.find((b) => b.id === state.activeBrandId)?.name}
          </span>
          <h1>
            {names[kind]} {kind === "document" ? "관리" : "목록"}
          </h1>
          <p>
            {kind === "product"
              ? "제품 정보와 판매·재고를 관리하세요."
              : `브랜드의 ${names[kind]}를 한곳에서 관리하세요.`}
          </p>
        </div>
        <Button primary onClick={() => create(kind)}>
          <span aria-hidden="true">＋</span>
          {names[kind]}{" "}
          {kind === "document" ? "작성" : kind === "project" ? "생성" : "등록"}
        </Button>
      </header>
      {kind === "document" || kind === "reference" ? (
        <div className="tabs">
          <button
            className={kind === "document" ? "active" : ""}
            onClick={() => go(routes.docs)}
          >
            문서
          </button>
          <button
            className={kind === "reference" ? "active" : ""}
            onClick={() => go("179:27478")}
          >
            참고 자료
          </button>
        </div>
      ) : null}
      <div className="collection-tools">
        <label className="collection-search">
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <input
            type="search"
            aria-label={`${names[kind]} 검색`}
            placeholder={`${names[kind]} 검색`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <div className="tabs">
          {(kind === "reference"
            ? ["전체", "파일", "기록", "거래처", "휴지통"]
            : [
                "전체",
                "작성 중",
                kind === "document" ? "작성 완료" : "등록 완료",
                "휴지통",
              ]
          ).map((t) => (
            <button
              className={filter === t ? "active" : ""}
              onClick={() => setFilter(t)}
              key={t}
            >
              {t}{" "}
              {
                brandEntries(state, kind, t === "휴지통").filter((e) =>
                  matches(e, t),
                ).length
              }
            </button>
          ))}
        </div>
      </div>
      {!items.length ? (
        <Empty
          title={
            search
              ? "일치하는 결과가 없어요."
              : filter === "휴지통"
                ? "휴지통이 비어 있어요."
                : `아직 등록한 ${names[kind]}${kind === "product" ? "이" : "가"} 없어요.`
          }
          description={
            search
              ? "다른 검색어로 찾아보세요."
              : `첫 ${names[kind]}부터 차근차근 정리해 보세요.`
          }
          action={search ? "검색 지우기" : `${names[kind]} 등록`}
          onAction={() => (search ? setSearch("") : create(kind))}
        />
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>{names[kind]}</th>
              {kind === "product" ? (
                <>
                  <th>오늘 판매량</th>
                  <th>누적 판매량</th>
                  <th>현재 재고</th>
                </>
              ) : (
                <th>최근 수정</th>
              )}
              <th>상태</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((e) => (
              <tr key={e.id}>
                <td>
                  <strong>{e.name}</strong>
                  <p className="muted">
                    {kind === "product"
                      ? `기본 판매가 ${Number(valueOf(e.fields, "기본 판매가", "판매가격", "판매가") || 0).toLocaleString()}원`
                      : kind === "reference"
                        ? `${e.fields.유형 || "기록"} · ${state.entries.find((p) => p.id === e.projectId)?.name || "브랜드 공통"}`
                        : e.fields.양식 || e.fields.목적 || ""}
                  </p>
                </td>
                {kind === "product" ? (
                  <>
                    <td>{salesOnDate(e)}개</td>
                    <td>{e.fields.sold || 0}개</td>
                    <td>{stock(e)}개</td>
                  </>
                ) : (
                  <td>{workspaceDate(e.updated || e.created)}</td>
                )}
                <td>
                  <span className="badge">{e.status}</span>
                </td>
                <td>
                  <Button
                    onClick={() => {
                      if (e.deleted) {
                        mutate((s) => updateEntry(s, e.id, { deleted: false }));
                        notify("복원했어요.");
                      } else open(e);
                    }}
                  >
                    {e.deleted ? "복원" : `${names[kind]} 정보`}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {kind === "product" && (
        <p>판매를 기록하면 판매량과 재고가 함께 갱신돼요.</p>
      )}
    </div>
  );
}
function ProductDetail({
  entry: e,
  edit,
  quantity,
  remove,
}: {
  entry: Entry;
  edit: () => void;
  quantity: (m: string) => void;
  remove: () => void;
}) {
  const history = JSON.parse(e.fields.history || "[]") as {
    mode: string;
    amount: number;
    date: string;
  }[];
  const get = (...labels: string[]) => valueOf(e.fields, ...labels);
  const money = (v: string) =>
    v !== "" && Number.isFinite(Number(v.replaceAll(",", "")))
      ? `${Number(v.replaceAll(",", "")).toLocaleString("ko-KR")}원`
      : v || "미등록";
  const intent = get("제작 의도"),
    description = get("제품 설명");
  const groups: { title: string; rows: [string, string][] }[] = [
    {
      title: "기본 정보",
      rows: [
        ["소재", get("소재")],
        ["컬러", get("컬러")],
        ["크기·규격", get("크기", "크기·규격")],
        ["옵션", get("옵션")],
      ],
    },
    {
      title: "가격·제작 조건",
      rows: [
        ["기본 판매가", money(get("기본 판매가"))],
        ["제작 원가", money(get("제작 원가"))],
        ["제작 기간", get("제작 기간")],
        [
          "최소 주문 수량",
          get("최소 주문 수량") ? `${get("최소 주문 수량")}개` : "",
        ],
      ],
    },
  ];
  const known = [
    "제품명",
    "소재",
    "컬러",
    "크기",
    "크기·규격",
    "옵션",
    "기본판매가",
    "제작원가",
    "제작기간",
    "최소주문수량",
    "제작의도",
    "제품설명",
    "사용방법",
    "제작과정",
    "image",
    "history",
    "initialStock",
    "sold",
    "produced",
    "adjustment",
    "status",
  ];
  const extra = Object.entries(e.fields).filter(
    ([k, v]) =>
      v &&
      !known.includes(k.replaceAll(" ", "")) &&
      !["projectId", "productIds", "문서명"].includes(k),
  );
  return (
    <div className="page product-detail">
      <PageHeader
        title={e.name}
        description="등록한 제품의 정보와 수량을 확인하세요."
        actions={
          <>
            <Button onClick={remove}>휴지통으로 이동</Button>
            <Button primary onClick={edit}>
              제품 정보 수정
            </Button>
          </>
        }
      />
      <section className="product-inventory" aria-label="제품 수량">
        <div className="quantity-grid">
          {[
            [
              "제작 수량",
              Number(e.fields.initialStock || 0) +
                Number(e.fields.produced || 0),
            ],
            ["누적 판매량", e.fields.sold || 0],
            ["현재 재고", stock(e)],
          ].map(([l, v]) => (
            <div key={l}>
              <span>{l}</span>
              <strong>{v}개</strong>
            </div>
          ))}
        </div>
        <div className="row product-stock-actions">
          <Button primary onClick={() => quantity("produced")}>
            제작 수량 기록
          </Button>
          <Button onClick={() => quantity("sold")}>판매 기록</Button>
          <Button onClick={() => quantity("adjustment")}>재고 조정</Button>
        </div>
      </section>
      <div
        className={`product-info-layout ${e.fields.image ? "has-image" : ""}`}
      >
        {e.fields.image && (
          <figure className="product-photo">
            <img src={e.fields.image} alt={e.name} />
            <figcaption>제품 사진</figcaption>
          </figure>
        )}
        <div className="product-info-sections">
          <div className="product-facts-grid">
            {groups.map((g) => (
              <section className="product-info-section" key={g.title}>
                <h2>{g.title}</h2>
                <dl>
                  {g.rows
                    .filter(([, v]) => v)
                    .map(([label, v]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                </dl>
              </section>
            ))}
          </div>
          {(description || intent || get("제작 과정")) && (
            <section className="product-info-section product-prose">
              <h2>제품 소개</h2>
              <dl>
                {[
                  ["제품 설명", description || intent],
                  [
                    "제작 의도",
                    description && intent !== description ? intent : "",
                  ],
                  ["제작 과정", get("제작 과정")],
                ]
                  .filter(([, v]) => v)
                  .map(([label, v]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
              </dl>
            </section>
          )}
          {get("사용 방법") && (
            <section className="product-info-section product-prose">
              <h2>사용·관리 안내</h2>
              <p>{get("사용 방법")}</p>
            </section>
          )}
          {extra.length > 0 && (
            <section className="product-info-section">
              <h2>추가 정보</h2>
              <dl>
                {extra.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      </div>
      <section className="product-history">
        <h2>수량 변동 이력</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>날짜</th>
              <th>구분</th>
              <th>수량</th>
            </tr>
          </thead>
          <tbody>
            {history.map((h, i) => (
              <tr key={i}>
                <td>{h.date.slice(0, 10)}</td>
                <td>
                  {
                    { produced: "제작", sold: "판매", adjustment: "조정" }[
                      h.mode
                    ]
                  }
                </td>
                <td>{h.amount}개</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!history.length && (
          <p className="product-history-empty">아직 수량 변동 기록이 없어요.</p>
        )}
      </section>
    </div>
  );
}
function Calendar({
  state,
  screen,
  go,
  open,
  task,
  mutate,
  notify,
}: {
  state: Store;
  screen: string;
  go: (s: string) => void;
  open: (e: Entry) => void;
  task: (s?: string, date?: string, projectId?: string) => void;
  mutate: (f: (s: Store) => Store) => void;
  notify: (s: string) => void;
}) {
  const key = `${state.activeBrandId}:calendar`;
  const prefs = state.drafts[key] || {};
  const update = (k: string, v: string) =>
    mutate((s) => ({
      ...s,
      drafts: { ...s.drafts, [key]: { ...s.drafts[key], [k]: v } },
    }));
  const today = workspaceDate();
  const month = prefs.month || today.slice(0, 7),
    day = prefs.day || today;
  const view = ["184:15862", "184:16572", "184:16753", "184:16846"].includes(
    screen,
  )
    ? "목록"
    : screen === "468:33800"
      ? "주"
      : screen === "184:15681"
        ? "월"
        : prefs.view || "월";
  const trash = screen === "184:16572" || prefs.trash === "true",
    project = prefs.project || "";
  const setMonth = (v: string) =>
      /^\d{4}-\d{2}$/.test(v) &&
      mutate((s) => ({
        ...s,
        drafts: {
          ...s.drafts,
          [key]: { ...s.drafts[key], month: v, day: `${v}-01` },
        },
      })),
    setDay = (v: string) =>
      mutate((s) => ({
        ...s,
        drafts: {
          ...s.drafts,
          [key]: { ...s.drafts[key], day: v, month: v.slice(0, 7) },
        },
      })),
    setTrash = (v: boolean) => update("trash", String(v)),
    setProject = (v: string) => update("project", v);
  const setView = (v: string) => {
    update("view", v);
    go(v === "목록" ? "184:15862" : v === "주" ? "468:33800" : "184:15681");
  };
  const [year, mo] = month.split("-").map(Number);
  const items = brandEntries(state, "schedule", trash).filter(
    (e) =>
      (!project || e.projectId === project) &&
      (screen !== "184:16753" || !e.fields.날짜) &&
      (screen !== "184:16846" || !e.projectId),
  );
  const visibleDates = view === "주" ? weekDates(day) : monthDates(month);
  const calendarRef = useRef<HTMLDivElement>(null);
  const [visibleTaskCount, setVisibleTaskCount] = useState(2);
  useLayoutEffect(() => {
    const calendar = calendarRef.current;
    if (!calendar) return;
    const measure = () => {
      const cell = calendar.querySelector<HTMLElement>(".schedule-day");
      const count =
        view === "월" && window.innerWidth > 1100 && cell
          ? Math.max(0, Math.min(3, Math.floor((cell.clientHeight - 54) / 24)))
          : 3;
      setVisibleTaskCount(count);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(calendar);
    measure();
    return () => observer.disconnect();
  }, [view, visibleDates.length, prefs.scope, trash]);

  const move = (n: number) => {
    if (view === "주") {
      const [y, m, d] = day.split("-").map(Number),
        next = new Date(y, m - 1, d + n * 7);
      const month = `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}`,
        date = `${month}-${String(next.getDate()).padStart(2, "0")}`;
      mutate((s) => ({
        ...s,
        drafts: { ...s.drafts, [key]: { ...s.drafts[key], month, day: date } },
      }));
      return;
    }
    const date = new Date(year, mo - 1 + n, 1);
    setMonth(
      `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`,
    );
  };
  const projectEntry = brandEntries(state, "project").find(
    (e) => e.id === project,
  );
  const scope =
    screen === "184:16753"
      ? "undated"
      : screen === "184:16846"
        ? "common"
        : prefs.scope || "all";
  const scopedItems = items.filter((e) =>
    scope === "undated"
      ? !e.fields.날짜
      : scope === "common"
        ? !e.projectId
        : true,
  );
  const dayItems = scopedItems.filter((e) => e.fields.날짜 === day);
  const listItems = scopedItems
    .filter((e) =>
      scope === "undated" ? !e.fields.날짜 : e.fields.날짜?.startsWith(month),
    )
    .sort(
      (a, b) =>
        (a.fields.날짜 || "").localeCompare(b.fields.날짜 || "") ||
        a.name.localeCompare(b.name),
    );
  const overdueItems =
    view === "목록" && scope === "all" && !trash
      ? scopedItems
          .filter(
            (e) =>
              !!e.fields.날짜 && e.fields.날짜 < today && e.status !== "완료",
          )
          .sort((a, b) => a.fields.날짜.localeCompare(b.fields.날짜))
      : [];
  if (overdueItems.length) {
    const late = new Set(overdueItems.map((e) => e.id));
    listItems.splice(
      0,
      listItems.length,
      ...listItems.filter((e) => !late.has(e.id)),
    );
  }
  const renderRow = (e: Entry) => (
                  <div
                    className="schedule-list-item"
                    key={e.id}
                    style={scheduleColorStyle(e.fields.color)}
                  >
                    <button
                      onClick={() => {
                        if (e.fields.날짜) setDay(e.fields.날짜);
                        open(e);
                      }}
                    >
                      <span className="schedule-list-date">
                        {e.fields.날짜 || "날짜 미정"}
                      </span>
                      <span className="schedule-list-copy">
                        <strong>{e.name}</strong>
                        <span>
                          {e.status}
                          {e.projectId
                            ? ` · ${state.entries.find((p) => p.id === e.projectId)?.name || "프로젝트"}`
                            : " · 브랜드 공통"}
                        </span>
                      </span>
                      <span className="schedule-list-arrow" aria-hidden="true">
                        ›
                      </span>
                    </button>
                    {trash ? (
                      <Button
                        onClick={() => {
                          mutate((s) =>
                            updateEntry(s, e.id, { deleted: false }),
                          );
                          notify("할 일을 복원했어요.");
                        }}
                      >
                        복원
                      </Button>
                    ) : (
                      <input
                        aria-label={`${e.name} 완료`}
                        type="checkbox"
                        checked={e.status === "완료"}
                        onChange={(ev) =>
                          mutate((s) =>
                            updateEntry(s, e.id, {
                              status: ev.target.checked ? "완료" : "예정",
                            }),
                          )
                        }
                      />
                    )}
                  </div>
  );
  const scopeChange = (value: string) => {
    update("scope", value === "trash" ? "all" : value);
    if (value === "trash") setTrash(!trash);
    else if (trash) setTrash(false);
    if (["184:16572", "184:16753", "184:16846"].includes(screen))
      go("184:15862");
  };
  const dateLabel = new Date(`${day}T12:00:00`).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });
  return (
    <div
      className={`schedule-workspace schedule-view-${view === "주" ? "week" : view === "목록" ? "list" : "month"}`}
    >
      <header className="schedule-heading">
        <h1>{projectEntry ? "프로젝트 일정" : "브랜드 일정"}</h1>
        <p>
          {projectEntry?.name ||
            state.brands.find((b) => b.id === state.activeBrandId)?.name}
          의 할 일을 날짜별로 확인해요.
        </p>
      </header>
      <div className="schedule-columns">
        <div className="schedule-main">
          <div className="schedule-toolbar">
            <div className="schedule-view-switch">
              {[
                ["월", "월간"],
                ["주", "주간"],
                ["목록", "목록"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  className={view === key ? "active" : ""}
                  aria-pressed={view === key}
                  onClick={() => setView(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <section className="schedule-board">
            <div className="schedule-month-nav">
              <label>
                {year}년 {mo}월
                <input
                  aria-label="연도·월 이동"
                  type="month"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                />
              </label>
              <div
                className="schedule-month-controls"
                role="group"
                aria-label={view === "주" ? "주 이동" : "월 이동"}
              >
                <button
                  className="icon-btn"
                  aria-label={view === "주" ? "이전 주" : "이전 달"}
                  onClick={() => move(-1)}
                >
                  ‹
                </button>
                <button
                  className="icon-btn"
                  aria-label={view === "주" ? "다음 주" : "다음 달"}
                  onClick={() => move(1)}
                >
                  ›
                </button>
              </div>
              <Button
                onClick={() => {
                  setDay(workspaceDate());
                }}
              >
                오늘
              </Button>
            </div>
            {view === "주" && (
              <p className="schedule-range">
                {visibleDates[0]} — {visibleDates[6]}
              </p>
            )}
            {view === "목록" ||
            scope === "undated" ||
            scope === "common" ||
            trash ? (
              <div className="schedule-list">
                {overdueItems.length > 0 && (
                  <>
                    <h3 className="schedule-list-heading overdue">
                      기한 지난 할 일 {overdueItems.length}
                    </h3>
                    {overdueItems.map(renderRow)}
                    <h3 className="schedule-list-heading">
                      {mo}월 할 일
                    </h3>
                  </>
                )}
                {listItems.map(renderRow)}
                {!listItems.length && (
                  <p className="schedule-empty">등록된 할 일이 없어요.</p>
                )}
              </div>
            ) : (
              <div
                ref={calendarRef}
                className="schedule-calendar"
                data-weeks={visibleDates.length / 7}
                style={
                  {
                    "--calendar-weeks": visibleDates.length / 7,
                  } as React.CSSProperties
                }
              >
                {"월화수목금토일".split("").map((d) => (
                  <div className="schedule-weekday" key={d}>
                    {d}
                  </div>
                ))}
                {visibleDates.map((date) => {
                  const num = Number(date.slice(-2)),
                    valid = true,
                    dateItems = scopedItems.filter(
                      (e) => e.fields.날짜 === date,
                    ),
                    shown =
                      view === "월"
                        ? dateItems.slice(0, visibleTaskCount)
                        : dateItems;
                  return (
                    <button
                      aria-label={valid ? date : undefined}
                      key={date}
                      disabled={!valid}
                      aria-pressed={valid ? date === day : undefined}
                      className={`schedule-day ${date === day ? "selected" : ""} ${date.slice(0, 7) !== month ? "outside-month" : ""}`}
                      onClick={() => setDay(date)}
                    >
                      {valid && (
                        <>
                          <span className={date === today ? "today" : ""}>
                            {num}
                          </span>
                          {shown.map((e) => (
                            <CalendarEventTitle
                              key={e.id}
                              title={e.name}
                              completed={e.status === "완료"}
                              color={e.fields.color}
                            />
                          ))}
                          {dateItems.length > shown.length && (
                            <span className="schedule-day-more">
                              +{dateItems.length - shown.length}개 더 보기
                            </span>
                          )}
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
            <div className="schedule-project-filter">
              <label>
                프로젝트
                <select
                  aria-label="프로젝트 일정 필터"
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                >
                  <option value="">모든 일정</option>
                  {brandEntries(state, "project").map((e) => (
                    <option value={e.id} key={e.id}>
                      {e.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </section>
        </div>
        <aside className="schedule-sidebar">
          <div
            className="schedule-scope-switch"
            role="group"
            aria-label="일정 필터"
          >
            {[
              {
                label: "날짜 미정",
                active: scope === "undated" && !trash,
                value: scope === "undated" && !trash ? "all" : "undated",
              },
              {
                label: "브랜드 공통",
                active: scope === "common" && !trash,
                value: scope === "common" && !trash ? "all" : "common",
              },
              { label: "삭제한 일정", active: trash, value: "trash" },
            ].map(({ label, active, value }) => (
              <button
                key={label}
                type="button"
                className={active ? "active" : ""}
                aria-pressed={active}
                onClick={() => scopeChange(value)}
              >
                <span className="schedule-filter-check" aria-hidden="true">
                  {active && (
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                      <path
                        d="m3 8 3 3 7-7"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
                {label}
              </button>
            ))}
          </div>
          <section className="schedule-detail">
            <header>
              <h2>{dateLabel}</h2>
              <p>할 일 {dayItems.length}개</p>
            </header>
            <div className="schedule-detail-items">
              {dayItems.map((e) => (
                <button
                  key={e.id}
                  className="schedule-detail-card"
                  style={scheduleColorStyle(e.fields.color)}
                  onClick={() => open(e)}
                >
                  <span className="schedule-detail-title">
                    {!e.projectId && (
                      <span className="schedule-common-chip">브랜드 공통</span>
                    )}
                    <strong>{e.name}</strong>
                  </span>
                  <span className="schedule-detail-meta">
                    <span
                      className={`schedule-status schedule-status-${scheduleStatus(e.status).tone}`}
                    >
                      {scheduleStatus(e.status).label}
                    </span>
                    {e.projectId && (
                      <span className="schedule-detail-project">
                        {state.entries.find((p) => p.id === e.projectId)
                          ?.name || "프로젝트"}
                      </span>
                    )}
                  </span>
                  {e.fields.내용 && <p>{e.fields.내용}</p>}
                </button>
              ))}
              {!dayItems.length && (
                <p className="schedule-empty">
                  이 날짜에는 등록된 할 일이 없어요.
                </p>
              )}
            </div>
            <Button primary onClick={() => task("", day, project)}>
              ＋ 이 날짜에 할 일 추가
            </Button>
          </section>
        </aside>
      </div>
    </div>
  );
}

function Accounting({
  state,
  open,
  add,
}: {
  state: Store;
  open: (e: Entry) => void;
  add: () => void;
}) {
  const [filter, setFilter] = useState("전체");
  const entries = brandEntries(state, "accounting"),
    income = entries
      .filter((e) => e.fields.유형 === "수입")
      .reduce((n, e) => n + Number(e.fields.금액), 0),
    expense = entries
      .filter((e) => e.fields.유형 === "지출")
      .reduce((n, e) => n + Number(e.fields.금액), 0),
    paid = entries
      .filter((e) => e.fields.유형 === "수입")
      .reduce((n, e) => n + Number(e.fields.입금액 || 0), 0);
  return (
    <div className="page">
      <PageHeader
        title="정산 관리"
        description="거래와 입금 내역을 함께 확인하세요."
        actions={
          <Button primary onClick={add}>
            수입·지출 추가
          </Button>
        }
      />
      <div className="quantity-grid">
        {[
          ["총 수입", income],
          ["총 지출", expense],
          ["미입금", income - paid],
        ].map(([t, n]) => (
          <div className="card stack" key={t}>
            <span>{t}</span>
            <strong>{Number(n).toLocaleString()}원</strong>
          </div>
        ))}
      </div>
      <div className="tabs">
        {["전체", "수입", "지출", "미입금"].map((t) => (
          <button
            className={filter === t ? "active" : ""}
            onClick={() => setFilter(t)}
            key={t}
          >
            {t}
          </button>
        ))}
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>거래일</th>
            <th>내용</th>
            <th>구분</th>
            <th>금액</th>
            <th>입금 상태</th>
          </tr>
        </thead>
        <tbody>
          {entries
            .filter(
              (e) =>
                filter === "전체" ||
                e.fields.유형 === filter ||
                (filter === "미입금" &&
                  e.fields.유형 === "수입" &&
                  Number(e.fields.금액) > Number(e.fields.입금액 || 0)),
            )
            .sort(
              (a, b) =>
                (b.fields.날짜 || "").localeCompare(a.fields.날짜 || "") ||
                (b.updated || b.created).localeCompare(a.updated || a.created),
            )
            .map((e) => (
              <tr
                key={e.id}
                onClick={() => open(e)}
                style={{ cursor: "pointer" }}
              >
                <td>{e.fields.날짜}</td>
                <td>
                  <button onClick={() => open(e)}>{e.name}</button>
                </td>
                <td>{e.fields.유형}</td>
                <td>{Number(e.fields.금액).toLocaleString()}원</td>
                <td>
                  {paymentState(e)}
                  {e.fields.유형 === "수입" &&
                    Number(e.fields.입금액 || 0) < Number(e.fields.금액) && (
                      <p className="muted payment-outstanding">
                        남은 금액{" "}
                        {(
                          Number(e.fields.금액) - Number(e.fields.입금액 || 0)
                        ).toLocaleString()}
                        원
                      </p>
                    )}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      {!entries.length && (
        <Empty
          title="아직 거래 내역이 없어요."
          description="수입과 지출을 기록해 보세요."
          action="첫 거래 추가"
          onAction={add}
        />
      )}
    </div>
  );
}
type Evidence = { id: string; name: string };
const MAX_EVIDENCE = 10;
function readEvidence(value?: string): Evidence[] {
  try {
    const rows = JSON.parse(value || "[]");
    return Array.isArray(rows)
      ? rows.filter((r) => r && typeof r.id === "string")
      : [];
  } catch {
    return [];
  }
}
function TransactionForm({
  mode,
  fields: f,
  setFields,
  state,
  mutate,
  notify,
  close,
  deposit,
}: {
  mode: string;
  fields: Fields;
  setFields: (f: Fields) => void;
  state: Store;
  mutate: (fn: (s: Store) => Store) => void;
  notify: (s: string) => void;
  close: () => void;
  deposit: () => void;
}) {
  const change = (k: string, v: string) => setFields({ ...f, [k]: v });
  const [uploading, setUploading] = useState(false);
  const contacts = brandEntries(state, "reference").filter(
    (e) => valueOf(e.fields, "유형") === "거래처",
  );
  const evidence = readEvidence(f.증빙);
  const setEvidence = (rows: Evidence[]) =>
    change("증빙", rows.length ? JSON.stringify(rows) : "");
  const attach = async (files: FileList | null) => {
    const picked = [...(files || [])];
    if (!picked.length) return;
    if (evidence.length + picked.length > MAX_EVIDENCE) {
      notify(`증빙 파일은 ${MAX_EVIDENCE}개까지 붙일 수 있어요.`);
      return;
    }
    setUploading(true);
    try {
      const added = DEMO
        ? picked.map((file) => ({ id: uid(), name: file.name }))
        : await Promise.all(
            picked.map((file) => uploadEvidence(file, state.activeBrandId || "")),
          );
      setEvidence([...evidence, ...added]);
    } catch (err) {
      notify(err instanceof Error ? err.message : "파일을 올리지 못했어요.");
    } finally {
      setUploading(false);
    }
  };
  const save = () => {
    const amount = Number(f.금액),
      paid = Number(f.입금액 || 0);
    if (uploading) {
      notify("증빙 파일을 올리는 중이에요. 잠시 뒤 저장해 주세요.");
      return;
    }
    if (!f.name?.trim()) {
      notify("거래 내용을 입력해 주세요.");
      return;
    }
    if (
      !Number.isFinite(amount) ||
      amount <= 0 ||
      !Number.isFinite(paid) ||
      paid < 0 ||
      paid > amount
    ) {
      notify("거래 금액과 입금액을 확인해 주세요.");
      return;
    }
    mutate((s) => saveEntry(s, "accounting", f, f.name, f.id));
    notify("거래를 저장했어요.");
    close();
  };
  if (mode === "deposit")
    return (
      <>
        <p>
          미입금 {(Number(f.금액) - Number(f.입금액 || 0)).toLocaleString()}원
        </p>
        <Field
          label="이번 입금액"
          type="number"
          value={f.newDeposit || ""}
          onChange={(v) => change("newDeposit", v)}
        />
        <Button
          primary
          onClick={() => {
            const v = Number(f.newDeposit);
            if (!v || v < 0 || v + Number(f.입금액 || 0) > Number(f.금액)) {
              notify("입금액은 미입금 금액 이내로 입력해 주세요.");
              return;
            }
            mutate((s) =>
              saveEntry(
                s,
                "accounting",
                { ...f, 입금액: String(v + Number(f.입금액 || 0)) },
                f.name,
                f.id,
              ),
            );
            close();
            notify("입금 내역을 반영했어요.");
          }}
        >
          입금 저장
        </Button>
      </>
    );
  return (
    <>
      <div className="tabs">
        {["수입", "지출"].map((t) => (
          <button
            className={f.유형 === t ? "active" : ""}
            key={t}
            onClick={() => change("유형", t)}
          >
            {t}
          </button>
        ))}
      </div>
      <Field
        label="거래 내용"
        value={f.name || ""}
        onChange={(v) => change("name", v)}
      />
      <Field
        label="날짜"
        type="date"
        value={f.날짜 || ""}
        onChange={(v) => change("날짜", v)}
      />
      <Field
        label="거래 금액"
        type="number"
        value={f.금액 || ""}
        onChange={(v) => change("금액", v)}
      />
      {f.유형 !== "지출" && (
        <Field
          label="입금액"
          type="number"
          value={f.입금액 || "0"}
          onChange={(v) => change("입금액", v)}
        />
      )}
      <label className="field">
        <span>거래처</span>
        <select
          value={f.거래처 || ""}
          onChange={(e) => change("거래처", e.target.value)}
        >
          <option value="">선택 안 함</option>
          {contacts.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        {!contacts.length && (
          <small>문서 관리 › 참고 자료에서 '거래처'로 추가하면 여기서 고를 수 있어요.</small>
        )}
      </label>
      <div className="field transaction-evidence">
        <span>증빙 파일</span>
        {evidence.map((row) => (
          <div className="transaction-evidence-row" key={row.id}>
            <span>{row.name}</span>
            <button
              type="button"
              aria-label={`${row.name} 빼기`}
              onClick={() =>
                setEvidence(evidence.filter((x) => x.id !== row.id))
              }
            >
              빼기
            </button>
          </div>
        ))}
        <label className="transaction-evidence-add">
          {uploading ? "올리는 중…" : "파일 붙이기 (사진·PDF)"}
          <input
            type="file"
            accept="image/*,application/pdf"
            multiple
            disabled={uploading}
            onChange={(e) => {
              attach(e.target.files);
              e.target.value = "";
            }}
          />
        </label>
      </div>
      <Field
        label="메모"
        value={f.메모 || ""}
        onChange={(v) => change("메모", v)}
        multiline
      />
      <div className="row">
        {mode === "transaction-detail" && f.유형 === "수입" && (
          <Button onClick={deposit}>입금 추가</Button>
        )}
        <Button primary onClick={save}>
          저장
        </Button>
      </div>
    </>
  );
}

function ThemeToggle({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  const label = dark ? "밝은 화면으로 보기" : "어두운 화면으로 보기";
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      title={label}
      aria-pressed={dark}
      onClick={onToggle}
    >
      {dark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
      <span>{dark ? "밝게" : "어둡게"}</span>
    </button>
  );
}

function SessionGate({
  session,
  catalogReady,
  toLogin,
}: {
  session: string;
  catalogReady: boolean;
  toLogin: () => void;
}) {
  // 로그인하지 않았으면 로그인 화면으로 보낸다(화면 목록을 불러온 뒤).
  useEffect(() => {
    if (session === "anon" && catalogReady) toLogin();
  }, [session, catalogReady]);
  const failed = session === "failed";
  return (
    <div className="session-gate" role={failed ? "alert" : "status"} aria-busy={!failed}>
      <div className="session-gate-card">
        <img
          className="session-gate-logo"
          src="/assets/auth-wordmark.svg"
          alt="AX STUDIO"
          width="208"
          height="16"
        />
        {failed ? (
          <>
            <AlertCircle className="session-gate-icon" size={32} aria-hidden />
            <strong>작업 공간을 불러오지 못했어요.</strong>
            <p>인터넷 연결을 확인한 뒤 다시 불러와 주세요.</p>
            <Button primary onClick={() => location.reload()}>
              다시 불러오기
            </Button>
          </>
        ) : (
          <>
            <span className="session-gate-spinner" aria-hidden />
            <strong>작업 공간을 불러오는 중이에요</strong>
            <p>브랜드·프로젝트·문서를 가져오고 있어요.</p>
            <span className="session-gate-bar" aria-hidden>
              <span />
            </span>
          </>
        )}
      </div>
    </div>
  );
}
