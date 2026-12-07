// DOC-15 수정안 비교 · DOC-17 이미지 편집 · DOC-18~26 검토 · DOC-29~31 미리보기·내려받기
import { useState } from 'react'
import { go } from '../lib/router.js'
import { AppShell, Page } from '../components/Shell.jsx'
import { Button, Modal, ModalHead, Toast } from '../components/ui.jsx'
import { DOCS } from './Docs.jsx'
import productPhoto from '../assets/img/product-bracelet.jpg'

/* DOC-15 기존 글과 수정안 비교 */
export function CompareDialog({ onClose, onApply }) {
  return (
    <Modal width={750} radius={8} onClose={onClose}>
      <ModalHead title="기존 글과 수정안을 비교하세요." onClose={onClose}>
        F01 프로젝트 소개
      </ModalHead>
      <div className="row-top g24">
        <div className="card card--r8 grow" style={{ minHeight: 140, gap: 12, padding: 18 }}>
          <p className="t-16sb">현재 작성 상태</p>
          <p className="t-13r">
            아직 작성한 소개글이 없어요.
            <br />
            AI 제안을 확인하고 첫 소개글로 반영할 수 있어요.
          </p>
        </div>
        <div className="card card--r8 grow" style={{ minHeight: 140, gap: 12, padding: 18 }}>
          <p className="t-16sb">AI 수정안</p>
          <p className="t-13r">칠보의 색을 일상의 장신구로 전하는 팔찌와 목걸이를 소개합니다. 이번 펀딩에서는 제품 구성과 제작·판매 과정을 확인하고 고객 반응을 다음 작업에 활용하려 합니다.</p>
        </div>
      </div>
      <div className="row g16">
        <p className="t-13r grow">반영 후 직접 수정·저장·검토할 수 있어요.</p>
        <Button variant="text" size="sm" onClick={onClose}>
          취소
        </Button>
        <Button size="sm" onClick={onApply}>
          확인하고 반영
        </Button>
      </div>
    </Modal>
  )
}

/* DOC-17 이미지 편집 */
const ADJUST = ['노출', '대비', '채도', '온도', '색조', '하이라이트', '그림자', '명도']

export function ImageEditDialog({ onClose, onApply }) {
  const [tab, setTab] = useState('보정')
  const [ratio, setRatio] = useState('원본 비율')
  const [rot, setRot] = useState(0)
  const [vals, setVals] = useState(Object.fromEntries(ADJUST.map((k) => [k, 0])))
  const [filter, setFilter] = useState('원본')
  const css = `brightness(${1 + vals['노출'] / 100 + vals['명도'] / 200}) contrast(${1 + vals['대비'] / 100}) saturate(${1 + vals['채도'] / 100}) hue-rotate(${vals['색조']}deg) ${filter === '흑백' ? 'grayscale(1)' : ''} ${filter === '따뜻한' ? 'sepia(.25)' : ''}`
  return (
    <Modal width={650} radius={8} onClose={onClose}>
      <ModalHead title="이미지 편집" onClose={onClose} />
      <div className="row-top g16">
        <div className="col g12" style={{ width: 352 }}>
          <div className="img-edit__stage" style={{ aspectRatio: ratio === '1:1' ? '1 / 1' : ratio === '4:3' ? '4 / 3' : '352 / 243' }}>
            <img src={productPhoto} alt="선택한 제품 사진" style={{ filter: css, transform: `rotate(${rot}deg)` }} />
          </div>
          <div className="row g8">
            <Button variant="secondary" size="sm">
              자르기
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setRot((r) => r - 90)}>
              왼쪽 90°
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setRot((r) => r + 90)}>
              오른쪽 90°
            </Button>
          </div>
          <div className="row g8">
            {['원본 비율', '1:1', '4:3'].map((r) => (
              <button key={r} type="button" className="chip chip--sm" aria-pressed={ratio === r} onClick={() => setRatio(r)}>
                {r}
              </button>
            ))}
          </div>
        </div>
        <div className="col g8 grow">
          <div className="row g8">
            {['보정', '필터'].map((t) => (
              <button key={t} type="button" className="btn btn--text btn--xs" style={{ color: tab === t ? 'var(--ax-button-fg-accent)' : undefined }} onClick={() => setTab(t)}>
                {t}
              </button>
            ))}
          </div>
          {ADJUST.map((k) => (
            <label key={k} className="row g12 t-13r" style={{ height: 32 }}>
              <span style={{ width: 64 }}>{k}</span>
              <input type="range" min={-50} max={50} value={vals[k]} onChange={(e) => setVals((v) => ({ ...v, [k]: Number(e.target.value) }))} className="grow range" />
              <span style={{ width: 24 }}>{vals[k]}</span>
            </label>
          ))}
          <div className="row g8">
            {['원본', '따뜻한', '흑백'].map((f) => (
              <button key={f} type="button" className="btn btn--text btn--xs" style={{ color: filter === f ? 'var(--ax-button-fg-accent)' : undefined }} onClick={() => setFilter(f)}>
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="row g12">
        <p className="t-13r grow">원본은 보관하고 문서에 사용할 편집본을 적용해요.</p>
        <Button variant="secondary" size="sm" onClick={() => setVals(Object.fromEntries(ADJUST.map((k) => [k, 0])))}>
          초기화
        </Button>
        <Button variant="text" size="sm" onClick={onClose}>
          취소
        </Button>
        <Button size="sm" onClick={onApply}>
          편집본 적용
        </Button>
      </div>
    </Modal>
  )
}

/* DOC-18 · 22~26 검토 */
const REVIEW_ITEMS = [
  ['F01 · 프로젝트 소개', '제품 소개글을 확인해주세요.', '', true],
  ['F02 · 제품 특징', '원본 제품 정보가 변경됐어요.', '원본 변경', false],
  ['F03 · 제작 배경', '제작 의도를 확인해주세요.', '', false],
  ['F04 · 리워드 구성', '리워드 구성에 입력할 내용이 남아 있어요.', '필수 항목 누락', true],
  ['F05 · 프로젝트 예산', '산출 근거를 확인해주세요.', '', true],
  ['F06 · 제작·배송 계획', '포장·발송 일정을 확인해주세요.', '미확정 정보', null],
  ['F07 · 이미지·참고 자료', '이미지 설명을 확인해주세요.', '', true],
  ['F08 · 위험·후원자 안내', '대응 방법을 확인해주세요.', '', true],
]

export function DocReview({ id, query }) {
  const d = DOCS[id] || DOCS.funding
  const [done, setDone] = useState(REVIEW_ITEMS.map((r) => r[3] === false))
  const [summary, setSummary] = useState(query.summary !== '0')
  const count = done.filter(Boolean).length
  const ready = count >= REVIEW_ITEMS.length - 1
  const overlay = summary && (
    <Modal width={562} radius={8} onClose={() => setSummary(false)}>
      <ModalHead title="검토할 내용을 확인하세요" onClose={() => setSummary(false)}>
        {`${d.title} · ${count}/8 항목 확인 완료`}
      </ModalHead>
      {[
        ['필수 항목 누락', '리워드 구성과 제작·배송 계획에 입력할 내용이 남아 있어요.'],
        ['원본 제품 정보 변경', '제품의 판매가가 변경됐어요. 기존 문서와 비교하고 직접 반영해주세요.'],
        ['미확정 정보', '제작 일정을 확인한 뒤 확정된 내용으로 작성해주세요.'],
      ].map(([t, b]) => (
        <div key={t} className="card card--r8" style={{ padding: 18, gap: 12 }}>
          <p className="t-16sb">{t}</p>
          <p className="t-13r">{b}</p>
        </div>
      ))}
      <p className="t-13r">모든 작성 항목과 검토 결과를 직접 확인해야 문서를 완료할 수 있어요.</p>
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <Button size="sm" onClick={() => setSummary(false)}>
          문서로 돌아가기
        </Button>
      </div>
    </Modal>
  )
  return (
    <AppShell scope="project" active="docs" overlay={overlay}>
      <Page
        title="검토할 항목을 직접 확인하세요."
        sub={`${d.title} · 작성한 내용과 근거를 확인해주세요.`}
        footerSurface
        footer={
          <>
            <p className="t-14r grow">{ready ? '모든 항목을 확인했어요. 문서를 완료할 수 있어요.' : '확인할 정보가 남아 있어 완료할 수 없어요.'}</p>
            <Button variant="secondary" onClick={() => go(`/docs/edit/${id}`)}>
              작성 화면으로
            </Button>
            {ready ? <Button onClick={() => go(`/docs/preview/${id}`)}>작성 완료</Button> : <Button onClick={() => go('/schedule')}>검토 완료 후 할 일 정리</Button>}
          </>
        }
      >
        <div className="row g16">
          {[
            [`직접 확인 ${count}/8`, '남은 항목을 확인해주세요.'],
            ['미확정 정보 1개', '확정된 내용으로 작성해야 해요.'],
            ['문서 상태', ready ? '작성 완료 가능' : '아직 작성 중'],
          ].map(([t, b]) => (
            <div key={t} className="metric">
              <p className="t-18sb">{t}</p>
              <p className="t-14r">{b}</p>
            </div>
          ))}
        </div>
        <div className="col">
          {REVIEW_ITEMS.map(([t, b, tag, initial], i) => (
            <div key={t} className="review-row">
              <div className="col g8 grow">
                <p className="t-18sb">{t}</p>
                <p className="t-14r">{b}</p>
              </div>
              <p className="t-14r" style={{ width: 120 }}>
                {tag}
              </p>
              <Button variant="secondary" size="sm" onClick={() => go(`/docs/edit/${id}`)}>
                항목 보기
              </Button>
              {initial === null ? (
                <Button variant="secondary" size="sm" disabled>
                  정보 확인 필요
                </Button>
              ) : (
                <Button variant="secondary" size="sm" style={{ width: 96 }} onClick={() => setDone((a) => a.map((x, j) => (j === i ? !x : x)))}>
                  {done[i] ? '확인 해제' : '확인했어요'}
                </Button>
              )}
            </div>
          ))}
        </div>
      </Page>
    </AppShell>
  )
}

/* DOC-29 · 30 · 31 미리보기·내려받기 */
export function DocPreview({ id }) {
  const d = DOCS[id] || DOCS.funding
  const [fmt, setFmt] = useState('Word')
  const [toast, setToast] = useState(null)
  const plan = id === 'project-plan' || id === 'brand-plan'
  return (
    <AppShell scope="project" active="docs">
      <div className="work-scroll" style={{ alignItems: 'flex-start', padding: '32px 0 32px 270px' }}>
        <div className="col g12" style={{ width: 1080 }}>
          <h1 className="t-30b">완성한 문서를 확인하고 내려받으세요.</h1>
          <p className="t-14r">제공 양식의 표·항목 순서·페이지 구성을 유지한 Word·PDF로 활용하세요.</p>
        </div>
        <div className="row-top g32" style={{ marginTop: 24 }}>
          <article className="preview-paper">
            <p className="t-18sb">{plan ? '사업계획서' : '펀딩 상세페이지'}</p>
            <p className="t-20sb">{d.title}</p>
            <p className="t-13r">작성·검토 완료본</p>
            <span className="hr" />
            <p className="t-18sb">{plan ? '사업 개요' : '프로젝트 소개'}</p>
            <p className="t-14r">칠보 컬러 팔찌와 미니 목걸이의 특징, 리워드와 제작·배송 계획을 정리합니다.</p>
            <div className="row-top g16">
              {[0, 1].map((i) => (
                <div key={i} className="col g8 grow">
                  <img src={productPhoto} alt="" style={{ width: '100%', height: 252, objectFit: 'cover', borderRadius: 12 }} />
                  <p className="t-13r">본문 이미지</p>
                </div>
              ))}
            </div>
            <p className="t-18sb">{plan ? '수익·비용 가정' : '리워드 구성'}</p>
            <div className="row between t-13r" style={{ padding: '12px 16px', background: 'var(--ax-bg-subtle)' }}>
              <span>항목</span>
              <span style={{ width: 160 }}>금액</span>
            </div>
            <div className="row between t-14r" style={{ padding: '12px 0', borderBottom: '1px solid var(--ax-border-subtle)' }}>
              <span>{plan ? '예상 매출 · 100개' : '팔찌 2개 + 목걸이 1개'}</span>
              <span>{plan ? '3,000,000원' : '99,000원'}</span>
            </div>
            <p className="t-14r">제작 → 검수 → 포장·발송 / 확인한 일정과 후원자 안내를 함께 정리합니다.</p>
          </article>
          <aside className="col g16" style={{ width: 272 }}>
            <div className="card" style={{ padding: 24, gap: 12 }}>
              <p className="t-16sb">파일 형식</p>
              {['Word', 'PDF'].map((f) => (
                <div key={f}>
                  <button type="button" className="chip chip--sm" aria-pressed={fmt === f} onClick={() => setFmt(f)}>
                    {f === 'Word' ? 'Word · 수정 가능' : 'PDF'}
                  </button>
                </div>
              ))}
              <div>
                <Button variant="secondary" size="sm" onClick={() => setToast('Word 파일을 준비했어요.')}>
                  Word 내려받기
                </Button>
              </div>
              <div>
                <Button variant="secondary" size="sm" onClick={() => setToast('PDF 파일을 준비했어요.')}>
                  PDF 내려받기
                </Button>
              </div>
              <p className="t-13r">모든 항목 작성·검토 완료</p>
            </div>
            <div className="card" style={{ padding: 24, gap: 12 }}>
              <p className="t-16sb">문서와 실행 상태</p>
              <p className="t-13r">남은 할 일은 일정에서 계속 관리해요.</p>
              <div>
                <Button variant="secondary" size="sm" onClick={() => go('/docs')}>
                  문서 목록
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>
      {toast && <Toast onDone={() => setToast(null)}>{toast}</Toast>}
    </AppShell>
  )
}
