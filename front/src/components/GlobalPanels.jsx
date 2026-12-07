// GL / 설정(일반·브랜드·데이터 관리·보안·계정) 모달 · GL / 알림함(전체·안 읽음) 패널 · GL-LOGOUT
import { useState } from 'react'
import { go } from '../lib/router.js'
import { Avatar, Button, Icon, Modal } from './ui.jsx'
import { brand, user } from '../data/sample.js'

const TABS = [
  ['일반', 'settings'],
  ['브랜드', 'package'],
  ['데이터 관리', 'file-text'],
  ['보안', 'eye'],
  ['계정', null],
]

function SettingRow({ title, desc, value, action, onAction }) {
  return (
    <div className="setting-row">
      <div className="col g8 grow">
        <p className="t-14r">{title}</p>
        <p className="t-13r c-secondary">{desc}</p>
      </div>
      {value && (
        <p className="t-13r" style={{ maxWidth: 80, textAlign: 'right' }}>
          {value}
        </p>
      )}
      {action && (
        <Button variant="secondary" size="xs" onClick={onAction}>
          {action}
        </Button>
      )}
    </div>
  )
}

const SETTINGS = {
  일반: {
    desc: '작업실의 기본 환경과 필요한 알림을 관리해요.',
    groups: [
      [
        '작업 환경',
        [
          ['사용 언어', '작업실과 문서 작성 화면에 표시할 언어예요.', '한국어'],
          ['시작 화면', '브랜드 공통 작업과 최근 작업을 한곳에서 확인해요.', '작업실 홈', '열기', '/workspace'],
          ['기본 일정 보기', '프로젝트의 할 일을 월간 캘린더에서 확인해요.', '월간', '일정 열기', '/schedule'],
          ['작업 저장', '입력한 내용은 현재 브라우저에 자동으로 저장돼요.', '자동 저장'],
        ],
      ],
      [
        '알림',
        [
          ['일정·작업 알림', '오늘과 기한이 지난 할 일을 알림함에서 알려드려요.', '켜짐', '알림함', '/notifications'],
          ['문서 검토 알림', '검토할 문서와 원본 정보 변경을 알려드려요.', '켜짐'],
        ],
      ],
    ],
  },
  브랜드: {
    desc: '브랜드 공통 정보와 표현 기준을 관리해요.',
    groups: [
      [
        '브랜드 정보',
        [
          ['기본 정보', `${brand.name} · 장신구`, '', '수정', '/brand/basic'],
          ['이야기와 표현 기준', '작업 이야기·말투·로고·채널', '일부 입력', '수정', '/brand/extra'],
          ['새 브랜드', '다른 브랜드의 작업 공간을 만들어요.', '', '추가', '/brands/new'],
        ],
      ],
    ],
  },
  '데이터 관리': {
    desc: '제품·문서·참고 자료와 기록을 관리해요.',
    groups: [
      [
        '내 데이터',
        [
          ['참고 자료', '파일·기록·거래처 3개', '', '열기', '/docs/library'],
          ['문서 내려받기', '작성 완료한 문서를 Word·PDF로 내려받아요.', '', '문서 목록', '/docs'],
          ['지난 AI 대화', '프로젝트의 대화 8개', '', '열기', '/chat/all'],
        ],
      ],
    ],
  },
  보안: {
    desc: '로그인 정보와 접근을 관리해요.',
    groups: [
      [
        '로그인',
        [
          ['이메일', user.email, ''],
          ['비밀번호', '마지막 변경 · 2026.11.20', '', '변경', '/reset'],
          ['로그인 기기', '현재 브라우저에서 로그인 중이에요.', ''],
        ],
      ],
    ],
  },
}

export function SettingsModal({ onClose, initial = '일반' }) {
  const [tab, setTab] = useState(initial)
  const s = SETTINGS[tab]
  return (
    <Modal width={700} radius={12} onClose={onClose} style={{ padding: 0, flexDirection: 'row', gap: 0, height: 466, overflow: 'hidden' }}>
      <aside className="settings-nav">
        <p className="t-18sb" style={{ padding: '8px 10px 16px' }}>
          설정
        </p>
        {TABS.map(([t, icon]) => (
          <button key={t} type="button" className="settings-nav__item" aria-current={tab === t ? 'true' : undefined} onClick={() => (t === '계정' ? go('/account') : setTab(t))}>
            {icon ? <Icon name={icon} size={20} /> : <Avatar size={20} border={0} />}
            {t}
          </button>
        ))}
      </aside>
      <section className="settings-body scroll-y">
        <div className="row between">
          <h2 className="t-20sb">{tab}</h2>
          <button type="button" className="icon-btn" aria-label="닫기" onClick={onClose}>
            <Icon name="x" size={20} />
          </button>
        </div>
        <p className="t-13r">{s.desc}</p>
        {s.groups.map(([g, rows]) => (
          <div key={g} className="col">
            <p className="t-14sb" style={{ padding: '8px 0' }}>
              {g}
            </p>
            {rows.map(([t, d, v, a, to]) => (
              <SettingRow key={t} title={t} desc={d} value={v} action={a} onAction={() => go(to)} />
            ))}
          </div>
        ))}
      </section>
    </Modal>
  )
}

const NOTES = [
  { id: 1, title: '문서 초안이 준비됐어요.', body: '작성 중이던 상품 소개 초안을 확인하고 다듬어보세요.', when: '방금 전', to: '/docs/edit/funding' },
  { id: 2, title: '제품 정보를 확인해주세요.', body: '제품의 옵션·가격 정보를 확인할 수 있어요.', when: '오늘', to: '/products/bracelet' },
  { id: 3, title: '검토할 작업이 있어요.', body: 'AI가 정리한 내용을 확인하고 작업에 반영해보세요.', when: '오늘', to: '/docs/review/funding' },
]

export function NotificationsDrawer({ onClose }) {
  const [tab, setTab] = useState('전체')
  const [read, setRead] = useState([])
  const unread = NOTES.filter((n) => !read.includes(n.id))
  const rows = tab === '전체' ? NOTES : unread
  return (
    <div className="drawer-backdrop" style={{ background: 'rgba(0,0,0,0.4)' }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="drawer" style={{ width: 499 }} role="dialog" aria-label="알림함">
        <div className="row g12">
          <h2 className="t-20sb grow">알림함</h2>
          <span className="t-14sb c-brand">{unread.length}</span>
          <button type="button" className="icon-btn" aria-label="닫기" onClick={onClose}>
            <Icon name="x" size={20} />
          </button>
        </div>
        <div className="row g8" style={{ paddingBottom: 12, borderBottom: '1px solid var(--ax-border-subtle)' }}>
          {['전체', '안 읽음'].map((t) => (
            <button key={t} type="button" className="btn btn--text btn--xs" style={{ color: tab === t ? 'var(--ax-button-fg-accent)' : undefined }} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
          <div className="grow" />
          <Button variant="text" size="xs" onClick={() => setRead(NOTES.map((n) => n.id))}>
            모두 읽음
          </Button>
        </div>
        {rows.length === 0 ? (
          <div className="col g8 icenter" style={{ padding: '48px 0' }}>
            <p className="t-16sb">새 알림이 없어요.</p>
            <p className="t-13r c-secondary">확인할 일이 생기면 여기에서 알려드려요.</p>
          </div>
        ) : (
          rows.map((n) => (
            <button
              key={n.id}
              type="button"
              className="note"
              data-read={read.includes(n.id) || undefined}
              onClick={() => {
                setRead((r) => [...r, n.id])
                go(n.to)
              }}
            >
              <span className="row g8 t-16sb">
                {!read.includes(n.id) && <span className="note__dot" />}
                {n.title}
              </span>
              <span className="t-13r c-secondary">{n.body}</span>
              <span className="t-12r c-placeholder">{n.when}</span>
            </button>
          ))
        )}
      </aside>
    </div>
  )
}

export function LogoutDialog({ onClose }) {
  return (
    <Modal width={480} radius={8} onClose={onClose}>
      <h2 className="t-24sb">로그아웃할까요?</h2>
      <p className="t-16r">입력한 내용은 저장돼 있어요. 다시 로그인하면 작업을 이어갈 수 있어요.</p>
      <div className="row g12" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={onClose}>
          취소
        </Button>
        <Button onClick={() => go('/login')}>로그아웃</Button>
      </div>
    </Modal>
  )
}
