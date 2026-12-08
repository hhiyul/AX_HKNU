import { DEMO, auth, signOut, downloadBackup, restoreBackup } from "./server";
import { useState, useRef, useEffect } from "react";
import { Button, Field, Modal } from "./components";
import { valueOf, type Store } from "./model";
import assets from "./settingsAssets.json";
export const SETTINGS_ROUTES = [
  "299:23402",
  "299:23479",
  "299:23560",
  "299:23645",
  "299:23718",
  "299:23791",
  "299:23864",
  "427:23965",
  "1240:128437",
];
export const isSettingsRoute = (id: string) => SETTINGS_ROUTES.includes(id);
const tabs = [
  ["general", "일반", "299:23560"],
  ["brand", "브랜드", "299:23645"],
  ["data", "데이터 관리", "299:23718"],
  ["security", "보안", "299:23791"],
  ["account", "계정", "299:23402"],
] as const;
export const defaultAvatar = assets.avatars[1];
function SettingRow({
  label,
  value,
  hint,
  action,
  onAction,
}: {
  label: string;
  value?: string;
  hint?: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="setting-row">
      <div className="setting-row-heading">
        <strong>{label}</strong>
        {value && <span>{value}</span>}
        {action && <Button onClick={onAction}>{action}</Button>}
      </div>
      {hint && <p>{hint}</p>}
    </div>
  );
}
export default function SettingsOverlay({
  screen,
  state,
  mutate,
  go,
  close,
  notify,
  editBrand,
}: {
  screen: string;
  state: Store;
  mutate: (f: (s: Store) => Store) => void;
  go: (id: string) => void;
  close: () => void;
  notify: (s: string) => void;
  editBrand: (basic?: boolean) => void;
}) {
  const current = tabs.find((t) => t[2] === screen) || tabs[4];
  const [name, setName] = useState(state.account.name || "");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [securityEdit, setSecurityEdit] = useState(false);
  const [securityError, setSecurityError] = useState("");
  const [backupBusy, setBackupBusy] = useState(false);
  const restoreInput = useRef<HTMLInputElement>(null);
  const accountView = current[0] === "account";
  const editing = screen === "427:23965";
  const avatarOpen = screen === "299:23864";
  const brand = state.brands.find((b) => b.id === state.activeBrandId);
  const email = state.account.email || "이메일 미등록";
  const avatar = state.account.avatar || defaultAvatar;
  const updateAccount = (k: string, v: string) =>
    mutate((s) => ({ ...s, account: { ...s.account, [k]: v } }));
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hasMore, setHasMore] = useState(false);
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const check = () =>
      setHasMore(el.scrollHeight - el.clientHeight - el.scrollTop > 8);
    el.scrollTop = 0;
    const frame = requestAnimationFrame(check);
    const observer = new ResizeObserver(check);
    observer.observe(el);
    for (const child of el.children) observer.observe(child);
    el.addEventListener("scroll", check);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      el.removeEventListener("scroll", check);
    };
  }, [screen, securityEdit]);
  const toggleNotification = (key: string) =>
    mutate((s) => {
      const off = s.account.notifications === "off" || s.account[key] === "off";
      const account = { ...s.account };
      if (account.notifications === "off")
        for (const k of [
          "scheduleNotifications",
          "overdueNotifications",
          "documentNotifications",
        ])
          account[k] = "off";
      return {
        ...s,
        account: { ...account, notifications: "on", [key]: off ? "on" : "off" },
      };
    });
  const navigate = (id: string) => {
    setSecurityEdit(false);
    go(id);
  };
  return (
    <>
      <Modal
        title="설정"
        onClose={close}
        className={`settings-dialog settings-${current[0]}`}
        hideHeader
      >
        <nav className="settings-nav" aria-label="설정 메뉴">
          <strong>설정</strong>
          {tabs.map(([key, label, id]) => (
            <button
              key={id}
              aria-current={current[0] === key ? "page" : undefined}
              onClick={() => navigate(id)}
            >
              <img src={assets[key]} alt="" />
              {label}
            </button>
          ))}
        </nav>
        <section className="settings-main">
          <header>
            <h2>{current[1]}</h2>
            <button className="icon-btn" aria-label="설정 닫기" onClick={close}>
              <img src={assets.close} alt="" />
            </button>
          </header>
          <div className="settings-scroll" ref={scrollRef}>
            {accountView ? (
              <>
                <div className="settings-profile">
                  <img
                    className="account-avatar"
                    src={avatar}
                    alt="현재 프로필 이미지"
                  />
                  <div>
                    <strong>{state.account.name || "작가"}</strong>
                    <p>작업실과 계정에서 함께 사용해요.</p>
                  </div>
                  <Button onClick={() => go("299:23864")}>이미지 변경</Button>
                </div>
                <section className="settings-personal">
                  <div className="settings-personal-heading">
                    <h3>{editing ? "개인정보 수정" : "개인정보"}</h3>
                    {!editing && (
                      <Button
                        onClick={() => {
                          setName(state.account.name || "");
                          go("427:23965");
                        }}
                      >
                        수정
                      </Button>
                    )}
                  </div>
                  {editing ? (
                    <>
                      <Field label="이름" value={name} onChange={setName} />
                      <div className="settings-email">
                        <span>이메일</span>
                        <p>{email}</p>
                      </div>
                      <div className="settings-edit-actions">
                        <Button onClick={() => go("299:23402")}>취소</Button>
                        <Button
                          primary
                          onClick={() => {
                            if (!name.trim()) {
                              notify("이름을 입력해 주세요.");
                              return;
                            }
                            updateAccount("name", name.trim());
                            go("299:23479");
                            notify("프로필을 저장했어요.");
                          }}
                        >
                          프로필 저장
                        </Button>
                      </div>
                    </>
                  ) : (
                    <>
                      <dl>
                        <div>
                          <dt>이름</dt>
                          <dd>{state.account.name || "작가"}</dd>
                        </div>
                        <div>
                          <dt>이메일</dt>
                          <dd>{email}</dd>
                        </div>
                      </dl>
                      <p className="settings-caption">
                        이메일은 로그인에 사용하는 정보예요.
                      </p>
                    </>
                  )}
                </section>
                {screen === "299:23479" && (
                  <p className="settings-saved" role="status">
                    ✓ 프로필을 저장했어요.
                  </p>
                )}
              </>
            ) : current[0] === "general" ? (
              <>
                <p>작업실의 기본 환경과 필요한 알림을 관리해요.</p>
                <h3>작업 환경</h3>
                <SettingRow
                  label="사용 언어"
                  value="한국어"
                  hint="작업실과 문서 작성 화면에 표시할 언어예요."
                />
                <div className="setting-row">
                  <div className="setting-row-heading">
                    <strong>화면 모드</strong>
                    <select
                      aria-label="화면 모드"
                      value={state.account.theme || "system"}
                      onChange={(e) => updateAccount("theme", e.target.value)}
                    >
                      <option value="light">밝게</option>
                      <option value="dark">어둡게</option>
                      <option value="system">기기 설정 따르기</option>
                    </select>
                  </div>
                  <p>어두운 화면은 밤에 작업할 때 눈이 덜 피로해요. 제품 사진은 흰 바탕 그대로 보여줘요.</p>
                </div>
                <SettingRow
                  label="시작 화면"
                  value="작업실 홈"
                  action="열기"
                  hint="브랜드 공통 작업과 최근 작업을 한곳에서 확인해요."
                  onAction={() => go("184:15300")}
                />
                <SettingRow
                  label="기본 일정 보기"
                  value="월간"
                  action="일정 열기"
                  hint="프로젝트의 할 일을 월간 캘린더에서 확인해요."
                  onAction={() => go("184:15681")}
                />
                <SettingRow
                  label="작업 저장"
                  value="자동 저장"
                  hint={
                    DEMO
                      ? "입력한 내용은 현재 브라우저에 자동으로 저장돼요."
                      : "입력한 내용은 내 계정에 자동으로 저장돼요."
                  }
                />
                <h3>알림</h3>
                {[
                  [
                    "scheduleNotifications",
                    "일정 시작·마감 알림",
                    "날짜가 정해진 할 일을 작업실 알림함에서 알려줘요.",
                  ],
                  [
                    "overdueNotifications",
                    "기한 지난 할 일 알림",
                    "끝내지 못한 할 일을 다시 확인할 수 있도록 알려줘요.",
                  ],
                  [
                    "documentNotifications",
                    "문서 검토 알림",
                    "확인이 필요한 문서와 AI 수정 제안을 알림함에서 모아봐요.",
                  ],
                ].map(([key, label, hint]) => (
                  <SettingRow
                    key={key}
                    label={label}
                    hint={hint}
                    action={
                      state.account.notifications === "off" ||
                      state.account[key] === "off"
                        ? "꺼짐"
                        : "켜짐"
                    }
                    onAction={() => toggleNotification(key)}
                  />
                ))}
                <SettingRow
                  label="알림함"
                  action="열기"
                  hint="완료된 작업과 확인할 소식을 한곳에서 살펴봐요."
                  onAction={() => go("179:40006")}
                />
              </>
            ) : current[0] === "brand" ? (
              <>
                <p>여러 프로젝트에서 함께 사용할 브랜드 정보를 관리해요.</p>
                <h3>현재 브랜드</h3>
                <SettingRow
                  label="브랜드 이름"
                  value={brand?.name || "브랜드 등록 전"}
                  hint="현재 작업실에서 선택한 브랜드예요."
                />
                <SettingRow
                  label="한 줄 소개"
                  hint={
                    valueOf(brand?.fields || {}, "한 줄 소개") ||
                    "아직 입력한 소개가 없어요."
                  }
                />
                <SettingRow
                  label="주요 작업 분야"
                  value={valueOf(brand?.fields || {}, "작업 분야") || "미입력"}
                  hint="브랜드에서 주로 만드는 제품과 작업 분야예요."
                />
                <h3>공통 정보와 프로젝트</h3>
                <SettingRow
                  label="브랜드 정보 사용 범위"
                  value="브랜드 공통"
                  hint="이 브랜드에 속한 프로젝트와 문서에서 함께 참고해요."
                />
                <SettingRow
                  label="브랜드 기본 정보"
                  action="수정"
                  hint="브랜드 이름·소개·작업 분야를 확인하고 수정해요."
                  onAction={() => editBrand(true)}
                />
                <SettingRow
                  label="브랜드 선택 정보"
                  action="보완하기"
                  hint="이야기·말투·로고·채널은 필요할 때 추가해요."
                  onAction={editBrand}
                />
                <SettingRow
                  label="프로젝트"
                  action="보기"
                  hint="브랜드에 속한 프로젝트를 선택하고 작업을 이어가요."
                  onAction={() => go("184:15416")}
                />
              </>
            ) : current[0] === "data" ? (
              <>
                <p>
                  자료의 저장 위치를 확인하고 필요한 관리 화면으로 이동해요.
                </p>
                <h3>저장 안내</h3>
                <SettingRow
                  label="저장 위치"
                  value={DEMO ? "현재 브라우저" : "내 계정(서버)"}
                  hint={
                    DEMO
                      ? "다른 기기나 브라우저에서는 저장한 내용이 보이지 않을 수 있어요."
                      : "로그인하면 다른 기기에서도 같은 작업을 이어갈 수 있어요."
                  }
                />
                <SettingRow
                  label="작업 저장"
                  value="자동 저장"
                  hint="작성한 정보는 해당 프로젝트와 문서에서 다시 확인할 수 있어요."
                />
                <h3>자료 관리</h3>
                {[
                  [
                    "제품과 사진",
                    "보기",
                    "등록한 제품 정보와 원본 사진을 함께 관리해요.",
                    "179:21632",
                  ],
                  [
                    "문서와 참고 자료",
                    "보기",
                    "작성한 문서와 연결된 파일·기록·거래처 정보를 찾아봐요.",
                    "179:27446",
                  ],
                  [
                    "프로젝트별 정보",
                    "보기",
                    "프로젝트를 골라 제품·사진·문서를 확인해요.",
                    "184:15416",
                  ],
                  [
                    "문서 내보내기",
                    "문서 선택",
                    "문서를 선택한 뒤 제공되는 형식으로 내보낼 수 있어요.",
                    "179:27446",
                  ],
                  [
                    "삭제한 일정",
                    "보기",
                    "삭제한 할 일을 확인하고 필요한 일정을 다시 가져와요.",
                    "184:16572",
                  ],
                ].map(([label, action, hint, id]) => (
                  <SettingRow
                    key={label}
                    {...{ label, action, hint }}
                    onAction={() => go(id)}
                  />
                ))}
                {!DEMO && (
                  <>
                    <h3>백업</h3>
                    <SettingRow
                      label="전체 백업"
                      action={backupBusy ? "만드는 중…" : "백업 받기"}
                      hint="브랜드·프로젝트·제품·문서·일정·정산·대화·파일을 zip 하나로 받아요."
                      onAction={() => {
                        if (backupBusy) return;
                        setBackupBusy(true);
                        downloadBackup()
                          .then(() => notify("백업 파일을 내려받았어요."))
                          .catch((e) => notify(e.message))
                          .finally(() => setBackupBusy(false));
                      }}
                    />
                    <SettingRow
                      label="백업 되살리기"
                      action={backupBusy ? "되살리는 중…" : "파일 선택"}
                      hint="지금 없는 자료만 넣어요. 이미 있는 자료는 덮어쓰지 않아요. 200MB까지."
                      onAction={() => !backupBusy && restoreInput.current?.click()}
                    />
                    <input
                      ref={restoreInput}
                      type="file"
                      accept=".zip,application/zip"
                      hidden
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = "";
                        if (!file) return;
                        setBackupBusy(true);
                        restoreBackup(file)
                          .then((r) => {
                            notify(
                              r.total_added
                                ? `자료 ${r.total_added}개를 되살렸어요. 화면을 다시 불러올게요.`
                                : "새로 넣을 자료가 없었어요.",
                            );
                            if (r.total_added) setTimeout(() => location.reload(), 1500);
                          })
                          .catch((err) => notify(err.message))
                          .finally(() => setBackupBusy(false));
                      }}
                    />
                  </>
                )}
              </>
            ) : (
              <>
                <p>로그인 정보와 작업실에서 사용하는 계정을 확인해요.</p>
                <h3>로그인 정보</h3>
                <SettingRow
                  label="로그인 방식"
                  value="이메일"
                  hint="이메일과 비밀번호로 작업실에 로그인해요."
                />
                <SettingRow
                  label="로그인한 계정"
                  value={email}
                  action="계정 보기"
                  hint="현재 계정의 프로필과 이름은 계정 메뉴에서 관리해요."
                  onAction={() => go("299:23402")}
                />
                <SettingRow
                  label="비밀번호"
                  action="재설정"
                  hint="비밀번호를 잊었거나 변경이 필요할 때 다시 설정해요."
                  onAction={() => setSecurityEdit(true)}
                />
                {securityEdit && (
                  <div className="settings-password">
                    <Field
                      label="새 비밀번호"
                      type="password"
                      value={password}
                      onChange={setPassword}
                    />
                    <Field
                      label="새 비밀번호 확인"
                      type="password"
                      value={confirm}
                      onChange={setConfirm}
                    />
                    {securityError && (
                      <p role="alert" className="error">
                        {securityError}
                      </p>
                    )}
                    <Button
                      primary
                      onClick={async () => {
                        if (password.length < 8) {
                          setSecurityError(
                            "비밀번호를 8자 이상 입력해 주세요.",
                          );
                          return;
                        }
                        if (password !== confirm) {
                          setSecurityError("비밀번호가 일치하지 않아요.");
                          return;
                        }
                        if (!DEMO) {
                          try {
                            await auth.changePassword(password);
                          } catch (e) {
                            setSecurityError((e as Error).message);
                            return;
                          }
                        } else {
                          const hash = await crypto.subtle.digest(
                            "SHA-256",
                            new TextEncoder().encode(password),
                          );
                          updateAccount(
                            "passwordHash",
                            Array.from(new Uint8Array(hash))
                              .map((v) => v.toString(16).padStart(2, "0"))
                              .join(""),
                          );
                        }
                        setSecurityEdit(false);
                        setPassword("");
                        setConfirm("");
                        setSecurityError("");
                        notify("비밀번호를 변경했어요.");
                      }}
                    >
                      비밀번호 변경
                    </Button>
                  </div>
                )}
                <h3>작업 데이터와 로그아웃</h3>
                <SettingRow
                  label="작업 데이터 안내"
                  action="확인"
                  hint="저장 위치와 자료 관리 방법은 데이터 관리에서 확인해요."
                  onAction={() => go("299:23718")}
                />
                <SettingRow
                  label="로그아웃"
                  action="로그아웃"
                  hint="현재 계정에서 나가요. 다시 사용하려면 로그인이 필요해요."
                  onAction={() => {
                    if (!DEMO) {
                      void signOut();
                      return;
                    }
                    updateAccount("loggedIn", "false");
                    go("184:15512");
                  }}
                />
              </>
            )}
          </div>
          {hasMore && (
            <button
              className="settings-scroll-hint"
              onClick={() =>
                scrollRef.current?.scrollBy({
                  top: scrollRef.current.clientHeight * 0.7,
                  behavior: "smooth",
                })
              }
            >
              아래 설정 더 보기 ↓
            </button>
          )}
        </section>
      </Modal>
      {avatarOpen && (
        <Modal
          title="프로필 이미지"
          className="settings-avatar-dialog"
          onClose={() => go("299:23402")}
        >
          <p>사용할 이미지를 선택하면 프로필에 바로 적용돼요.</p>
          <div className="settings-avatar-grid">
            {assets.avatars.slice(1).map((src, i) => (
              <button
                key={src}
                aria-label={
                  i === 0 ? "기본 프로필 이미지" : `프로필 이미지 ${i}`
                }
                aria-pressed={avatar === src}
                onClick={() => {
                  updateAccount("avatar", src);
                  go("299:23402");
                  notify("프로필 이미지를 변경했어요.");
                }}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        </Modal>
      )}
    </>
  );
}
