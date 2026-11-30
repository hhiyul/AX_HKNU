// 12 문서 이미지 편집: HF-DOC-17 기본 · 자르기 · 회전 · 따뜻한 필터 · 흑백
// 원본은 보관하고, 문서에 쓸 편집값만 저장한다(백엔드 /docs/{id}/images). 미리보기는 CSS filter/transform으로 보여준다.
import { useState } from 'react'
import { Button, Choice, Dialog } from './ui.jsx'

const SLIDERS = ['노출', '대비', '채도', '온도', '색조', '하이라이트', '그림자', '명도']
const PRESETS = {
  원본: {},
  따뜻한: { 온도: 40, 채도: 10 },
  흑백: { 채도: -100 },
}

// 저장한 편집값을 이미지에 입히는 스타일(문서 화면·미리보기에서 함께 쓴다)
export function editStyle(edit = {}) {
  const v = { ...Object.fromEntries(SLIDERS.map((s) => [s, 0])), ...(PRESETS[edit.preset] || {}), ...(edit.values || {}) }
  return {
    filter: filterOf(v),
    transform: `rotate(${edit.rotate || 0}deg) scale(${edit.crop ? 1.6 : 1})`,
    transformOrigin: edit.crop ? '62% 64%' : 'center',
  }
}
export const aspectOf = (ratio) => (ratio === '1:1' ? '1 / 1' : ratio === '4:3' ? '4 / 3' : '600 / 358')

function filterOf(v) {
  const n = (k) => (v[k] || 0) / 100
  return [
    `brightness(${1 + n('노출') * 0.6 + n('명도') * 0.4 + n('하이라이트') * 0.2})`,
    `contrast(${1 + n('대비') * 0.6 - n('그림자') * 0.2})`,
    `saturate(${Math.max(0, 1 + n('채도'))})`,
    `sepia(${Math.max(0, n('온도') * 0.6)})`,
    `hue-rotate(${n('색조') * 90}deg)`,
  ].join(' ')
}

export default function ImageEditDialog({ src, onClose, onApply, initial = {}, busy }) {
  const [tab, setTab] = useState('보정')
  const [values, setValues] = useState({ ...Object.fromEntries(SLIDERS.map((s) => [s, 0])), ...(PRESETS[initial.preset] || {}), ...(initial.values || {}) })
  const [preset, setPreset] = useState(initial.preset ?? '원본')
  const [rotate, setRotate] = useState(initial.rotate || 0)
  const [crop, setCrop] = useState(!!initial.crop)
  const [ratio, setRatio] = useState(initial.ratio || '원본 비율')
  // 프리셋에서 바꾼 값만 저장한다(프리셋 값은 저장한 preset이 다시 채운다).
  const changed = () => Object.fromEntries(SLIDERS.filter((s) => values[s] !== ((PRESETS[preset] || {})[s] || 0)).map((s) => [s, values[s]]))


  const applyPreset = (p) => {
    setPreset(p)
    setValues({ ...Object.fromEntries(SLIDERS.map((s) => [s, 0])), ...PRESETS[p] })
  }
  const reset = () => { applyPreset('원본'); setRotate(0); setCrop(false); setRatio('원본 비율') }
  const aspect = aspectOf(ratio)

  return (
    <Dialog title="이미지 편집" size="image" onClose={onClose}>
      <div className="image-edit">
        <div className="image-edit__left">
          <div className="image-edit__stage" style={{ aspectRatio: aspect }}>
            <img src={src} alt="편집 중인 사진"
              style={{ filter: filterOf(values), transform: `rotate(${rotate}deg) scale(${crop ? 1.6 : 1})`, transformOrigin: crop ? '62% 64%' : 'center' }} />
          </div>
          <div className="btn-row">
            <Button size={44} tone={crop ? 'soft' : undefined} onClick={() => setCrop(!crop)}>자르기</Button>
            <Button size={44} onClick={() => setRotate(rotate - 90)}>왼쪽 90°</Button>
            <Button size={44} onClick={() => setRotate(rotate + 90)}>오른쪽 90°</Button>
          </div>
          <div className="choice-row">
            {['원본 비율', '1:1', '4:3'].map((r) => <Choice key={r} selected={ratio === r} onClick={() => setRatio(r)}>{r}</Choice>)}
          </div>
        </div>
        <div className="image-edit__right">
          <div className="choice-row">
            {['보정', '필터'].map((t) => <Choice key={t} selected={tab === t} onClick={() => setTab(t)}>{t}</Choice>)}
          </div>
          {tab === '보정' && SLIDERS.map((s) => (
            <label key={s} className="slider-row">
              <span className="t-control">{s}</span>
              <input type="range" min="-100" max="100" value={values[s]}
                onChange={(e) => { setValues({ ...values, [s]: Number(e.target.value) }); setPreset('') }} />
              <span className="t-ui slider-row__value">{values[s]}</span>
            </label>
          ))}
          <div className="choice-row">
            {Object.keys(PRESETS).map((p) => <Choice key={p} selected={preset === p} onClick={() => applyPreset(p)}>{p}</Choice>)}
          </div>
        </div>
      </div>
      <div className="dialog__actions dialog__actions--split">
        <p className="t-ui">원본은 보관하고 문서에 사용할 편집본을 적용해요.</p>
        <span className="btn-row btn-row--tight">
          <Button size={44} onClick={reset}>초기화</Button>
          <Button onClick={onClose}>취소</Button>
          <Button size={44} tone="ink" disabled={busy} onClick={() => onApply?.({ preset, values: changed(), rotate: ((rotate % 360) + 360) % 360, crop, ratio })}>편집본 적용</Button>
        </span>
      </div>
    </Dialog>
  )
}
