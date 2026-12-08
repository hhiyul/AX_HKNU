// 브랜드 설정 (Figma 'GLOBAL / 공통 / 브랜드 설정 · 기본 정보 / 선택 정보').
// 두 화면이 같은 작성본을 함께 고치고, 어느 쪽에서든 '저장'하면 한 번에 저장한다.
import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { go, replace } from '../../lib/router.js'
import { simulate, update, useCurrent } from '../../data/store.js'
import { toast } from '../../ui/overlay.jsx'
import { AppShell } from '../../ui/Shell.jsx'
import { Button, Empty, Field, Input, TextArea } from '../../ui/kit.jsx'
import './global.css'
import { settle } from '../../data/sync.js'

const FIELDS = ['장신구', '생활 소품', '의류']
const TONES = ['담백한', '따뜻한', '전문적인', '경쾌한']
const MAX_FILE = 2 * 1024 * 1024

// 작성본: 두 화면을 오가도 남도록 기억해 둔다 (저장하거나 설정에서 '수정'을 다시 누르면 비움)
let draft = null
export const resetBrandDraft = () => {
  draft = null
}

function fromBrand(b) {
  const ch = (label) => (b.channels || []).find((c) => c.label === label)?.url || ''
  return {
    brandId: b.id,
    name: b.name || '',
    artist: b.artist || '',
    fields: [...(b.fields || [])],
    intro: b.intro || '',
    customer: b.customer || '',
    story: b.story || '',
    keywords: [...(b.keywords || [])],
    voice: b.voice || '',
    avoid: b.avoid || '',
    logo: b.logo || null,
    images: [...(b.images || [])],
    colors: [...(b.colors || [])],
    sns: ch('SNS'),
    website: ch('웹사이트'),
    contact: b.contact || '',
  }
}

function useDraft(brand) {
  const [form, setForm] = useState(() => {
    if (!brand) return null
    if (draft?.brandId !== brand.id) return fromBrand(brand)
    const { errors: _, ...rest } = draft
    return rest
  })
  useEffect(() => {
    draft = form
  }, [form])
  const set = (k, v) => setForm((f) => ({ ...f, [k]: typeof v === 'function' ? v(f[k]) : v }))
  return [form, set, setForm]
}

const toggle = (list, v) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

function Choice({ pressed, children, ...rest }) {
  return (
    <button type="button" className="gl-choice" aria-pressed={!!pressed} {...rest}>
      {children}
    </button>
  )
}

function readFile(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve({ name: file.name, src: r.result })
    r.onerror = reject
    r.readAsDataURL(file)
  })
}

async function pickFiles(list, multiple) {
  const files = [...(list || [])].filter((f) => /^image\/(jpeg|png|svg\+xml|webp|gif)$/.test(f.type))
  if (!files.length) {
    toast('JPG, PNG, SVG 이미지를 선택해 주세요.', { tone: 'error' })
    return []
  }
  const ok = files.filter((f) => f.size <= MAX_FILE)
  if (ok.length < files.length) toast('2MB가 넘는 이미지는 빼고 추가했어요.', { tone: 'error' })
  return Promise.all((multiple ? ok : ok.slice(0, 1)).map(readFile))
}

// 저장 (두 화면 공통). 필수 항목이 비면 기본 정보 화면으로 보낸다.
async function saveForm(form, setSaving, onInvalid) {
  const errs = {}
  if (!form.name.trim()) errs.name = '브랜드명을 입력해 주세요.'
  if (!form.fields.length) errs.fields = '주요 제품·작업 분야를 하나 이상 골라 주세요.'
  if (Object.keys(errs).length) return onInvalid(errs)
  setSaving(true)
  try {
    await simulate(600)
    update((d) => {
      d.brands = d.brands.map((b) =>
        b.id === form.brandId
          ? {
              ...b,
              name: form.name.trim(),
              artist: form.artist.trim(),
              fields: form.fields,
              intro: form.intro.trim(),
              customer: form.customer.trim(),
              story: form.story.trim(),
              keywords: form.keywords,
              voice: form.voice.trim(),
              avoid: form.avoid.trim(),
              logo: form.logo,
              images: form.images,
              colors: form.colors,
              channels: [
                { label: 'SNS', url: form.sns.trim() },
                { label: '웹사이트', url: form.website.trim() },
              ].filter((c) => c.url),
              contact: form.contact.trim(),
              updatedAt: new Date().toISOString(),
            }
          : b,
      )
    })
    draft = null
    await settle('브랜드 정보를 저장했어요.')
    replace('/settings/brand')
  } catch (e) {
    toast(e.message, { tone: 'error' })
  } finally {
    setSaving(false)
  }
}

function NoBrand() {
  return (
    <AppShell nav="settings" title="브랜드 설정">
      <Empty
        title="아직 브랜드가 없어요."
        body="브랜드를 만들면 여러 프로젝트에서 함께 참고할 수 있어요."
        action={
          <Button variant="primary" onClick={() => go('/brand/new/1')}>
            브랜드 만들기
          </Button>
        }
      />
    </AppShell>
  )
}

export function BrandBasic() {
  const { brand } = useCurrent()
  const [form, set] = useDraft(brand)
  const [errors, setErrors] = useState(() => (draft?.errors ? draft.errors : {}))
  const [saving, setSaving] = useState(false)
  const [custom, setCustom] = useState(null) // 직접 입력 중인 분야
  const nameRef = useRef(null)
  const customRef = useRef(null)

  useEffect(() => {
    if (custom !== null) customRef.current?.focus()
  }, [custom])
  useEffect(() => {
    if (errors.name) nameRef.current?.focus()
  }, [errors])

  if (!form) return <NoBrand />

  const addCustom = () => {
    const v = (custom || '').trim()
    if (v && !form.fields.includes(v)) set('fields', (l) => [...l, v])
    setCustom(null)
    if (v) setErrors((e) => ({ ...e, fields: undefined }))
  }
  const customFields = form.fields.filter((f) => !FIELDS.includes(f))

  return (
    <AppShell
      nav="settings"
      title="브랜드의 기본 정보부터 정리해요"
      subtitle="브랜드명과 작업 분야만 먼저 적고, 소개와 표현 기준은 나중에 보완할 수 있어요."
    >
      <div className="gl-bform">
        <div className="gl-bform__fields">
          <Field label="브랜드명" required error={errors.name} hint="공방·브랜드의 이름이에요. 아직 정하지 않았다면 임시 이름으로 시작해도 돼요.">
            {({ id, invalid }) => (
              <Input
                id={id}
                ref={nameRef}
                invalid={invalid}
                value={form.name}
                maxLength={40}
                onChange={(e) => {
                  set('name', e.target.value)
                  if (errors.name) setErrors((x) => ({ ...x, name: undefined }))
                }}
              />
            )}
          </Field>
          <Field label="작가명" hint="브랜드명과 달라도 돼요. 로그인 계정의 이름과 별도로 사용해요.">
            {({ id }) => <Input id={id} value={form.artist} placeholder="예: 작가 활동명" maxLength={30} onChange={(e) => set('artist', e.target.value)} />}
          </Field>
          <div className="hf-field" role="group" aria-labelledby="gl-fields-label">
            <span id="gl-fields-label" className="hf-label">
              주요 제품·작업 분야<span className="hf-req">필수</span>
            </span>
            <div className="gl-choices">
              {FIELDS.map((f) => (
                <Choice
                  key={f}
                  pressed={form.fields.includes(f)}
                  onClick={() => {
                    set('fields', (l) => toggle(l, f))
                    setErrors((e) => ({ ...e, fields: undefined }))
                  }}
                >
                  {f}
                </Choice>
              ))}
              {customFields.map((f) => (
                <Choice key={f} pressed aria-label={`${f} 빼기`} onClick={() => set('fields', (l) => l.filter((x) => x !== f))}>
                  {f}
                </Choice>
              ))}
              {custom === null ? (
                <Choice onClick={() => setCustom('')}>직접 입력</Choice>
              ) : (
                <span className="gl-custom">
                  <Input
                    ref={customRef}
                    className="gl-custom__input"
                    value={custom}
                    placeholder="분야 이름"
                    aria-label="직접 입력할 분야"
                    maxLength={20}
                    onChange={(e) => setCustom(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        addCustom()
                      }
                      if (e.key === 'Escape') setCustom(null)
                    }}
                  />
                  <Button onClick={addCustom}>추가</Button>
                </span>
              )}
            </div>
            {errors.fields ? (
              <p className="hf-error" role="alert">
                {errors.fields}
              </p>
            ) : (
              <p className="hf-hint gl-hint--strong">여러 분야를 선택할 수 있어요.</p>
            )}
          </div>
          <Field label="한 줄 소개" hint="무엇을 만드는 브랜드인지 짧게 적어주세요. 지금은 건너뛰어도 괜찮아요.">
            {({ id }) => <TextArea id={id} value={form.intro} maxLength={200} onChange={(e) => set('intro', e.target.value)} />}
          </Field>
          <div className="gl-bform__divider" />
          <div>
            <Button onClick={() => go('/settings/brand/more')}>브랜드 표현·운영 정보 추가 (선택)</Button>
          </div>
          <p className="gl-body">로고·대표 이미지가 없어도 시작할 수 있어요. 추가 정보는 브랜드 설정에서 언제든 보완해요.</p>
        </div>
        <section className="gl-preview" aria-label="저장될 브랜드 정보">
          <p className="gl-bform__title">저장될 브랜드 정보</p>
          <p className="gl-preview__name">{form.name.trim() || '브랜드명'}</p>
          {form.intro.trim() && <p className="gl-preview__intro">{form.intro.trim()}</p>}
          <p className="gl-body">
            주요 분야 · {form.fields.join(', ') || '선택 전'}&nbsp;&nbsp;/&nbsp;&nbsp;작가명 · {form.artist.trim() || '나중에 입력'}
          </p>
          <p className="gl-note">저장한 소개·말투·자산은 여러 프로젝트에서 공통으로 참고해요. 이미 검토한 문서는 적용 여부를 따로 확인해요.</p>
        </section>
        <div className="gl-footer">
          <Button variant="primary" loading={saving} onClick={() => saveForm(form, setSaving, setErrors)}>
            {saving ? '저장 중…' : '저장'}
          </Button>
        </div>
      </div>
    </AppShell>
  )
}

function Upload({ title, desc, items, multiple, onAdd, onRemove }) {
  const ref = useRef(null)
  const [over, setOver] = useState(false)
  const add = async (files) => {
    const got = await pickFiles(files, multiple)
    if (got.length) onAdd(got)
  }
  return (
    <div
      className={`gl-upload ${over ? 'gl-upload--over' : ''}`}
      onDragOver={(e) => {
        e.preventDefault()
        setOver(true)
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault()
        setOver(false)
        add(e.dataTransfer.files)
      }}
    >
      <p className="gl-upload__title">{title}</p>
      <p className="gl-upload__desc">{desc}</p>
      {items.length > 0 && (
        <div className="gl-upload__thumbs">
          {items.map((it, i) => (
            <span key={i} className="gl-thumb">
              <img src={it.src} alt={it.name || title} />
              <button type="button" aria-label={`${it.name || '이미지'} 빼기`} onClick={() => onRemove(i)}>
                <X size={12} aria-hidden />
              </button>
            </span>
          ))}
        </div>
      )}
      <Button regular onClick={() => ref.current?.click()}>
        파일 선택
      </Button>
      <input
        ref={ref}
        type="file"
        hidden
        accept="image/jpeg,image/png,image/svg+xml,image/webp"
        multiple={multiple}
        onChange={(e) => {
          add(e.target.files)
          e.target.value = ''
        }}
      />
    </div>
  )
}

const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i

export function BrandMore() {
  const { brand } = useCurrent()
  const [form, set, setForm] = useDraft(brand)
  const [saving, setSaving] = useState(false)
  const [color, setColor] = useState('')
  const [colorErr, setColorErr] = useState('')

  if (!form) return <NoBrand />

  const addColor = () => {
    const v = color.trim()
    if (!v) return
    if (!HEX.test(v)) return setColorErr('#C8553D 처럼 색상 코드를 입력해 주세요.')
    const hex = `#${v.replace('#', '').toUpperCase()}`
    if (!form.colors.includes(hex)) set('colors', (l) => [...l, hex])
    setColor('')
    setColorErr('')
  }

  const later = () => {
    // 선택 정보 작성본은 버리고, 기본 정보 화면으로 돌아간다
    if (brand) {
      const saved = fromBrand(brand)
      setForm((f) => ({ ...saved, name: f.name, artist: f.artist, fields: f.fields, intro: f.intro }))
    }
    setTimeout(() => go('/settings/brand/edit'))
  }

  const invalid = (errs) => {
    draft = { ...form, errors: errs }
    toast('기본 정보의 필수 항목을 확인해 주세요.', { tone: 'error' })
    go('/settings/brand/edit')
  }

  const logo = form.logo ? [typeof form.logo === 'string' ? { src: form.logo, name: '로고' } : form.logo] : []
  const images = form.images.map((x) => (typeof x === 'string' ? { src: x } : x))

  return (
    <AppShell
      nav="settings"
      title="브랜드의 이야기와 표현 기준을 더해요"
      subtitle="모두 선택 항목이에요. 아는 내용만 적고, 필요한 그룹부터 나중에 보완할 수 있어요."
    >
      <div className="gl-bform">
        <div className="gl-bform__fields gl-bform__fields--groups">
          <section className="gl-bform__group" aria-labelledby="gl-g1">
            <h2 id="gl-g1" className="gl-bform__title">
              작업 이야기와 고객
            </h2>
            <Field label="주요 고객">
              {({ id }) => <Input id={id} value={form.customer} placeholder="예: 일상에서 자신의 취향을 표현하는 장신구를 찾는 사람" onChange={(e) => set('customer', e.target.value)} />}
            </Field>
            <Field label="작업 이야기·제작 가치" hint="작업을 시작한 계기, 재료·제작 방식, 중요하게 생각하는 점을 적어주세요.">
              {({ id }) => <TextArea id={id} value={form.story} onChange={(e) => set('story', e.target.value)} />}
            </Field>
          </section>
          <section className="gl-bform__group" aria-labelledby="gl-g2">
            <h2 id="gl-g2" className="gl-bform__title">
              말투와 표현 기준
            </h2>
            <div className="gl-choices" role="group" aria-label="말투">
              {TONES.map((t) => (
                <Choice key={t} pressed={form.keywords.includes(t)} onClick={() => set('keywords', (l) => toggle(l, t))}>
                  {t}
                </Choice>
              ))}
            </div>
            <Field label="표현 예시" hint="브랜드답다고 느끼는 문장을 적어주세요.">
              {({ id }) => <TextArea id={id} value={form.voice} placeholder="예: 오늘의 옷차림에 작은 색 하나를 더해보세요." onChange={(e) => set('voice', e.target.value)} />}
            </Field>
            <Field label="피할 표현">
              {({ id }) => <Input id={id} value={form.avoid} placeholder="예: 과장된 최상급 표현" onChange={(e) => set('avoid', e.target.value)} />}
            </Field>
          </section>
          <section className="gl-bform__group" aria-labelledby="gl-g3">
            <h2 id="gl-g3" className="gl-bform__title">
              로고·이미지·브랜드 색
            </h2>
            <div className="gl-uploads">
              <Upload
                title="로고 추가"
                desc={'브랜드를 대표하는 로고 파일을 선택해요.\n로고가 없어도 시작할 수 있어요.'}
                items={logo}
                onAdd={(got) => set('logo', got[0])}
                onRemove={() => set('logo', null)}
              />
              <Upload
                title="참고 이미지 추가"
                desc={'작업의 분위기·재료·제작 모습을 모아요.\n원본 사진은 그대로 보관해요.'}
                items={images}
                multiple
                onAdd={(got) => set('images', (l) => [...l, ...got].slice(0, 12))}
                onRemove={(i) => set('images', (l) => l.filter((_, j) => j !== i))}
              />
            </div>
            <Field label="대표 컬러" error={colorErr} hint="문서 표지 등에 활용할 컬러를 추가할 수 있어요.">
              {({ id, invalid: bad }) => (
                <Input
                  id={id}
                  invalid={bad}
                  value={color}
                  placeholder="색상 코드 입력"
                  onChange={(e) => {
                    setColor(e.target.value)
                    if (colorErr) setColorErr('')
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      addColor()
                    }
                  }}
                  onBlur={() => color.trim() && addColor()}
                />
              )}
            </Field>
            {form.colors.length > 0 && (
              <div className="gl-colors">
                {form.colors.map((c) => (
                  <button key={c} type="button" className="gl-color" aria-label={`${c} 빼기`} onClick={() => set('colors', (l) => l.filter((x) => x !== c))}>
                    <span className="gl-color__swatch" style={{ background: c }} />
                    {c}
                    <X size={14} aria-hidden style={{ marginLeft: 'auto' }} />
                  </button>
                ))}
              </div>
            )}
            <p className="gl-note">로고·사진은 원본을 유지해요. 브랜드 자산으로 저장해 다른 프로젝트와 문서에서 다시 사용할 수 있어요.</p>
          </section>
          <section className="gl-bform__group" aria-labelledby="gl-g4">
            <h2 id="gl-g4" className="gl-bform__title">
              외부 채널과 문의
            </h2>
            <Field label="SNS 주소">
              {({ id }) => <Input id={id} type="url" value={form.sns} placeholder="SNS 주소 입력" onChange={(e) => set('sns', e.target.value)} />}
            </Field>
            <Field label="웹사이트">
              {({ id }) => <Input id={id} type="url" value={form.website} placeholder="웹사이트 주소 입력" onChange={(e) => set('website', e.target.value)} />}
            </Field>
            <Field label="문의 연락처">
              {({ id }) => <Input id={id} value={form.contact} placeholder="문의용 이메일 또는 연락처 입력" onChange={(e) => set('contact', e.target.value)} />}
            </Field>
          </section>
        </div>
        <section className="gl-preview" aria-label="브랜드 요약">
          <p className="gl-preview__name">{form.name.trim() || '브랜드명'}</p>
          <p className="gl-body">{form.fields.join(', ') || '분야 선택 전'} · 기본 정보 입력 완료</p>
          <p className="gl-preview__intro">기본 소개·작업 이야기·말투·시각 자산을 브랜드 공통 정보로 저장해요.</p>
          <div>
            <Button onClick={() => go('/settings/brand/edit')}>기본 정보 보기</Button>
          </div>
        </section>
        <div className="gl-footer">
          <p className="gl-footer__note">선택 정보는 비워도 저장할 수 있어요. 기존 문서에는 확인 후 적용해요.</p>
          <Button variant="quiet" disabled={saving} onClick={later}>
            나중에 입력
          </Button>
          <Button variant="primary" loading={saving} onClick={() => saveForm(form, setSaving, invalid)}>
            {saving ? '저장 중…' : '저장'}
          </Button>
        </div>
      </div>
    </AppShell>
  )
}
