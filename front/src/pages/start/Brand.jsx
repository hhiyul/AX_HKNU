// 브랜드 등록: 이름과 작가(BR-01), 작업과 소개(BR-01B·01B-A·01B-B), 기본 정보 확인(BR-01C QA 수정본·01C-A)
import { useState } from 'react'
import { go } from '../../lib/router.js'
import { add, getState, update } from '../../data/store.js'
import { toast } from '../../ui/overlay.jsx'
import { Heading, MiniShell, Progress, SetupLayout, SummaryRow, TextField, temp, toggle } from './parts.jsx'
import './start.css'

export const BRAND_FIELDS = ['장신구', '생활 소품', '의류']
const LABELS = ['이름과 작가', '작업과 소개']
const EMPTY = { name: '', artist: '', fields: [], customOn: false, custom: '', intro: '' }

// 입력 중인 브랜드는 화면을 오가도 남도록 sessionStorage에 둔다
function useBrandDraft() {
  const [d, setD] = useState(() => ({ ...EMPTY, ...temp.get('brand', {}) }))
  const set = (changes) =>
    setD((o) => {
      const n = { ...o, ...changes }
      temp.set('brand', n)
      return n
    })
  return [d, set]
}

export const fieldList = (d) => [...d.fields, ...(d.customOn && d.custom.trim() ? [d.custom.trim()] : [])]
const fieldsOk = (d) => d.fields.length + (d.customOn ? 1 : 0) > 0 && (!d.customOn || d.custom.trim())

function Frame({ children }) {
  return (
    <MiniShell title="브랜드 등록" sub="기본 정보 입력 중">
      {children}
    </MiniShell>
  )
}

// 작업 분야 고르기 + 직접 입력 (BR-01B-A)
export function FieldPicker({ d, set, error }) {
  return (
    <>
      <div className="st-field">
        <span className="st-field__label" id="st-brand-fields">
          주요 제품·작업 분야(필수)
        </span>
        <div className="st-choices" role="group" aria-labelledby="st-brand-fields">
          {BRAND_FIELDS.map((o) => (
            <button key={o} type="button" className="st-choice" aria-pressed={d.fields.includes(o)} onClick={() => set({ fields: toggle(d.fields, o) })}>
              {o}
            </button>
          ))}
          <button type="button" className="st-choice" aria-pressed={d.customOn} onClick={() => set({ customOn: !d.customOn })}>
            직접 입력
          </button>
        </div>
        {error ? (
          <p className="st-err" role="alert">
            {error}
          </p>
        ) : (
          <p className="st-hint st-hint--dark">여러 분야를 선택할 수 있어요.</p>
        )}
      </div>
      {d.customOn && (
        <TextField label="직접 입력한 분야(필수)" required placeholder="예: 도자기, 가죽 공예" value={d.custom} onChange={(e) => set({ custom: e.target.value })} autoFocus={!d.custom} className="st-field--tight" />
      )}
    </>
  )
}

export function BrandStep1() {
  const [d, set] = useBrandDraft()
  const [tried, setTried] = useState(false)
  const nameErr = tried && !d.name.trim() ? '브랜드명을 입력해 주세요.' : undefined
  const next = () => {
    setTried(true)
    if (!d.name.trim()) return
    go('/brand/new/2')
  }
  return (
    <Frame>
      <SetupLayout bar="브랜드 등록" onPrev={() => go('/workspace')} next="다음" onNext={next}>
        <Progress label="기본 정보" labels={LABELS} step={1} />
        <Heading title="브랜드 이름부터 알려주세요." sub="브랜드명은 임시 이름으로 시작해도 괜찮아요. 작가명은 나중에 적어도 돼요." />
        <div className="st-fields">
          <TextField
            label="브랜드명(필수)"
            required
            placeholder="예: 온결 공방"
            value={d.name}
            onChange={(e) => set({ name: e.target.value })}
            error={nameErr}
            hint="공방·브랜드의 이름이에요. 아직 정하지 않았다면 임시 이름으로 시작해도 돼요."
          />
          <TextField label="작가명" placeholder="예: 작가 활동명" value={d.artist} onChange={(e) => set({ artist: e.target.value })} hint="브랜드명과 달라도 돼요. 로그인 계정의 이름과 별도로 사용해요." />
        </div>
      </SetupLayout>
    </Frame>
  )
}

export function BrandStep2() {
  const [d, set] = useBrandDraft()
  return (
    <Frame>
      <SetupLayout bar="브랜드 등록" onPrev={() => go('/brand/new/1')} next="기본 정보 확인" nextDisabled={!fieldsOk(d)} onNext={() => go('/brand/new/review')}>
        <Progress label="기본 정보" labels={LABELS} step={2} />
        <Heading title="어떤 작업을 하는 브랜드인가요?" sub="주로 만드는 제품을 고르고, 소개는 아는 만큼만 적어주세요." />
        <div className="st-fields">
          <div className="st-fields st-fields--24">
            <FieldPicker d={d} set={set} />
          </div>
          <TextField
            label="한 줄 소개"
            multiline
            placeholder="예: 직접 만든 칠보 장신구로 일상에 작은 색을 더하는 공방입니다."
            value={d.intro}
            onChange={(e) => set({ intro: e.target.value })}
            hint="무엇을 만드는 브랜드인지 짧게 적어주세요. 지금은 건너뛰어도 괜찮아요."
          />
        </div>
      </SetupLayout>
    </Frame>
  )
}

export function BrandReview() {
  const [d, set] = useBrandDraft()
  const [editing, setEditing] = useState(null)
  const [saving, setSaving] = useState(false)

  const finishEdit = (key) => {
    if (editing !== key) return setEditing(key)
    if (key === 'name' && !d.name.trim()) return toast('브랜드명을 입력해 주세요.', { tone: 'error' })
    if (key === 'fields' && !fieldsOk(d)) return toast('작업 분야를 하나 이상 골라 주세요.', { tone: 'error' })
    setEditing(null)
  }

  const save = (then) => {
    if (!d.name.trim()) return setEditing('name')
    if (!fieldsOk(d)) return setEditing('fields')
    setSaving(true)
    const brand = add('brands', {
      name: d.name.trim(),
      artist: d.artist.trim(),
      fields: fieldList(d),
      intro: d.intro.trim(),
      story: '',
      customer: '',
      voice: '',
      keywords: [],
      logo: null,
      images: [],
      colors: [],
      channels: [],
      contact: '',
    })
    update((s) => {
      s.currentBrandId = brand.id
      // 다른 브랜드의 프로젝트가 골라져 있으면 풀어 둔다
      if (s.currentProjectId && s.projects.find((p) => p.id === s.currentProjectId)?.brandId !== brand.id) s.currentProjectId = null
    })
    temp.clear('brand')
    toast('브랜드를 등록했어요.')
    if (then === 'more') go('/brand/more/1')
    else go(getState().projects.some((p) => !p.deletedAt) ? '/project/new' : '/workspace')
  }

  return (
    <Frame>
      <SetupLayout
        bar="브랜드 등록"
        onPrev={() => go('/brand/new/2')}
        next="브랜드 등록 완료"
        nextLoading={saving}
        onNext={() => save('next')}
      >
        <Progress label="기본 정보 완료" labels={LABELS} done />
        <Heading title="브랜드의 기본 정보를 확인해 주세요." sub="입력한 정보를 확인하고 브랜드 등록을 마쳐주세요. 이야기·로고 등 선택 정보는 나중에 설정에서 보완할 수 있어요." />
        <div className="st-summary">
          <SummaryRow
            label="브랜드명"
            value={d.name}
            editing={editing === 'name'}
            onEdit={() => finishEdit('name')}
            editor={<TextField label="브랜드명(필수)" required value={d.name} onChange={(e) => set({ name: e.target.value })} autoFocus />}
          />
          <SummaryRow
            label="작가명"
            value={d.artist}
            editing={editing === 'artist'}
            onEdit={() => finishEdit('artist')}
            editor={<TextField label="작가명" placeholder="예: 작가 활동명" value={d.artist} onChange={(e) => set({ artist: e.target.value })} autoFocus />}
          />
          <SummaryRow
            label="작업 분야"
            value={fieldList(d).join(' · ')}
            editing={editing === 'fields'}
            onEdit={() => finishEdit('fields')}
            editor={<FieldPicker d={d} set={set} />}
          />
          <SummaryRow
            label="한 줄 소개"
            value={d.intro}
            editing={editing === 'intro'}
            onEdit={() => finishEdit('intro')}
            editor={<TextField label="한 줄 소개" multiline value={d.intro} onChange={(e) => set({ intro: e.target.value })} autoFocus />}
          />
        </div>
      </SetupLayout>
    </Frame>
  )
}

// 이미 있는 브랜드의 값을 입력 초안 모양으로 (BR-03E 그 자리 수정에서 사용)
export function draftFromBrand(b) {
  const custom = (b.fields || []).filter((f) => !BRAND_FIELDS.includes(f))
  return {
    name: b.name || '',
    artist: b.artist || '',
    fields: (b.fields || []).filter((f) => BRAND_FIELDS.includes(f)),
    customOn: custom.length > 0,
    custom: custom.join(', '),
    intro: b.intro || '',
  }
}
export { fieldsOk }
