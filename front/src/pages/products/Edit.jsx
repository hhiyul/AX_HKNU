// 제품 정보 수정 (PRD-10E)
import { useState } from 'react'
import { ArrowDown, ArrowUp, ImagePlus, X } from 'lucide-react'
import { AppShell } from '../../ui/Shell.jsx'
import { Button, Field, IconButton, Input, TextArea, num } from '../../ui/kit.jsx'
import { Modal, confirmDialog, toast } from '../../ui/overlay.jsx'
import { alive, remove, simulate, update, useCurrent, useStore } from '../../data/store.js'
import { go } from '../../lib/router.js'
import { Footer, Metric, Photo, PhotoAddModal, photoCaption } from './parts.jsx'
import { NotFound } from './Detail.jsx'
import { NumInput, WonInput } from './Register.jsx'
import { optionLabel, productStats, sizeShort, toNum, touchRecent } from './model.js'
import './products.css'
import { settle } from '../../data/sync.js'

const short = (o) => `${o.color}/${sizeShort(o.size)}`

export default function ProductEdit({ params }) {
  const { project } = useCurrent()
  const product = useStore((s) => alive(s.products).find((p) => p.id === params.id))
  const records = useStore((s) => s.productRecords)
  const [form, setForm] = useState(() => (product ? JSON.parse(JSON.stringify(product)) : null))
  const [shown, setShown] = useState(false)
  const [busy, setBusy] = useState(false)
  const [photoOpen, setPhotoOpen] = useState(false)

  if (!project) return null
  if (!product || !form || product.status !== 'registered') return <NotFound />

  const s = productStats(product, records)
  const set = (changes) => setForm((f) => ({ ...f, ...changes }))
  const dirty = JSON.stringify(form) !== JSON.stringify(product)
  // 기본 가격을 바꾸면 기본 금액 적용 옵션만 같이 바뀐다
  const setBase = (k, v) => setForm((f) => ({ ...f, [k]: v, options: f.options.map((o) => (o.custom ? o : { ...o, [k]: v })) }))
  const setMin = (id, v) => setForm((f) => ({ ...f, options: f.options.map((o) => (o.id === id ? { ...o, min: v } : o)) }))

  const errors = {
    name: !form.name?.trim() && '입력 필요 · 제품명을 적어주세요.',
    material: !form.material?.trim() && '입력 필요 · 소재를 적어주세요.',
    summary: !form.summary?.trim() && '입력 필요 · 제작 의도를 적어주세요.',
    process: !form.process?.trim() && '입력 필요 · 제작 과정을 적어주세요.',
    photos: !(form.photos || []).length && '입력 필요 · 제품 사진을 한 장 이상 남겨주세요.',
    cost: toNum(form.cost) <= 0 && '입력 필요 · 기본 제작원가를 적어주세요.',
    price: toNum(form.price) <= 0 && '입력 필요 · 기본 판매가를 적어주세요.',
  }
  const err = (k) => (shown ? errors[k] || undefined : undefined)
  const bad = Object.values(errors).some(Boolean)

  const baseOpts = form.options.filter((o) => !o.custom)
  const customOpts = form.options.filter((o) => o.custom)
  const samePrice = customOpts.length && customOpts.every((o) => toNum(o.price) === toNum(customOpts[0].price))
  const applied = `기본 금액 적용: ${baseOpts.map(short).join(' · ') || '없음'} / 개별 금액: ${customOpts.map(short).join(' · ') || '없음'}${samePrice ? ` ${toNum(customOpts[0].price).toLocaleString('ko-KR')}원` : ''}`

  const save = async () => {
    if (bad) {
      setShown(true)
      toast('입력할 정보가 남아 있어요.', { tone: 'error' })
      return
    }
    setBusy(true)
    try {
      await simulate(600)
      update((d) => {
        const p = d.products.find((x) => x.id === product.id)
        if (!p) return
        Object.assign(p, {
          name: form.name.trim(),
          material: form.material.trim(),
          summary: form.summary.trim(),
          process: form.process.trim(),
          photos: form.photos,
          cost: toNum(form.cost),
          price: toNum(form.price),
          priceBasis: form.priceBasis,
          options: p.options.map((o) => {
            const n = form.options.find((x) => x.id === o.id) || o
            return { ...o, cost: toNum(n.cost), price: toNum(n.price), min: toNum(n.min) }
          }),
        })
        p.restockAt = p.options.reduce((a, o) => a + (Number(o.min) || 0), 0)
        p.updatedAt = new Date().toISOString()
        touchRecent(d, p, '제품 정보 수정')
      })
      await settle('제품 정보를 저장했어요.')
      go(`/products/${product.id}`)
    } catch (e) {
      setBusy(false)
      toast(e.message, { tone: 'error', action: '다시 시도', onAction: save })
    }
  }

  const cancel = async () => {
    if (dirty && !(await confirmDialog({ title: '수정한 내용을 저장하지 않고 나갈까요?', body: '나가면 이번에 고친 내용은 사라져요.', confirm: '나가기', cancel: '계속 수정' }))) return
    go(`/products/${product.id}`)
  }

  const toTrash = async () => {
    const ok = await confirmDialog({
      title: `${product.name}을 휴지통으로 옮길까요?`,
      body: '휴지통의 제품은 판매·재고 집계에서 제외돼요. 수량 기록은 지우지 않고 보관하며, 제품 휴지통에서 복원할 수 있어요.',
      confirm: '휴지통으로',
      danger: true,
    })
    if (!ok) return
    remove('products', product.id)
    toast(`${product.name}을 휴지통으로 옮겼어요.`)
    go('/products')
  }

  return (
    <AppShell nav="products" title={`${product.name} · 제품 정보 수정`} subtitle="설명·사진·가격을 수정합니다. 재고 수량은 개별 기록으로 관리합니다.">
      <div className="prd-page">
        <section className="prd-section" style={{ gap: 16 }}>
          <h2 className="prd-section__title prd-section__title--20">제품 기본 정보</h2>
          <div className="prd-two prd-two--16" style={{ alignItems: 'start' }}>
            <Field label="제품명" required error={err('name')}>
              {({ id, invalid }) => <Input id={id} className="prd-input" invalid={invalid} value={form.name} onChange={(e) => set({ name: e.target.value })} />}
            </Field>
            <Field label="소재" required error={err('material')}>
              {({ id, invalid }) => <Input id={id} className="prd-input" invalid={invalid} value={form.material} onChange={(e) => set({ material: e.target.value })} />}
            </Field>
          </div>
          <Field label="제작 의도" required error={err('summary')}>
            {({ id, invalid }) => <TextArea id={id} className="prd-input" invalid={invalid} value={form.summary} onChange={(e) => set({ summary: e.target.value })} />}
          </Field>
          <Field label="제작 과정" required error={err('process')} hint="작업 순서대로 적어주세요. 단계마다 줄을 바꿔도 좋아요.">
            {({ id, invalid }) => <TextArea id={id} className="prd-input" invalid={invalid} value={form.process} onChange={(e) => set({ process: e.target.value })} />}
          </Field>
          <div className="prd-row-actions" style={{ alignItems: 'center' }}>
            <div className="prd-photo-item" style={{ flex: 1 }}>
              <Photo src={form.photos?.[0]} alt={`${form.name} 대표 이미지`} />
              <span>
                대표 이미지{form.photos?.length > 1 ? ` · 상세 이미지 ${form.photos.length - 1}장` : ''}
              </span>
            </div>
            <Button onClick={() => setPhotoOpen(true)}>사진 추가·순서 변경</Button>
          </div>
          {err('photos') && <p className="hf-error">{err('photos')}</p>}
        </section>

        <section className="prd-section" style={{ gap: 16 }}>
          <h2 className="prd-section__title prd-section__title--20">기본 가격과 옵션별 적용</h2>
          <div className="prd-two prd-two--16" style={{ alignItems: 'start' }}>
            <Field label="기본 제작원가" error={err('cost')}>
              {({ id, invalid }) => <WonInput id={id} className="prd-input" invalid={invalid} value={form.cost} onChange={(v) => setBase('cost', v)} />}
            </Field>
            <Field label="기본 판매가" error={err('price')}>
              {({ id, invalid }) => <WonInput id={id} className="prd-input" invalid={invalid} value={form.price} onChange={(v) => setBase('price', v)} />}
            </Field>
          </div>
          <p className="prd-text prd-pre">{`${applied}\n기본 가격을 바꾸면 기본 금액 적용 옵션만 변경됩니다. 기존 판매 금액은 유지됩니다.`}</p>
          <div className="prd-choice" role="group" aria-label="가격 정보 기준">
            <Button selected={form.priceBasis !== 'expected'} onClick={() => set({ priceBasis: 'actual' })}>
              실제 기록
            </Button>
            <Button selected={form.priceBasis === 'expected'} onClick={() => set({ priceBasis: 'expected' })}>
              예상 가격
            </Button>
          </div>
        </section>

        <section className="prd-section" style={{ gap: 16 }}>
          <h2 className="prd-section__title prd-section__title--20">수량 정보 · 읽기 전용</h2>
          <div className="prd-metrics">
            <Metric label="제작 수량" value={`${num(s.made)}개`} sub="기록으로 관리" />
            <Metric label="누적 판매량" value={`${num(s.sold)}개`} sub="판매 기록으로 관리" />
            <Metric label="현재 재고" value={`${num(s.stock)}개`} sub="재고 조정으로 관리" />
          </div>
          <p className="prd-text">제작·판매·재고 수량을 변경하려면 제품 상세의 기록 버튼을 이용하세요.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {form.options.map((o) => (
              <Field key={o.id} label={`${optionLabel(o)} · 보충 기준`}>
                {({ id }) => <NumInput id={id} className="prd-input" value={o.min} onChange={(v) => setMin(o.id, v)} />}
              </Field>
            ))}
          </div>
        </section>

        <div className="prd-box prd-box--sq" style={{ border: 0 }}>
          <p className="prd-text-16">연결된 문서는 현재 내용을 유지합니다. 제품 정보 변경을 확인한 뒤 문서에서 반영할 수 있습니다.</p>
        </div>

        <div>
          <Button variant="ghost" onClick={toTrash}>
            제품 휴지통으로
          </Button>
        </div>
      </div>

      <Footer>
        <span style={{ flex: 1 }} />
        <p className="prd-text">기존 제품 정보를 수정합니다. 수량 이력은 유지됩니다.</p>
        <Button variant="ghost" onClick={cancel}>
          취소
        </Button>
        <Button variant="primary" loading={busy} onClick={save}>
          변경 사항 저장
        </Button>
      </Footer>

      {photoOpen && <PhotoOrderModal photos={form.photos || []} name={form.name} onClose={() => setPhotoOpen(false)} onSave={(photos) => set({ photos })} />}
    </AppShell>
  )
}

// 사진 추가·순서 변경: 맨 위 사진이 대표 이미지
function PhotoOrderModal({ photos, name, onClose, onSave }) {
  const [list, setList] = useState(photos)
  const [adding, setAdding] = useState(false)
  const move = (i, d) => {
    const n = [...list]
    ;[n[i], n[i + d]] = [n[i + d], n[i]]
    setList(n)
  }
  if (adding) return <PhotoAddModal count={list.length} onClose={() => setAdding(false)} onAdd={(urls) => setList([...list, ...urls])} />
  return (
    <Modal
      title="사진 추가·순서 변경"
      onClose={onClose}
      width={640}
      actions={
        <>
          <Button variant="ghost" onClick={onClose}>
            취소
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              onSave(list)
              onClose()
            }}
          >
            적용
          </Button>
        </>
      }
    >
      <p className="prd-text c-secondary">맨 위 사진이 대표 이미지가 돼요.</p>
      <div className="prd-order">
        {list.map((src, i) => (
          <div key={i} className="prd-order__item">
            <img src={src} alt={`${name} ${photoCaption(i)}`} />
            <span>{photoCaption(i)}</span>
            <IconButton label="위로" icon={ArrowUp} disabled={i === 0} onClick={() => move(i, -1)} />
            <IconButton label="아래로" icon={ArrowDown} disabled={i === list.length - 1} onClick={() => move(i, 1)} />
            <IconButton label={`${photoCaption(i)} 빼기`} icon={X} onClick={() => setList(list.filter((_, j) => j !== i))} />
          </div>
        ))}
        {!list.length && <p className="prd-text c-tertiary">사진이 없어요. 사진을 한 장 이상 추가해주세요.</p>}
      </div>
      <div>
        <Button icon={ImagePlus} onClick={() => setAdding(true)}>
          사진 추가
        </Button>
      </div>
    </Modal>
  )
}
