// 브랜드 추가 정보(선택): 이야기와 고객(BR-03), 말투와 표현(BR-03B), 로고와 이미지(BR-03C, GL / BRAND IMAGE UPLOAD), 채널과 문의(BR-03D), 확인(BR-03E)
import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { go, replace } from '../../lib/router.js'
import { patch, useCurrent, useStore } from '../../data/store.js'
import { AppShell } from '../../ui/Shell.jsx'
import { Button } from '../../ui/kit.jsx'
import { toast } from '../../ui/overlay.jsx'
import { Choices, Dialog, Heading, MiniShell, Progress, SetupLayout, SummaryRow, TextField, eunNeun, temp, toggle } from './parts.jsx'
import { FieldPicker, draftFromBrand, fieldList, fieldsOk } from './Brand.jsx'
import './start.css'

const LABELS = ['이야기와 고객', '말투와 표현', '로고와 이미지', '채널과 문의']
const TONES = ['담백한', '따뜻한', '전문적인', '경쾌한']
const COLORS = [
  ['다크 레드', '#461c18'],
  ['블랙', '#222222'],
  ['그레이', '#484848'],
  ['화이트', '#ffffff'],
]
const HEX = /^#([0-9a-f]{6}|[0-9a-f]{3})$/i
const colorName = (hex) => COLORS.find(([, h]) => h.toLowerCase() === String(hex).toLowerCase())?.[0] || hex

// 단계별로 되돌릴 때 쓰는 필드 묶음
const STEP_KEYS = {
  1: ['customer', 'story'],
  2: ['tones', 'example', 'avoid'],
  3: ['logo', 'images', 'colors', 'customColor'],
  4: ['sns', 'website', 'contact'],
}

function fromBrand(b) {
  const presets = COLORS.map(([, h]) => h.toLowerCase())
  const colors = b.colors || []
  return {
    ...draftFromBrand(b),
    brandId: b.id,
    stamp: b.updatedAt || b.createdAt,
    customer: b.customer || '',
    story: b.story || '',
    tones: b.keywords?.length ? b.keywords : b.voice ? b.voice.split(/\s*·\s*/).filter((t) => TONES.includes(t)) : [],
    example: b.voiceExample || '',
    avoid: b.voiceAvoid || '',
    logo: b.logo || null,
    images: b.images || [],
    colors: colors.filter((c) => presets.includes(String(c).toLowerCase())),
    customColor: colors.find((c) => !presets.includes(String(c).toLowerCase())) || '',
    sns: b.sns ?? b.channels?.[0] ?? '',
    website: b.website ?? b.channels?.[1] ?? '',
    contact: b.contact || '',
  }
}

function useMoreDraft(brand) {
  const key = `more-${brand?.id}`
  const [d, setD] = useState(() => {
    if (!brand) return null
    const saved = temp.get(key)
    // 저장 뒤 브랜드가 바뀌었으면 새로 시작
    return saved && saved.stamp === (brand.updatedAt || brand.createdAt) ? saved : fromBrand(brand)
  })
  const set = (changes) =>
    setD((o) => {
      const n = { ...o, ...changes }
      temp.set(key, n)
      return n
    })
  const revert = (step) => set(Object.fromEntries(STEP_KEYS[step].map((k) => [k, fromBrand(brand)[k]])))
  return [d, set, revert, () => temp.clear(key)]
}

function Frame({ brand, children }) {
  const { project } = useCurrent()
  if (project)
    return (
      <AppShell nav="settings" width="full" head={false}>
        {children}
      </AppShell>
    )
  return (
    <MiniShell title={brand?.name || '브랜드 정보'} sub="추가 정보 입력 중">
      {children}
    </MiniShell>
  )
}

function useBrand() {
  const brands = useStore((s) => s.brands)
  const currentBrandId = useStore((s) => s.currentBrandId)
  const brand = brands.find((b) => b.id === currentBrandId && !b.deletedAt) || brands.find((b) => !b.deletedAt) || null
  useEffect(() => {
    if (!brand) replace('/brand/new/1')
  }, [brand])
  return brand
}

// 이미지를 브라우저 저장 공간에 맞게 줄여 읽는다 (SVG는 그대로)
function readImage(file, maxSide = 1200) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(reader.error)
    reader.onload = () => {
      if (file.type === 'image/svg+xml') return resolve(reader.result)
      const img = new Image()
      img.onerror = reject
      img.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height))
        const c = document.createElement('canvas')
        c.width = Math.round(img.width * scale)
        c.height = Math.round(img.height * scale)
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
        resolve(file.type === 'image/png' ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.85))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

function ImageDialog({ multiple, onClose, onPick }) {
  const input = useRef(null)
  const [over, setOver] = useState(false)
  const take = async (files) => {
    const list = [...(files || [])].filter((f) => /^image\/(jpeg|png|svg\+xml|webp|gif)$/.test(f.type))
    if (!list.length) return toast('JPG, PNG, SVG 이미지만 올릴 수 있어요.', { tone: 'error' })
    try {
      const urls = await Promise.all((multiple ? list : list.slice(0, 1)).map((f) => readImage(f)))
      onPick(urls)
      onClose()
    } catch {
      toast('이미지를 읽지 못했어요. 다른 파일로 다시 시도해 주세요.', { tone: 'error' })
    }
  }
  return (
    <Dialog title="브랜드 이미지 추가" width={560} r16 onClose={onClose}>
      <p className="st-dialog__lead">로고나 작업의 분위기를 보여주는 이미지를 브랜드 공통 자산으로 보관해요.</p>
      <div
        className="st-drop"
        data-over={over ? '' : undefined}
        onDragOver={(e) => {
          e.preventDefault()
          setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setOver(false)
          take(e.dataTransfer.files)
        }}
      >
        <p className="t-16r">이미지를 끌어 놓거나 파일을 선택하세요.</p>
        <Button regular onClick={() => input.current?.click()}>
          파일 선택
        </Button>
        <p className="t-14r">JPG, PNG, SVG · 원본 파일 유지</p>
        <input ref={input} type="file" hidden accept="image/jpeg,image/png,image/svg+xml,image/webp" multiple={multiple} onChange={(e) => take(e.target.files)} />
      </div>
      <div className="st-dialog__actions">
        <Button variant="ghost" regular onClick={onClose}>
          취소
        </Button>
      </div>
    </Dialog>
  )
}

function Thumbs({ list, logo, onRemove }) {
  if (!list.length) return null
  return (
    <div className={`st-thumbs ${logo ? 'st-thumbs--logo' : ''}`}>
      {list.map((src, i) => (
        <span key={i} className="st-thumb">
          <img src={src} alt={logo ? '로고' : `참고 이미지 ${i + 1}`} />
          <button type="button" aria-label={logo ? '로고 빼기' : `참고 이미지 ${i + 1} 빼기`} onClick={() => onRemove(i)}>
            <X size={12} aria-hidden />
          </button>
        </span>
      ))}
    </div>
  )
}

export function BrandMoreStep({ params, query }) {
  const step = Number(params.step) || 1
  const brand = useBrand()
  const [d, set, revert] = useMoreDraft(brand)
  const [dialog, setDialog] = useState(null)
  const [colorErr, setColorErr] = useState('')
  const { project } = useCurrent()
  if (!brand || !d) return null

  const fromReview = query?.from === 'review'
  const exit = project ? '/settings/brand' : '/workspace'
  const to = (n) => (fromReview || n > 4 ? '/brand/more/review' : `/brand/more/${n}`)
  const prev = () => go(fromReview ? '/brand/more/review' : step === 1 ? exit : `/brand/more/${step - 1}`)
  const next = () => {
    if (step === 3 && d.customColor.trim() && !HEX.test(d.customColor.trim())) return setColorErr('색상 코드는 #과 6자리 영문·숫자로 적어 주세요. 예: #541E18')
    go(to(step + 1))
  }
  const skip = () => {
    revert(step)
    setColorErr('')
    go(to(step + 1))
  }

  return (
    <Frame brand={brand}>
      <SetupLayout bar="브랜드 정보" onPrev={prev} secondary="이 단계 건너뛰기" onSecondary={skip} next={step === 4 && !fromReview ? '입력 내용 확인' : '다음'} onNext={next}>
        <Progress label="추가 정보 · 선택" labels={LABELS} step={step} />
        {step === 1 && (
          <>
            <Heading title="작업에 담긴 이야기를 들려주세요." sub="모두 선택 항목이에요. 지금 떠오르는 내용만 적어도 괜찮아요." />
            <div className="st-fields">
              <TextField label="주요 고객" placeholder="예: 일상에서 자신의 취향을 표현하는 장신구를 찾는 사람" value={d.customer} onChange={(e) => set({ customer: e.target.value })} />
              <TextField
                label="작업 이야기·제작 가치"
                multiline
                placeholder="예: 직접 색을 입히고 구워낸 칠보 장식으로 오래 쓸 물건을 만듭니다."
                value={d.story}
                onChange={(e) => set({ story: e.target.value })}
                hint="작업을 시작한 계기, 재료·제작 방식, 중요하게 생각하는 점을 적어주세요."
              />
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <Heading title="브랜드다운 말투를 정해볼까요?" sub="원하는 말투를 고르고, 쓰고 싶은 문장과 피할 표현을 알려주세요." />
            <div className="st-fields">
              <div className="st-group">
                <span className="st-group__title st-group__title--dark" id="st-tone">
                  브랜드 말투(선택)
                </span>
                <Choices label="브랜드 말투" options={TONES} value={d.tones} onToggle={(t) => set({ tones: toggle(d.tones, t) })} />
              </div>
              <TextField
                label="표현 예시"
                multiline
                placeholder="예: 오늘의 옷차림에 작은 색 하나를 더해보세요."
                value={d.example}
                onChange={(e) => set({ example: e.target.value })}
                hint="브랜드답다고 느끼는 문장을 적어주세요."
              />
              <TextField label="피할 표현" placeholder="예: 과장된 최상급 표현" value={d.avoid} onChange={(e) => set({ avoid: e.target.value })} />
            </div>
          </>
        )}
        {step === 3 && (
          <>
            <Heading title="브랜드를 보여줄 자료가 있나요?" sub="로고·참고 이미지·대표 컬러가 없어도 다음으로 넘어갈 수 있어요." />
            <div className="st-fields">
              <div className="st-assets">
                <div className="st-asset">
                  <strong>로고 추가</strong>
                  <p>{'브랜드를 대표하는 로고 파일을 선택해요.\n로고가 없어도 시작할 수 있어요.'}</p>
                  <Thumbs list={d.logo ? [d.logo] : []} logo onRemove={() => set({ logo: null })} />
                  <Button onClick={() => setDialog('logo')}>파일 선택</Button>
                </div>
                <div className="st-asset">
                  <strong>참고 이미지 추가</strong>
                  <p>{'작업의 분위기·재료·제작 모습을 모아요.\n원본 사진은 그대로 보관해요.'}</p>
                  <Thumbs list={d.images} onRemove={(i) => set({ images: d.images.filter((_, j) => j !== i) })} />
                  <Button onClick={() => setDialog('images')}>파일 선택</Button>
                </div>
              </div>
              <div className="st-group">
                <span className="st-field__label st-field__label--regular" id="st-colors">
                  대표 컬러(선택)
                </span>
                <div className="st-colors" role="group" aria-labelledby="st-colors">
                  {COLORS.map(([name, hex]) => (
                    <button key={hex} type="button" className="st-color" aria-pressed={d.colors.includes(hex)} onClick={() => set({ colors: toggle(d.colors, hex) })}>
                      <i style={{ background: hex }} aria-hidden />
                      {name}
                    </button>
                  ))}
                </div>
              </div>
              <TextField
                label="직접 입력(선택)"
                placeholder="예: #541E18"
                value={d.customColor}
                onChange={(e) => {
                  set({ customColor: e.target.value })
                  setColorErr('')
                }}
                error={colorErr || undefined}
                hint="다른 컬러를 사용하려면 색상 코드를 입력해 주세요."
              />
            </div>
            <p className="st-hint st-hint--14">로고와 사진은 원본으로 보관해요. 자료가 없어도 건너뛸 수 있어요.</p>
          </>
        )}
        {step === 4 && (
          <>
            <Heading title="어디에서 브랜드를 만날 수 있나요?" sub="운영 중인 채널과 문의받을 연락처만 적어주세요. 모두 선택 사항이에요." />
            <div className="st-fields">
              <TextField label="SNS 주소" placeholder="SNS 주소 입력" value={d.sns} onChange={(e) => set({ sns: e.target.value })} />
              <TextField label="웹사이트" placeholder="웹사이트 주소 입력" value={d.website} onChange={(e) => set({ website: e.target.value })} />
              <TextField label="문의 연락처" placeholder="문의용 이메일 또는 연락처 입력" value={d.contact} onChange={(e) => set({ contact: e.target.value })} />
            </div>
          </>
        )}
      </SetupLayout>
      {dialog && (
        <ImageDialog
          multiple={dialog === 'images'}
          onClose={() => setDialog(null)}
          onPick={(urls) => (dialog === 'logo' ? set({ logo: urls[0] }) : set({ images: [...d.images, ...urls] }))}
        />
      )}
    </Frame>
  )
}

export function BrandMoreReview() {
  const brand = useBrand()
  const [d, set, , clear] = useMoreDraft(brand)
  const [editing, setEditing] = useState(null)
  const [saving, setSaving] = useState(false)
  const { project } = useCurrent()
  if (!brand || !d) return null

  const join = (...xs) => xs.filter((x) => x && String(x).trim()).join(' · ')
  const assets = join(d.logo && '로고', d.images.length && `참고 이미지 ${d.images.length}장`, ...d.colors.map(colorName), d.customColor.trim())
  const voice = [d.tones.join(' · '), d.avoid.trim() && `${d.avoid.trim()}${eunNeun(d.avoid.trim())} 피하기`].filter(Boolean).join(' / ')

  const finishEdit = (key) => {
    if (editing !== key) return setEditing(key)
    if (key === 'basic' && (!d.name.trim() || !fieldsOk(d))) return toast('브랜드명과 작업 분야를 입력해 주세요.', { tone: 'error' })
    setEditing(null)
  }

  const save = () => {
    if (!d.name.trim() || !fieldsOk(d)) return setEditing('basic')
    setSaving(true)
    const custom = d.customColor.trim()
    patch('brands', brand.id, {
      name: d.name.trim(),
      artist: d.artist.trim(),
      fields: fieldList(d),
      intro: d.intro.trim(),
      customer: d.customer.trim(),
      story: d.story.trim(),
      voice: d.tones.join(' · '),
      keywords: d.tones,
      voiceExample: d.example.trim(),
      voiceAvoid: d.avoid.trim(),
      logo: d.logo,
      images: d.images,
      colors: [...d.colors, ...(custom && HEX.test(custom) ? [custom] : [])],
      sns: d.sns.trim(),
      website: d.website.trim(),
      channels: [d.sns.trim(), d.website.trim()].filter(Boolean),
      contact: d.contact.trim(),
    })
    clear()
    toast('브랜드 정보를 저장했어요.')
    go(project ? '/settings/brand' : '/workspace')
  }

  const edit = (n) => go(`/brand/more/${n}?from=review`)

  return (
    <Frame brand={brand}>
      <SetupLayout
        bar="브랜드 정보"
        onPrev={() => go('/brand/more/4')}
        next={project ? '저장하고 설정으로' : '저장하고 다음'}
        nextLoading={saving}
        onNext={save}
      >
        <Progress label="추가 정보 완료" labels={LABELS} done />
        <Heading title="브랜드 정보를 확인해 주세요." sub="입력한 정보는 프로젝트에서 공통으로 참고해요. 내용을 확인하고 다음으로 이어가세요." />
        <div className="st-summary">
          <SummaryRow
            label="브랜드와 작업 분야"
            value={join(d.name, ...fieldList(d))}
            editing={editing === 'basic'}
            onEdit={() => finishEdit('basic')}
            editor={
              <>
                <TextField label="브랜드명(필수)" required value={d.name} onChange={(e) => set({ name: e.target.value })} autoFocus />
                <TextField label="작가명" placeholder="예: 작가 활동명" value={d.artist} onChange={(e) => set({ artist: e.target.value })} />
                <FieldPicker d={d} set={set} />
              </>
            }
          />
          <SummaryRow
            label="브랜드 소개"
            value={d.intro}
            editing={editing === 'intro'}
            onEdit={() => finishEdit('intro')}
            editor={<TextField label="한 줄 소개" multiline value={d.intro} onChange={(e) => set({ intro: e.target.value })} autoFocus />}
          />
          <SummaryRow label="이야기와 고객" value={join(d.story, d.customer)} onEdit={() => edit(1)} />
          <SummaryRow label="말투와 표현" value={voice} onEdit={() => edit(2)} />
          <SummaryRow label="로고·참고 이미지·대표 컬러" value={assets} empty="나중에 추가" onEdit={() => edit(3)} />
          <SummaryRow label="외부 채널과 문의" value={join(d.sns, d.website, d.contact)} onEdit={() => edit(4)} />
        </div>
      </SetupLayout>
    </Frame>
  )
}
