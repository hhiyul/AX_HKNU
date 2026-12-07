// 홈·제품 섹션에서 같이 쓰는 작은 부품
import { useRef, useState } from 'react'
import { ImagePlus, X } from 'lucide-react'
import { Button, IconButton, num } from '../../ui/kit.jsx'
import { Modal, toast } from '../../ui/overlay.jsx'
import { go } from '../../lib/router.js'
import { STEPS, stepDone, productLine, draftNote, draftLink, allDone } from './model.js'

export function Summary({ title, sub }) {
  return (
    <div className="prd-sum">
      <p className="prd-sum__title">{title}</p>
      <p className="prd-sum__sub">{sub}</p>
    </div>
  )
}

export function Metric({ label, value, sub, lg }) {
  return (
    <div className={`prd-metric ${lg ? 'prd-metric--lg' : ''}`}>
      <p className="prd-metric__label">{label}</p>
      <p className="prd-metric__value">{value}</p>
      <p className="prd-metric__sub">{sub}</p>
    </div>
  )
}

export function Badge({ children, low }) {
  return <span className={`prd-badge ${low ? 'prd-badge--low' : ''}`}>{children}</span>
}

// 제품 표의 한 줄: 등록 완료 / 보충 필요 / 작성 중
export function ProductRow({ p, stats }) {
  if (p.status === 'draft') {
    const ready = allDone(p)
    return (
      <div className="prd-tr">
        <div className="prd-c-id">
          <strong>{p.name || '이름 없는 제품'}</strong>
          <span>{draftNote(p)}</span>
        </div>
        <span className="prd-c-104 prd-dash">—</span>
        <span className="prd-c-120 prd-dash">—</span>
        <span className="prd-c-104 prd-dash">—</span>
        <span className="prd-c-120 prd-c-center">
          <Badge>{ready ? '등록 대기' : '입력 필요'}</Badge>
        </span>
        <span className="prd-c-96">
          <Button className="prd-btn-36" onClick={() => go(ready ? `/products/new/3?draft=${p.id}` : draftLink(p))}>
            {ready ? '등록 전 확인' : '이어서 입력'}
          </Button>
        </span>
      </div>
    )
  }
  return (
    <div className="prd-tr">
      <div className="prd-c-id">
        <strong>{p.name}</strong>
        <span>{productLine(p)}</span>
      </div>
      <span className="prd-c-104">{num(stats.today)}개</span>
      <span className="prd-c-120">{num(stats.sold)}개</span>
      <span className={`prd-c-104 ${stats.low ? 'prd-low' : ''}`}>{num(stats.stock)}개</span>
      <span className="prd-c-120 prd-c-center">
        <Badge low={stats.low}>{stats.low ? '보충 필요' : '등록 완료'}</Badge>
      </span>
      <span className="prd-c-96">
        <Button className="prd-btn-36" onClick={() => go(`/products/${p.id}`)}>
          제품 정보
        </Button>
      </span>
    </div>
  )
}

export function ProductTableHead({ white, cols = ['오늘 판매량', '누적 판매량', '현재 재고', '상태'] }) {
  return (
    <div className={`prd-tr prd-tr--head ${white ? 'prd-tr--head-white' : ''}`}>
      <span className="prd-c-id">제품</span>
      <span className="prd-c-104">{cols[0]}</span>
      <span className="prd-c-120">{cols[1]}</span>
      <span className="prd-c-104">{cols[2]}</span>
      <span className="prd-c-120 prd-c-center">{cols[3]}</span>
      <span className="prd-c-96" />
    </div>
  )
}

// 제품 등록 3단계 표시
export function StepBar({ product, current, onGo }) {
  return (
    <nav className="prd-steps" aria-label="제품 등록 단계">
      {STEPS.map((s) => {
        const done = s.n !== current && stepDone(product, s.n)
        const reachable = s.n < current || (product && STEPS.slice(0, s.n - 1).every((x) => stepDone(product, x.n)))
        return (
          <button
            key={s.n}
            type="button"
            className="prd-step"
            aria-current={s.n === current ? 'step' : undefined}
            disabled={!reachable || s.n === current}
            onClick={() => onGo(s.n)}
          >
            <span className="prd-step__n">{s.n}</span>
            <span className="prd-step__label">
              {s.label}
              {done && <small>입력 완료</small>}
            </span>
          </button>
        )
      })}
    </nav>
  )
}

export function Footer({ children, text, error }) {
  return (
    <>
      <div className="prd-footer-space" aria-hidden="true" />
      <div className="prd-footer">
        <div className="prd-footer__in">
          {text !== undefined && <p className={`prd-footer__text ${error ? 'prd-footer__text--error' : ''}`}>{text}</p>}
          {children}
        </div>
      </div>
    </>
  )
}

export function Photo({ src, alt }) {
  if (!src) return <div className="prd-photo prd-photo--empty">사진 없음</div>
  return <img className="prd-photo" src={src} alt={alt} />
}

export const photoCaption = (i) => (i === 0 ? '대표 이미지' : '상세 이미지')

// 사진 파일을 줄여서 dataURL 로 (브라우저 저장 공간 절약)
function shrink(file, max = 1200) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('read'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('image'))
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height))
        const c = document.createElement('canvas')
        c.width = Math.round(img.width * k)
        c.height = Math.round(img.height * k)
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
        resolve(c.toDataURL('image/jpeg', 0.82))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

// 제품 사진 추가 (GL / ADD PRODUCT PHOTO → PRODUCT PHOTO READY)
export function PhotoAddModal({ onClose, onAdd }) {
  const input = useRef(null)
  const [files, setFiles] = useState([])
  const [over, setOver] = useState(false)
  const [busy, setBusy] = useState(false)
  const pick = (list) => {
    const ok = [...list].filter((f) => /image\/(jpeg|png)/.test(f.type))
    if (!ok.length) return toast('JPG, PNG 이미지를 선택해 주세요.', { tone: 'error' })
    setFiles(ok)
  }
  const add = async () => {
    setBusy(true)
    try {
      const urls = await Promise.all(files.map((f) => shrink(f)))
      onAdd(urls)
      onClose()
    } catch {
      toast('사진을 읽지 못했어요. 다른 사진을 선택해 주세요.', { tone: 'error' })
    } finally {
      setBusy(false)
    }
  }
  if (files.length)
    return (
      <Modal
        title="추가할 사진을 확인하세요."
        onClose={onClose}
        width={560}
        actions={
          <>
            <Button variant="ghost" onClick={() => setFiles([])}>
              다시 선택
            </Button>
            <Button variant="primary" loading={busy} onClick={add}>
              사진 추가
            </Button>
          </>
        }
      >
        <div className="prd-thumbs">
          {files.slice(0, 6).map((f) => (
            <img key={f.name + f.size} src={URL.createObjectURL(f)} alt={f.name} />
          ))}
        </div>
        <p className="prd-text">
          {files.length === 1 ? files[0].name : `${files[0].name} 외 ${files.length - 1}장`} · {files.length}개 선택됨
        </p>
      </Modal>
    )
  return (
    <Modal title="제품 사진 추가" onClose={onClose} width={560} actions={<Button variant="ghost" onClick={onClose}>취소</Button>}>
      <div
        className={`prd-drop ${over ? 'prd-drop--over' : ''}`}
        onDragOver={(e) => {
          e.preventDefault()
          setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setOver(false)
          pick(e.dataTransfer.files)
        }}
      >
        <ImagePlus size={32} aria-hidden />
        <p>이미지를 끌어 놓거나 파일을 선택하세요.</p>
        <Button onClick={() => input.current?.click()}>파일 선택</Button>
        <small>JPG, PNG 이미지</small>
        <input ref={input} type="file" accept="image/jpeg,image/png" multiple hidden onChange={(e) => pick(e.target.files)} />
      </div>
    </Modal>
  )
}

// 사진 목록 (지우기 가능)
export function PhotoGrid({ photos, onRemove, name }) {
  return (
    <div className="prd-photos">
      {photos.map((src, i) => (
        <div key={i} className="prd-photo-item">
          <Photo src={src} alt={`${name || '제품'} ${photoCaption(i)}`} />
          <span>{photoCaption(i)}</span>
          {onRemove && <IconButton className="prd-photo-item__remove" label={`${photoCaption(i)} 빼기`} icon={X} onClick={() => onRemove(i)} />}
        </div>
      ))}
    </div>
  )
}
