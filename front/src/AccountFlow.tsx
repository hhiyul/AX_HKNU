import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Store } from "./model";
import { DEMO, auth, pending } from "./server";

type Props = { screen: string; go: (s: string) => void; home: () => void; signedIn: () => Promise<void>; state: Store; mutate: (fn: (s: Store) => Store) => void; notify: (s: string) => void };
const LOGIN = "184:15512", SIGNUP = "184:15564", RESET = "184:15616";
const digest = async (value: string) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)))).map(v => v.toString(16).padStart(2, "0")).join("");

export default function AccountFlow({ screen, go, home, signedIn, state, mutate, notify }: Props) {
  const [password, setPassword] = useState(""), [confirmation, setConfirmation] = useState(""), [agree, setAgree] = useState(false), [error, setError] = useState(""), [busy, setBusy] = useState(false), [code, setCode] = useState("");
  const signup = screen === SIGNUP, reset = screen === RESET, newPassword = screen === "184:15650", updated = screen === "184:15670", checkEmail = screen === "184:15634", resent = screen === "189:17665", verify = screen === "184:15598" || resent, onboarding = screen === "186:19500";
  const signin = !signup && !reset && !newPassword && !updated && !checkEmail && !verify && !onboarding;
  const loginError = signin && (screen === "184:15539" || !!error);
  useEffect(() => { setError(""); setCode(""); if (screen !== "184:15539") { setPassword(""); setConfirmation(""); } }, [screen]);
  const changeAccount = (key: string, value: string) => mutate(s => ({ ...s, account: { ...s.account, [key]: value } }));
  const submit = async (e: FormEvent) => {
    e.preventDefault(); if (busy) return; setError("");
    const fail = (message: string) => { setError(message); if (signin) go("184:15539"); };
    if (!newPassword && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(state.account.email || "")) return fail("이메일 주소를 확인해 주세요.");
    if (signup && !state.account.name?.trim()) return fail("이름을 입력해 주세요.");
    if (!reset && password.length < 8) return fail("비밀번호를 8자 이상 입력해 주세요.");
    if ((signup || newPassword) && password !== confirmation) return fail("비밀번호가 일치하지 않아요.");
    if (signup && !agree) return fail("필수 약관 동의를 확인해 주세요.");
    setBusy(true);
    try {
      if (!DEMO) { await serverSubmit(); return; }
      if (reset) { go("184:15634"); return; }
      const hash = await digest(password);
      if (signin && state.account.passwordHash && state.account.passwordHash !== hash) return fail("이메일 또는 비밀번호를 확인해주세요.");
      if (signup || newPassword) mutate(s => ({ ...s, account: { ...s.account, passwordHash: hash } }));
      if (newPassword) go("184:15670"); else if (signup) go("184:15598"); else home();
    } catch (e) { fail((e as Error).message || "처리하지 못했어요. 잠시 후 다시 시도해 주세요."); } finally { setBusy(false); }
  };
  // 실제 계정: 로그인·회원가입(이메일 인증번호)·비밀번호 재설정(인증번호)
  const email = (state.account.email || "").trim();
  const serverSubmit = async () => {
    if (signin) { await auth.login(email, password); await signedIn(); home(); return; }
    if (signup) { await auth.signupCode(email); pending.password = password; go("184:15598"); return; }
    if (reset) { await auth.resetCode(email); go("184:15634"); return; }
    if (newPassword) {
      if (!/^\d{6}$/.test(code)) throw Error("메일로 받은 6자리 인증번호를 입력해 주세요.");
      await auth.reset({ email, code, password }); go("184:15670");
    }
  };
  const verifySignup = async () => {
    if (DEMO) { go("186:19500"); return; }
    if (busy) return;
    if (!/^\d{6}$/.test(code)) { setError("메일로 받은 6자리 인증번호를 입력해 주세요."); return; }
    if (!pending.password) { setError("가입 정보를 다시 입력해 주세요."); go(SIGNUP); return; }
    setBusy(true); setError("");
    try {
      await auth.signup({ email, password: pending.password, creator_name: (state.account.name || "").trim(), code });
      pending.password = "";
      await signedIn();
      go("186:19500");
    } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  };
  const resendSignup = async () => {
    if (!DEMO) { try { await auth.signupCode(email); } catch (e) { setError((e as Error).message); return; } }
    go("189:17665");
  };
  const codeField = <label className="auth-field"><span>인증번호(필수)</span><input inputMode="numeric" maxLength={6} value={code} onChange={e => setCode(e.target.value.replace(/\D/g, ""))} autoComplete="one-time-code" aria-invalid={!!error} required /></label>;
  const field = (label: string, value: string, change: (v: string) => void, type = "text", autocomplete?: string) => <label className="auth-field"><span>{label}</span><input type={type} value={value} onChange={e => change(e.target.value)} autoComplete={autocomplete} aria-invalid={!!error || loginError} required /></label>;
  const wordmark = <img className="auth-wordmark" src="/assets/auth-wordmark.svg" alt="AX STUDIO" width="416" height="32" />;
  const notice = (title: string, text: string) => <div className="auth-notice"><p>{title}</p><p>{text}</p></div>;
  const loginLink = <button type="button" className="auth-link" onClick={() => go(LOGIN)}>로그인으로</button>;
  if (onboarding) return <div className="auth-page"><section className="auth-onboarding">{wordmark}<h1>작가님의 작업, 혼자서도 차근차근 준비해요.</h1><p>서비스 소개 · 창작자 현황 · 이용 목적을 간단히 살펴볼게요.</p><div className="auth-onboarding-notices">{notice("흩어진 정보를 모아요.", "사진·메모·제품 정보를 모아 다시 찾기 쉽게 정리해요.")}{notice("필요할 때 AI와 함께해요.", "AI가 제안하면 작가님이 확인하고 반영할 내용을 골라요.")}{notice("다음 할 일을 이어가요.", "제품·문서·일정·정산을 같은 프로젝트에서 관리해요.")}</div><button className="auth-primary" onClick={home}>내 작업 이야기 시작하기</button></section></div>;
  const title = signup ? "작가님의 작업 공간을 만들어요." : reset ? "비밀번호를 다시 설정할게요." : newPassword ? "새 비밀번호를 입력해 주세요." : updated ? "비밀번호를 변경했어요." : checkEmail ? "안내 메일을 확인해 주세요." : resent ? "인증 메일을 다시 보냈어요." : verify ? "이메일을 확인해 주세요." : loginError ? "로그인 정보를 확인해주세요." : "작업을 이어가세요.";
  const kind = signup ? "signup" : signin ? loginError ? "signin error" : "signin" : newPassword ? "new-password" : updated ? "updated" : reset ? "reset" : resent ? "resent" : verify ? "verify" : "check-email";
  return <div className="auth-page"><section className={`auth-card auth-${kind}`} aria-label={signup ? "회원가입" : signin ? "로그인" : "계정 인증"}>
    <aside className="auth-brand-panel"><img src="/assets/auth-wordmark-small.svg" alt="AX STUDIO" width="87" height="19" /><h1>당신의 작업이<br />자산으로 쌓이는 곳</h1><p>기획부터 판매 준비까지,<br />작가님의 작업을 함께 정리해요.</p></aside>
    <div className="auth-column"><div className="auth-content">{wordmark}<h2>{title}</h2>
      {signin && <><GoogleLogin notify={notify} done={() => signedIn().then(home)} /><div className="auth-divider"><span>또는 이메일로 로그인</span></div></>}
      {loginError && <div className="auth-notice auth-error-notice" role="alert"><p>{error || "이메일 또는 비밀번호를 확인해주세요."}</p><p>입력한 내용을 확인하고 다시 로그인해주세요.</p></div>}
      {(signin || signup || reset || newPassword) && <form noValidate onSubmit={submit}>
        <div className="auth-fields">
          {signup && field("이름(필수)", state.account.name || "", v => changeAccount("name", v), "text", "name")}
          {!DEMO && newPassword && codeField}
          {!newPassword && field(signup ? "이메일(필수)" : reset ? "가입한 이메일(필수)" : "이메일", state.account.email || "", v => changeAccount("email", v), "email", signin ? "username" : "email")}
          {!reset && field(newPassword ? "새 비밀번호(필수)" : signup ? "비밀번호(필수)" : "비밀번호", password, setPassword, "password", signin ? "current-password" : "new-password")}
          {(signup || newPassword) && field("비밀번호 확인(필수)", confirmation, setConfirmation, "password", "new-password")}
        </div>
        {signup && <label className="auth-agreement"><input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} />서비스 약관과 개인정보 처리 내용에 동의해요(필수)</label>}
        {!signin && error && <p className="auth-validation" role="alert">{error}</p>}
        <div className="auth-actions"><button className="auth-primary" type="submit" disabled={busy}>{busy ? "처리 중…" : newPassword ? "비밀번호 변경" : signup ? "가입하고 이메일 인증" : reset ? "안내 메일 받기" : loginError ? "다시 로그인" : "로그인"}</button>
          {signin ? <div className="auth-support">{!loginError && <button type="button" className="auth-link" onClick={() => go(SIGNUP)}>회원가입</button>}<button type="button" className="auth-link" onClick={() => go(RESET)}>비밀번호 재설정</button></div> : !newPassword && <div className="auth-support">{loginLink}</div>}
        </div></form>}
      {(verify || checkEmail || updated) && <>
        {!updated && notice(verify ? "인증 안내" : "비밀번호 재설정", verify ? `${state.account.email || "가입한 이메일"}으로 보낸 메일의 ${DEMO ? "인증 링크를" : "6자리 인증번호를"} 확인해 주세요.` : DEMO ? "받은 메일의 링크에서 새 비밀번호를 설정해 주세요." : "받은 메일의 6자리 인증번호로 새 비밀번호를 설정해 주세요.")}
        {!DEMO && verify && <div className="auth-fields">{codeField}</div>}
        {error && <p className="auth-validation" role="alert">{error}</p>}
        <div className="auth-actions"><button type="button" className="auth-primary" disabled={busy} onClick={() => updated ? go(LOGIN) : verify ? verifySignup() : DEMO ? notify("받은 메일의 비밀번호 재설정 링크를 확인해 주세요. 로컬 화면에서는 실제 메일을 발송하지 않아요.") : go("184:15650")}>{busy ? "처리 중…" : updated ? "로그인하기" : verify ? "인증 완료 후 시작" : DEMO ? "이메일 확인하기" : "인증번호 입력하기"}</button>
          {!updated && <div className="auth-support">{verify && !resent && <button type="button" className="auth-link" onClick={resendSignup}>인증 메일 다시 받기</button>}{loginLink}</div>}
        </div>
      </>}
    </div></div>
  </section></div>;
}

// Google 로그인: 서버 설정(GOOGLE_CLIENT_ID)이 있으면 Google 공식 버튼을 같은 자리에 겹쳐 둔다(팝업 방식).
const GSI_SRC = "https://accounts.google.com/gsi/client";
type Gsi = {
  initialize: (o: { client_id: string; ux_mode: string; callback: (r: { credential: string }) => void }) => void;
  renderButton: (el: HTMLElement, o: Record<string, unknown>) => void;
};
const gsi = () => (window as unknown as { google?: { accounts?: { id?: Gsi } } }).google?.accounts?.id;
let gsiScript: Promise<void> | null = null;
function loadGsi() {
  if (gsi()) return Promise.resolve();
  if (!gsiScript)
    gsiScript = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = GSI_SRC;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        gsiScript = null;
        reject(new Error("GSI_LOAD_FAILED"));
      };
      document.head.appendChild(script);
    });
  return gsiScript;
}
function GoogleLogin({ notify, done }: { notify: (s: string) => void; done: () => Promise<void> }) {
  const [clientId, setClientId] = useState<string | null>(DEMO ? "" : null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (DEMO) return;
    auth.googleConfig().then((c) => setClientId(c?.client_id || "")).catch(() => setClientId(""));
  }, []);
  useEffect(() => {
    if (!clientId || !box.current) return;
    let alive = true;
    loadGsi()
      .then(() => {
        const id = gsi();
        if (!alive || !box.current || !id) return;
        id.initialize({
          client_id: clientId,
          ux_mode: "popup",
          callback: ({ credential }) =>
            auth.google(credential).then(done).catch((e: Error) => notify(e.message || "Google 로그인에 실패했어요.")),
        });
        id.renderButton(box.current, { type: "standard", size: "large", text: "signin_with", locale: "ko", width: box.current.offsetWidth || 400 });
      })
      .catch(() => alive && notify("Google 로그인을 불러오지 못했어요. 잠시 후 다시 시도해 주세요."));
    return () => {
      alive = false;
    };
  }, [clientId]);
  return <div className="auth-google-wrap">
    <button type="button" className="auth-google" onClick={() => clientId === "" && notify(DEMO ? "예시 모드에서는 Google 로그인을 쓸 수 없어요." : "Google 로그인은 아직 설정되지 않았어요. 이메일로 로그인해 주세요.")}><img src="/assets/auth-google.svg" alt="" width="20" height="20" />Google로 로그인</button>
    {clientId ? <div ref={box} className="auth-google-gsi" aria-label="Google로 로그인" /> : null}
  </div>;
}
