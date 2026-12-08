// 백엔드 연결: 로그인, 작업 공간 불러오기, 바뀐 내용 자동 저장, AI 대화.
// VITE_DATA_MODE=demo 일 때만 예전처럼 브라우저(localStorage)에 저장하고 예시 데이터를 쓴다.
import type { Brand, Entry, Fields, Store } from "./model";
import { fresh } from "./model";

export const DEMO = import.meta.env.VITE_DATA_MODE === "demo";
const BASE = String(import.meta.env.VITE_API_BASE_URL || "/api").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

const NETWORK_MESSAGE = "서버에 연결할 수 없어요. 잠시 후 다시 시도해 주세요.";

export async function api<T = unknown>(
  path: string,
  options: { method?: string; body?: unknown } = {},
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${BASE}${path}`, {
      method: options.method || "GET",
      credentials: "include",
      headers: options.body !== undefined ? { "Content-Type": "application/json" } : undefined,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new ApiError(0, "NETWORK_ERROR", NETWORK_MESSAGE);
  }
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => null);
  if (!res.ok)
    throw new ApiError(
      res.status,
      data?.code || "HTTP_ERROR",
      data?.message || "요청을 처리하지 못했어요. 잠시 후 다시 시도해 주세요.",
    );
  return data as T;
}

// ── 계정 ──
export type User = { id: string; email: string; creator_name: string; photo_url?: string | null; theme?: string };

export const auth = {
  me: () => api<User>("/auth/me"),
  login: (email: string, password: string) =>
    api<User>("/auth/login", { method: "POST", body: { email, password } }),
  signupCode: (email: string) =>
    api("/auth/signup/code", { method: "POST", body: { email } }),
  signup: (body: { email: string; password: string; creator_name: string; code: string }) =>
    api<User>("/auth/signup", { method: "POST", body }),
  resetCode: (email: string) =>
    api("/auth/password/code", { method: "POST", body: { email } }),
  reset: (body: { email: string; code: string; password: string }) =>
    api("/auth/password/reset", { method: "POST", body }),
  theme: (theme: string) => api<User>("/profile", { method: "PATCH", body: { theme } }),
  rename: (creator_name: string) =>
    api<User>("/profile", { method: "PATCH", body: { creator_name } }),
  changePassword: (password: string) =>
    api("/profile/password", { method: "PATCH", body: { password } }),
  googleConfig: () => api<{ client_id: string | null }>("/auth/google/config"),
  google: (credential: string) =>
    api<User>("/auth/google", { method: "POST", body: { credential } }),
};

// 회원가입 인증번호를 확인하는 화면까지 비밀번호를 기억해 둔다(저장하지 않음).
export const pending = { password: "" };

export const LOGIN_SCREEN = "184:15512";

export async function signOut() {
  await api("/auth/logout", { method: "POST" }).catch(() => undefined);
  location.hash = LOGIN_SCREEN;
  location.reload();
}

// ── 작업 공간 ──
// 계정 정보(이름·이메일)는 서버 계정이 기준이라 화면 상태에는 저장하지 않는다.
const ACCOUNT_ONLY = ["name", "email", "passwordHash", "loggedIn", "theme"];

type Workspace = { brands: Brand[]; entries: Entry[]; state: Record<string, unknown> };

// 예전 화면에서 올린 사진은 서버가 'asset:<id>'로 준다. 화면에서는 파일 주소로 보여주고, 저장할 때 되돌린다.
const ASSET_URL = (id: string) => `${BASE}/assets/${id}/file`;
const escapeRe = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const ASSET_RE = new RegExp(`^${escapeRe(BASE)}/assets/([0-9a-f]{24})/file$`);
const showAssets = (fields: Fields): Fields =>
  Object.fromEntries(
    Object.entries(fields || {}).map(([k, v]) => [k, typeof v === "string" && v.startsWith("asset:") ? ASSET_URL(v.slice(6)) : v]),
  );
const keepAssets = (fields: Fields): Fields =>
  Object.fromEntries(
    Object.entries(fields || {}).map(([k, v]) => {
      const m = typeof v === "string" ? v.match(ASSET_RE) : null;
      return [k, m ? `asset:${m[1]}` : v];
    }),
  );

export async function loadWorkspace(user: User): Promise<Store> {
  const ws = await api<Workspace>("/hf/workspace");
  const base = fresh();
  const saved = ws.state as Partial<Store>;
  const activeBrandId =
    typeof saved.activeBrandId === "string" && ws.brands.some((b) => b.id === saved.activeBrandId)
      ? saved.activeBrandId
      : ws.brands[0]?.id || null;
  return {
    ...base,
    brands: ws.brands.map((b) => ({ ...b, fields: showAssets(b.fields) })),
    entries: ws.entries.map((e) => ({ ...e, fields: showAssets(e.fields) })),
    activeBrandId,
    drafts: (saved.drafts as Store["drafts"]) || {},
    selected: (saved.selected as Store["selected"]) || {},
    notificationRead: (saved.notificationRead as Store["notificationRead"]) || {},
    account: {
      // 예전 화면에서 올린 프로필 사진은 새 화면에서 고른 이미지가 없을 때 쓴다.
      ...(user.photo_url ? { avatar: `${BASE}${user.photo_url}` } : {}),
      ...(saved.account as Fields),
      name: user.creator_name,
      email: user.email,
      // 화면 모드는 계정(users.theme)에 저장해 예전 화면과 같이 쓴다.
      theme: user.theme || "system",
    },
  };
}

function uiState(s: Store) {
  const account = Object.fromEntries(
    Object.entries(s.account).filter(([k]) => !ACCOUNT_ONLY.includes(k)),
  );
  return {
    activeBrandId: s.activeBrandId,
    selected: s.selected,
    drafts: s.drafts,
    notificationRead: s.notificationRead || {},
    account,
  };
}

const brandBody = (b: Brand) => ({
  name: b.name,
  author: b.author || "",
  image: b.image ?? null,
  fields: keepAssets(b.fields || {}),
});

const entryBody = (e: Entry) => ({
  brandId: e.brandId,
  projectId: e.projectId || null,
  kind: e.kind,
  name: e.name,
  status: e.status || "",
  fields: keepAssets(e.fields || {}),
  deleted: !!e.deleted,
  created: e.created,
  updated: e.updated ?? null,
});

// 화면에서 고른 사진(data URL)은 저장할 때 파일(assets)로 올리고 'asset:<id>'로 보낸다.
// 예전 화면·AI가 같은 사진 파일을 보고, 항목 크기도 작아진다. 같은 사진은 한 번만 올린다.
const IMAGE_DATA = /^data:(image\/(?:png|jpeg|webp|gif));base64,/;
const uploads = new Map<string, Promise<string>>();
function dataBlob(url: string) {
  const [head, data] = url.split(",");
  const bin = atob(data);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: head.slice(5).split(";")[0] });
}
async function uploadImage(url: string, brandId: string, kind: Entry["kind"]) {
  const blob = dataBlob(url);
  const name = `photo.${blob.type.split("/")[1].replace("jpeg", "jpg")}`;
  return uploadFile(blob, name, brandId, kind === "product" ? "product_image" : "document");
}
/** 정산 증빙 파일(사진·PDF)을 브랜드 파일로 올린다. 예전 정산 화면의 증빙과 같은 파일. */
export async function uploadEvidence(file: File, brandId: string) {
  return { id: await uploadFile(file, file.name, brandId, "document"), name: file.name };
}
async function uploadFile(blob: Blob, name: string, brandId: string, assetType: string) {
  const { brand_id } = await projectRef(brandId);
  const form = new FormData();
  form.append("file", blob, name);
  form.append("brand_id", brand_id);
  form.append("asset_type", assetType);
  let res: Response;
  try {
    res = await fetch(`${BASE}/assets`, { method: "POST", credentials: "include", body: form });
  } catch {
    throw new ApiError(0, "NETWORK_ERROR", NETWORK_MESSAGE);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok)
    throw new ApiError(res.status, data?.code || "HTTP_ERROR", data?.message || "파일을 올리지 못했어요.");
  return String(data.id);
}
async function withUploads(e: Entry) {
  const body = entryBody(e);
  const fields: Fields = { ...body.fields };
  for (const [k, v] of Object.entries(fields)) {
    if (typeof v !== "string" || !IMAGE_DATA.test(v)) continue;
    if (!uploads.has(v)) {
      const sent = uploadImage(v, e.brandId, e.kind);
      sent.catch(() => uploads.delete(v));
      uploads.set(v, sent);
    }
    fields[k] = `asset:${await uploads.get(v)}`;
  }
  return { ...body, fields };
}

type Op = { key: string; run: () => Promise<unknown> };
const RETRY_MS = [1000, 3000, 8000, 15000];

// 바뀐 브랜드·항목만 골라 순서대로 보낸다. 같은 항목은 마지막 내용만 보낸다.
// 끊기면 다시 시도하고, 서버가 거절하면 onError로 알린다.
export function createSync(start: Store, onError: (message: string) => void) {
  let last = start;
  let lastState = JSON.stringify(uiState(start));
  let lastName = start.account.name || "";
  let lastTheme = start.account.theme || "";
  const queue = new Map<string, Op>();
  let running = false;
  let stateTimer: ReturnType<typeof setTimeout> | null = null;

  const enqueue = (op: Op) => {
    queue.delete(op.key);
    queue.set(op.key, op);
    void flush();
  };

  async function flush() {
    if (running) return;
    running = true;
    try {
      while (queue.size) {
        // 브랜드를 먼저 저장해야 그 브랜드의 항목을 받을 수 있다.
        const [key, op] =
          [...queue.entries()].find(([k]) => k.startsWith("brand:")) || [...queue.entries()][0];
        queue.delete(key);
        await runWithRetry(op);
      }
    } finally {
      running = false;
    }
  }

  async function runWithRetry(op: Op) {
    for (let attempt = 0; ; attempt++) {
      try {
        await op.run();
        return;
      } catch (e) {
        const err = e as ApiError;
        if (err.status === 401) {
          onError("로그인이 끝났어요. 다시 로그인해 주세요.");
          location.hash = LOGIN_SCREEN;
          location.reload();
          return;
        }
        if (err.status && err.status < 500) {
          onError(err.message);
          return;
        }
        if (attempt >= RETRY_MS.length) {
          onError("저장하지 못한 내용이 있어요. 연결을 확인한 뒤 새로고침 전에 다시 시도해 주세요.");
          // 다음 변경 때 다시 보낸다.
          queue.set(op.key, queue.get(op.key) || op);
          return;
        }
        await new Promise((r) => setTimeout(r, RETRY_MS[attempt]));
      }
    }
  }

  function push(next: Store) {
    if (next === last) return;
    const prev = last;
    last = next;
    if (next.brands !== prev.brands) {
      const before = new Map(prev.brands.map((b) => [b.id, b]));
      for (const b of next.brands) {
        const old = before.get(b.id);
        before.delete(b.id);
        if (old === b || (old && JSON.stringify(brandBody(old)) === JSON.stringify(brandBody(b)))) continue;
        enqueue({ key: `brand:${b.id}`, run: () => api(`/hf/brands/${encodeURIComponent(b.id)}`, { method: "PUT", body: brandBody(b) }) });
      }
      for (const id of before.keys())
        enqueue({ key: `brand:${id}`, run: () => api(`/hf/brands/${encodeURIComponent(id)}`, { method: "DELETE" }) });
    }
    if (next.entries !== prev.entries) {
      const before = new Map(prev.entries.map((e) => [e.id, e]));
      for (const e of next.entries) {
        const old = before.get(e.id);
        before.delete(e.id);
        if (old === e || (old && JSON.stringify(entryBody(old)) === JSON.stringify(entryBody(e)))) continue;
        enqueue({ key: `entry:${e.id}`, run: async () => api(`/hf/entries/${encodeURIComponent(e.id)}`, { method: "PUT", body: await withUploads(e) }) });
      }
      for (const id of before.keys())
        enqueue({ key: `entry:${id}`, run: () => api(`/hf/entries/${encodeURIComponent(id)}`, { method: "DELETE" }) });
    }
    const name = (next.account.name || "").trim();
    if (name && name !== lastName) {
      lastName = name;
      enqueue({ key: "profile", run: () => auth.rename(name) });
    }
    const theme = next.account.theme || "";
    if (["light", "dark", "system"].includes(theme) && theme !== lastTheme) {
      lastTheme = theme;
      enqueue({ key: "theme", run: () => auth.theme(theme) });
    }
    // 입력 중인 초안·선택 상태는 조금 모아서 보낸다.
    if (stateTimer) clearTimeout(stateTimer);
    stateTimer = setTimeout(() => {
      const body = JSON.stringify(uiState(last));
      if (body === lastState) return;
      lastState = body;
      enqueue({ key: "state", run: () => api("/hf/state", { method: "PUT", body: { data: JSON.parse(body) } }) });
    }, 800);
  }

  const busy = () => running || queue.size > 0 || stateTimer !== null;
  return { push, busy };
}

// ── AI 대화 ──
const AI_FAIL: Record<string, string> = {
  RUN_ACTIVE: "AI가 이미 답변을 만들고 있어요. 끝난 뒤 다시 보내 주세요.",
  RATE_LIMITED: "요청이 많아 잠시 막혔어요. 1분쯤 뒤에 다시 시도해 주세요.",
  CREDIT_EXHAUSTED: "AI 크레딧이 부족해요. 관리자에게 알려 주세요.",
  POLICY_BLOCKED: "AI 안전 정책상 답할 수 없는 요청이에요. 질문을 바꿔 다시 보내 주세요.",
  MODEL_LIMIT_EXCEEDED: "참고할 내용이 너무 많아요. 질문을 줄여 다시 보내 주세요.",
};
const aiFail = (code?: string | null) =>
  (code && AI_FAIL[code]) || "AI 답변을 받지 못했어요. 잠시 후 다시 시도해 주세요.";


type Run = { status: string; error_code?: string | null; assistant_message_id?: string | null };
type Message = {
  id: string;
  content: string;
  proposals?: { title?: string; suggested_date?: string | null; note?: string }[] | null;
};
export type AiProposal = { title: string; date: string | null; note: string };

/** 서버 AI에 묻고 답 글을 돌려준다. 대화 항목의 프로젝트(없으면 브랜드 공통 작업 공간) 대화에 이어서 묻는다. */
export async function askAi(input: {
  chat: Entry;
  text: string;
  context: string;
  signal: { cancelled: boolean };
  images?: string[];
}): Promise<{ answer: string; conversationId: string; projectId: string; proposals: AiProposal[] }> {
  const target = await api<{ project_id: string; conversation_id: string }>(
    `/hf/entries/${encodeURIComponent(input.chat.id)}/chat`,
    { method: "POST", body: entryBody(input.chat) },
  );
  const pid = target.project_id;
  const P = `/projects/${pid}`;
  const cid = target.conversation_id;
  const text = input.context ? `${input.context}\n\n[질문]\n${input.text}` : input.text;
  let run: { run_id: string };
  try {
    // 붙인 사진은 파일로 올려 AI가 이미지로 읽게 한다.
    const assetIds = await Promise.all(
      (input.images || []).map((url) => uploadImage(url, input.chat.brandId, "chat")),
    );
    run = await api<{ run_id: string }>(`${P}/runs`, {
      method: "POST",
      body: { text: text.slice(0, 20000), mode: "chat", conversation_id: cid, asset_ids: assetIds },
    });
  } catch (e) {
    const err = e as ApiError;
    throw new Error(err.status ? aiFail(err.code) : err.message);
  }
  const deadline = Date.now() + 5 * 60 * 1000;
  let state: Run;
  for (;;) {
    await new Promise((r) => setTimeout(r, 1200));
    if (input.signal.cancelled) {
      await api(`${P}/runs/${run.run_id}/stop`, { method: "POST" }).catch(() => undefined);
      throw new Error("답변을 멈췄어요.");
    }
    state = await api<Run>(`${P}/runs/${run.run_id}`);
    if (state.status !== "running") break;
    if (Date.now() > deadline) throw new Error("AI 답변이 너무 오래 걸려요. 잠시 후 다시 시도해 주세요.");
  }
  if (state.status !== "completed" || !state.assistant_message_id) throw new Error(aiFail(state.error_code));
  const list = await api<Message[]>(`${P}/messages?limit=100&conversation_id=${cid}`);
  const found = list.find((m) => m.id === state.assistant_message_id);
  if (!found) throw new Error(aiFail());
  // 서버 AI가 할 일 후보 도구로 낸 후보(예전 화면과 같은 후보)
  const proposals = (found.proposals || [])
    .filter((p) => p?.title)
    .map((p) => ({ title: String(p.title), date: p.suggested_date || null, note: p.note || "" }));
  return { answer: found.content, conversationId: cid, projectId: pid, proposals };
}

// ── 기존 프로젝트 API 연결 ──
// 화면 id(브랜드·프로젝트·항목)를 실제 서버 id로 바꿔 예전 화면이 쓰던 API를 그대로 부른다.
type ProjectRef = { project_id: string; brand_id: string };
const projectRefs = new Map<string, Promise<ProjectRef>>();
function projectRef(brandId: string, projectId?: string) {
  const key = `${brandId}:${projectId || ""}`;
  if (!projectRefs.has(key)) {
    const found = api<ProjectRef>("/hf/project-target", {
      method: "POST",
      body: { brandId, projectId: projectId || null },
    });
    // 실패한 요청은 다음에 다시 묻는다.
    found.catch(() => projectRefs.delete(key));
    projectRefs.set(key, found);
  }
  return projectRefs.get(key)!;
}
export const projectTarget = (brandId: string, projectId?: string) =>
  projectRef(brandId, projectId).then((r) => r.project_id);

export type EntryTarget = { collection: string; id: string; project_id: string | null };
export const entryTarget = (entry: Entry) =>
  api<EntryTarget>(`/hf/entries/${encodeURIComponent(entry.id)}/target`, {
    method: "POST",
    body: entryBody(entry),
  });

export type SuggestKind = "product" | "sns" | "accounting" | "doc" | "schedule";
export async function suggest(input: {
  brandId: string;
  projectId?: string;
  kind: SuggestKind;
  field: string;
  text: string;
  request?: string;
  context?: { label: string; value: string }[];
}) {
  const pid = await projectTarget(input.brandId, input.projectId);
  const context = (input.context || [])
    .filter((c) => c.value.trim())
    .slice(0, 20)
    .map((c) => ({ label: c.label.slice(0, 100), value: c.value.slice(0, 2000) }));
  const res = await api<{ text: string; demo: boolean }>(`/projects/${pid}/ai/suggest`, {
    method: "POST",
    body: {
      kind: input.kind,
      field: input.field.slice(0, 100),
      text: input.text.slice(0, 8000),
      request: input.request?.trim().slice(0, 1000) || null,
      context,
    },
  });
  return res.text;
}

// 서버 문서 내보내기(예전 화면과 같은 Word·PDF·Markdown). 저장된 글만 들어간다.
export async function exportDocument(entry: Entry, format: "docx" | "pdf" | "md") {
  const target = await entryTarget(entry);
  if (target.collection !== "structured_docs" || !target.project_id)
    throw new ApiError(422, "NOT_EXPORTABLE", "이 문서는 서버 내보내기를 지원하지 않아요.");
  let res: Response;
  try {
    res = await fetch(`${BASE}/projects/${target.project_id}/docs/${target.id}/export/${format}`, {
      credentials: "include",
    });
  } catch {
    throw new ApiError(0, "NETWORK_ERROR", NETWORK_MESSAGE);
  }
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new ApiError(res.status, data?.code || "HTTP_ERROR", data?.message || "문서를 내보내지 못했어요.");
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${entry.name || "AX STUDIO 문서"}.${format}`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ── 백업(설정 > 데이터 관리) ──
// 전체 자료를 zip으로 받고, 되살리기는 없는 자료만 넣는다(덮어쓰지 않음).
export async function downloadBackup() {
  let res: Response;
  try {
    res = await fetch(`${BASE}/backup`, { credentials: "include" });
  } catch {
    throw new ApiError(0, "NETWORK_ERROR", NETWORK_MESSAGE);
  }
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new ApiError(res.status, data?.code || "HTTP_ERROR", data?.message || "백업을 만들지 못했어요.");
  }
  const name =
    res.headers.get("Content-Disposition")?.match(/filename="([^"]+)"/)?.[1] || "ax-studio-backup.zip";
  const url = URL.createObjectURL(await res.blob());
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function restoreBackup(file: File) {
  const form = new FormData();
  form.append("file", file);
  let res: Response;
  try {
    res = await fetch(`${BASE}/backup/restore`, { method: "POST", credentials: "include", body: form });
  } catch {
    throw new ApiError(0, "NETWORK_ERROR", NETWORK_MESSAGE);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok)
    throw new ApiError(res.status, data?.code || "HTTP_ERROR", data?.message || "백업을 되살리지 못했어요.");
  return data as { total_added: number; rejected: number };
}
