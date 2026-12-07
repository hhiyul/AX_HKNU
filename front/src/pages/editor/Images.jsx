// 사진 단계: 이미지 고르기 · 추가 · 편집 · 제외
import { useRef } from 'react'
import { Button } from '../../ui/kit.jsx'
import { toast } from '../../ui/overlay.jsx'
import { imageStyle } from './lib.js'

// 올린 사진을 1600px 안으로 줄여 저장한다 (브라우저 저장 공간을 아끼려고)
function readImage(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader()
    fr.onerror = reject
    fr.onload = () => {
      const img = new Image()
      img.onerror = reject
      img.onload = () => {
        const k = Math.min(1, 1600 / Math.max(img.width, img.height))
        const c = document.createElement('canvas')
        c.width = Math.round(img.width * k)
        c.height = Math.round(img.height * k)
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
        resolve(c.toDataURL('image/jpeg', 0.85))
      }
      img.src = fr.result
    }
    fr.readAsDataURL(file)
  })
}

export const imageRole = (i) => (i === 0 ? '대표 이미지' : '상세 이미지')

export function DocImage({ image, className = '' }) {
  const e = image.edit || {}
  return (
    <div className={`ed-img ${className}`}>
      <img src={image.src} alt="" style={imageStyle(e)} />
    </div>
  )
}

export default function Images({ images, selId, onSelect, onAdd, onEdit, onExclude, error }) {
  const input = useRef(null)
  const pick = async (e) => {
    const files = [...(e.target.files || [])].filter((f) => f.type.startsWith('image/'))
    e.target.value = ''
    if (!files.length) return
    if (files.some((f) => f.size > 20 * 1024 * 1024)) return toast('사진이 너무 커요. 20MB 이하로 올려 주세요.', { tone: 'error' })
    try {
      onAdd(await Promise.all(files.map(readImage)))
    } catch {
      toast('사진을 읽지 못했어요. 다른 사진으로 다시 시도해 주세요.', { tone: 'error' })
    }
  }
  return (
    <>
      {images.length > 0 && (
        <div className="ed-images" role="listbox" aria-label="문서 이미지">
          {images.map((im, i) => {
            const on = im.id === selId
            return (
              <button
                type="button"
                role="option"
                aria-selected={on}
                key={im.id}
                className={`ed-image ${on ? 'is-on' : ''}`}
                onClick={() => onSelect(im.id)}
              >
                <DocImage image={im} />
                <span className="t-14r">
                  {imageRole(i)}
                  {on ? ' · 선택됨' : ''}
                </span>
              </button>
            )
          })}
        </div>
      )}
      <div className="ed-row8">
        <Button regular onClick={() => input.current?.click()}>
          이미지 추가
        </Button>
        <Button regular disabled={!selId} onClick={onEdit}>
          선택 이미지 편집
        </Button>
        <Button regular disabled={!selId} onClick={onExclude}>
          선택 이미지 제외
        </Button>
        <input ref={input} type="file" accept="image/*" multiple hidden onChange={pick} />
      </div>
      {error && (
        <p className="ed-error" role="alert">
          {error}
        </p>
      )}
    </>
  )
}
