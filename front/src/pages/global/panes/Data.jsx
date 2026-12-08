// 설정 · 데이터 관리 (Figma 'GL / 데이터 관리'). 아래 '시연 도구'는 Figma에 없는 시연용 기능이다.
import { api as callApi, BASE } from '../../../api/client.js'
import { go } from '../../../lib/router.js'
import { getState, MODE, resetDemo, update, useStore } from '../../../data/store.js'
import { reloadAll } from '../../../data/sync.js'
import { applyTheme } from '../../../lib/theme.js'
import { confirmDialog, toast } from '../../../ui/overlay.jsx'
import { Act, Row, Sec, SwitchRow } from '../parts.jsx'

function download() {
  const strip = (v) => JSON.parse(JSON.stringify(v, (k, x) => (k.startsWith('_') ? undefined : x)))
  const blob = new Blob([JSON.stringify(strip(getState()), null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `ax-studio-${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  toast('작업 데이터를 내려받았어요.')
}

async function backToDemo() {
  const ok = await confirmDialog({
    title: '예시 데이터로 되돌릴까요?',
    body: '온결 공방 예시 계정의 처음 상태로 돌아가요. 지금까지 이 브라우저에서 바꾼 내용은 모두 사라져요.',
    confirm: '되돌리기',
    danger: true,
  })
  if (!ok) return
  resetDemo()
  // 예시 데이터는 로그아웃 상태로 시작하므로 지금 계정은 그대로 로그인해 둔다
  update((d) => {
    d.session = { ...d.session, signedIn: true }
  })
  applyTheme(getState().settings?.theme || 'system')
  toast('예시 데이터로 되돌렸어요.')
}

async function reload() {
  try {
    await reloadAll()
    applyTheme(getState().settings?.theme || 'system')
    toast('서버에서 다시 불러왔어요.')
  } catch (e) {
    toast(e.message || '다시 불러오지 못했어요.', { tone: 'error' })
  }
}

// 전체 작업 백업(backend/app/routers/backup.py): 자료와 올린 파일을 zip 하나로. 로그인 쿠키로 바로 내려받는다.
function downloadBackup() {
  const a = document.createElement('a')
  a.href = `${BASE}/backup`
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
  toast('전체 백업을 내려받기 시작했어요. 파일이 많으면 조금 걸려요.')
}

function pickBackup() {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.zip,application/zip'
  input.onchange = async () => {
    const file = input.files?.[0]
    if (!file) return
    if (file.size > 200 * 1024 * 1024) {
      toast('백업 파일이 너무 커요. 200MB까지 올릴 수 있어요.', { tone: 'error' })
      return
    }
    const ok = await confirmDialog({
      title: '백업에서 되살릴까요?',
      body: '백업에 있고 지금 계정에 없는 자료만 다시 넣어요. 이미 있는 자료는 덮어쓰지 않아요.',
      confirm: '되살리기',
    })
    if (!ok) return
    const form = new FormData()
    form.append('file', file)
    try {
      const res = await callApi('/backup/restore', { method: 'POST', body: form })
      await reloadAll()
      toast(res.total_added ? `자료 ${res.total_added}개를 되살렸어요.` : '되살릴 자료가 없었어요. 모두 이미 있어요.')
    } catch (e) {
      toast(e.message || '백업에서 되살리지 못했어요.', { tone: 'error' })
    }
  }
  input.click()
}

export default function Data() {
  const failNext = useStore((s) => !!s.demo?.failNext)
  const pending = useStore((s) => s.sync?.pending)
  const api = MODE === 'api'
  return (
    <div className="gl-set__scroll">
      <div className="gl-pane">
        <p className="gl-desc">자료의 저장 위치를 확인하고 필요한 관리 화면으로 이동해요.</p>
        <Sec>저장 안내</Sec>
        {api ? (
          <>
            <Row label="저장 위치" value="내 계정" desc="로그인한 계정에 저장돼요. 다른 기기에서 로그인해도 같은 내용이 보여요." />
            <Row label="작업 저장" value={pending ? '저장 중…' : '자동 저장'} desc="바꾼 내용은 바로 계정에 저장돼요. 저장하지 못하면 화면 아래에 안내가 떠요.">
              <Act onClick={reload}>다시 불러오기</Act>
            </Row>
          </>
        ) : (
          <>
            <Row label="저장 위치" value="현재 브라우저" desc="다른 기기나 브라우저에서는 저장한 내용이 보이지 않을 수 있어요." />
            <Row label="작업 저장" value="자동 저장" desc="작성한 정보는 해당 프로젝트와 문서에서 다시 확인할 수 있어요." />
          </>
        )}
        <Sec>자료 관리</Sec>
        <Row label="제품과 사진" desc="등록한 제품 정보와 원본 사진을 함께 관리해요.">
          <Act onClick={() => go('/products')}>보기</Act>
        </Row>
        <Row label="문서와 참고 자료" desc="작성한 문서와 연결된 파일·기록·거래처 정보를 찾아봐요.">
          <Act onClick={() => go('/docs/refs')}>보기</Act>
        </Row>
        <Row label="프로젝트별 정보" desc="프로젝트를 골라 제품·사진·문서를 확인해요.">
          <Act onClick={() => go('/projects')}>보기</Act>
        </Row>
        <Row label="문서 내보내기" desc="문서를 선택한 뒤 제공되는 형식으로 내보낼 수 있어요.">
          <Act onClick={() => go('/docs')}>문서 선택</Act>
        </Row>
        <Row label="삭제한 일정" desc="삭제한 할 일을 확인하고 필요한 일정을 다시 가져와요.">
          <Act onClick={() => go('/schedule/trash')}>보기</Act>
        </Row>
        {api && (
          <>
            <Sec>백업</Sec>
            <Row label="전체 백업" desc="브랜드·프로젝트·제품·문서·일정·정산·대화와 올린 파일을 zip 파일 하나로 내려받아요.">
              <Act onClick={downloadBackup}>내려받기</Act>
            </Row>
            <Row label="백업에서 되살리기" desc="내려받은 백업 zip을 올리면 지금 없는 자료만 다시 넣어요. 있는 자료는 그대로 둬요.">
              <Act onClick={pickBackup}>백업 올리기</Act>
            </Row>
          </>
        )}
        {/* 시연 도구는 예시(demo) 방식에서만. 실제 계정은 위의 전체 백업을 쓴다. */}
        {!api && (
          <>
            <Sec>시연 도구</Sec>
            <Row label="작업 데이터 내보내기" desc="이 브라우저에 저장된 작업 정보를 JSON 파일 하나로 내려받아요.">
              <Act onClick={download}>내려받기</Act>
            </Row>
            <Row label="예시 데이터" desc="온결 공방 예시 계정의 처음 상태로 되돌려요. 바꾼 내용은 사라져요.">
              <Act onClick={backToDemo}>예시 데이터로 되돌리기</Act>
            </Row>
            <SwitchRow
              title="다음 저장 한 번 실패시키기"
              desc="시연용이에요. 켜 두면 다음 저장 한 번이 실패해서, 저장하지 못했을 때의 안내와 다시 시도 화면을 미리 볼 수 있어요."
              on={failNext}
              onChange={(v) =>
                update((d) => {
                  d.demo = { ...(d.demo || {}), failNext: v }
                })
              }
            />
          </>
        )}
      </div>
    </div>
  )
}
