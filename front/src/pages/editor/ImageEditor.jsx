// 문서 이미지 편집 (Figma DOC-17 · HF / IMAGE EDITOR / STATES): 보정 · 세부 보정 · 필터 · 자르기·회전
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { Button } from '../../ui/kit.jsx'
import { ADJUST, ADVANCED, imageStyle, imageFilter, ratioCss } from './lib.js'
import { Help } from './dialogs.jsx'

const BLANK = { exposure: 0, contrast: 0, saturation: 0, temperature: 0, highlight: 0, shadow: 0, hue: 0, lightness: 0, filter: 'none', ratio: 'none', rotate: 0 }
const FILTERS = [
  { v: 'none', label: '원본' },
  { v: 'warm', label: '따뜻한' },
  { v: 'mono', label: '흑백' },
]
const RATIOS = [
  { v: 'none', label: '원본' },
  { v: '1:1', label: '1:1' },
  { v: '4:3', label: '4:3' },
]
const sign = (n) => (n > 0 ? `+${n}` : String(n))

function Slider({ label, value, onChange }) {
  return (
    <div className="ie-adj">
      <div className="ie-adj__top">
        <label className="t-16r" htmlFor={`ie-${label}`}>
          {label}
        </label>
        <span className="ie-adj__val t-14r">{sign(value)}</span>
      </div>
      <input
        id={`ie-${label}`}
        type="range"
        min={-100}
        max={100}
        value={value}
        className="ie-range"
        style={{ '--p': `${(value + 100) / 2}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  )
}

export default function ImageEditor({ image, subtitle, onClose, onApply }) {
  const [e, setE] = useState({ ...BLANK, ...(image.edit || {}) })
  const [tab, setTab] = useState('adjust')
  const [advanced, setAdvanced] = useState(false)
  const [orig, setOrig] = useState(false)
  const set = (k, v) => setE((x) => ({ ...x, [k]: v }))
  useEffect(() => {
    const h = (ev) => ev.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])

  const shown = orig ? BLANK : e
  const note = tab === 'crop' ? '선택한 비율로 문서에 적용돼요.' : tab === 'filter' && e.filter !== 'none' ? `${FILTERS.find((f) => f.v === e.filter).label} 필터 미리보기` : '편집 미리보기'

  return createPortal(
    <div className="hf-dim" onMouseDown={(ev) => ev.target === ev.currentTarget && onClose()}>
      <div className="ie" role="dialog" aria-modal="true" aria-labelledby="ie-title">
        <header className="ie-head">
          <div className="ie-head__id">
            <div className="ed-row8 ed-row8--c">
              <h2 id="ie-title" className="t-24s">
                이미지 편집
              </h2>
              <Help label="이미지 편집" title="편집본 적용" body="원본은 보관하고, 문서에 사용할 편집본만 적용해요." />
            </div>
            <p className="t-14r c-secondary">{subtitle}</p>
          </div>
          <button type="button" className="hf-icon-btn" aria-label="닫기" onClick={onClose}>
            <X size={20} aria-hidden />
          </button>
        </header>
        <div className="ie-body">
          <div className="ie-preview">
            <div className="ie-stage">
              <div className="ie-photo" style={{ aspectRatio: ratioCss(shown.ratio) }}>
                <img src={image.original || image.src} alt="편집 미리보기" style={imageStyle(shown)} />
              </div>
            </div>
            <div className="ie-toolbar">
              <span className="t-14r c-secondary">{orig ? '원본 이미지' : note}</span>
              <Button
                size="sm"
                className="ie-small"
                selected={orig}
                onMouseDown={() => setOrig(true)}
                onMouseUp={() => setOrig(false)}
                onMouseLeave={() => setOrig(false)}
                onKeyDown={(ev) => ev.key === ' ' && setOrig(true)}
                onKeyUp={() => setOrig(false)}
              >
                원본 보기
              </Button>
            </div>
          </div>
          <div className="ie-controls">
            <div className="ie-tabs" role="tablist" aria-label="편집 방식">
              {[
                ['adjust', '보정'],
                ['filter', '필터'],
                ['crop', '자르기'],
              ].map(([v, l]) => (
                <button key={v} type="button" role="tab" aria-selected={tab === v} className={`ie-tab ${tab === v ? 'is-on' : ''}`} onClick={() => setTab(v)}>
                  {l}
                </button>
              ))}
            </div>
            {tab === 'adjust' && (
              <>
                <p className="t-16s">{advanced ? '세부 보정' : '빛과 색감'}</p>
                <div className="ie-group">
                  {(advanced ? ADVANCED : ADJUST).map((a) => (
                    <Slider key={a.key} label={a.label} value={e[a.key]} onChange={(v) => set(a.key, v)} />
                  ))}
                </div>
                <button type="button" className="ie-more" onClick={() => setAdvanced((v) => !v)}>
                  {advanced ? '기본 보정으로' : '세부 보정 보기'}
                </button>
              </>
            )}
            {tab === 'filter' && (
              <>
                <p className="t-16s">사진 분위기</p>
                <div className="ie-filters">
                  {FILTERS.map((f) => (
                    <button key={f.v} type="button" aria-pressed={e.filter === f.v} className={`ie-filter ${e.filter === f.v ? 'is-on' : ''}`} onClick={() => set('filter', f.v)}>
                      <img src={image.original || image.src} alt="" style={{ filter: imageFilter({ filter: f.v }) }} />
                      <span className="t-14r">{f.label}</span>
                    </button>
                  ))}
                </div>
                <p className="t-14r c-secondary">제품의 실제 색과 차이가 크지 않은지 확인해 주세요.</p>
              </>
            )}
            {tab === 'crop' && (
              <>
                <p className="t-16s">화면 비율</p>
                <div className="ie-opts">
                  {RATIOS.map((r) => (
                    <button key={r.v} type="button" aria-pressed={e.ratio === r.v} className={`ie-opt ${e.ratio === r.v ? 'is-on' : ''}`} onClick={() => set('ratio', r.v)}>
                      {r.label}
                    </button>
                  ))}
                </div>
                <p className="t-14r c-secondary">문서에 사용할 비율을 선택하세요.</p>
                <p className="t-16s">사진 회전</p>
                <div className="ie-opts ie-opts--2">
                  <Button size="md" onClick={() => set('rotate', (e.rotate - 90) % 360)}>
                    왼쪽 90°
                  </Button>
                  <Button size="md" onClick={() => set('rotate', (e.rotate + 90) % 360)}>
                    오른쪽 90°
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
        <footer className="ie-foot">
          <Button variant="ghost" onClick={() => setE({ ...BLANK })}>
            초기화
          </Button>
          <span className="ie-foot__space" />
          <Button onClick={onClose}>취소</Button>
          <Button variant="primary" className="ie-apply" onClick={() => onApply(e)}>
            편집본 적용
          </Button>
        </footer>
      </div>
    </div>,
    document.body,
  )
}
