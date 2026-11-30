// 휴지통 창: 휴지통에 있는 항목을 보여주고 하나씩 복원한다. 문서·일정·정산이 함께 쓴다.
// load() → 항목 목록, describe(item) → { title, meta }, restore(item) → Promise
import { useState } from 'react'
import { useLoad } from '../api/client.js'
import { Button, Dialog, LoadState } from './ui.jsx'

export default function TrashDialog({ title, load, describe, restore, onRestored, onClose }) {
  const res = useLoad(load, [])
  const [busy, setBusy] = useState(null)
  const [error, setError] = useState('')
  const items = res.data || []

  const restoreOne = async (item) => {
    setBusy(item.id)
    setError('')
    try {
      await restore(item)
      res.setData((list) => list.filter((x) => x.id !== item.id))
      onRestored?.(item)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(null)
    }
  }

  return (
    <Dialog title={title} size="medium" onClose={onClose} actions={<Button size={44} onClick={onClose}>닫기</Button>}>
      <LoadState res={res}>
        <div className="trash-list">
          {items.map((item) => {
            const { title: name, meta } = describe(item)
            return (
              <div key={item.id} className="trash-row">
                <div className="table__identity table__grow">
                  <p className="t-control">{name}</p>
                  {meta && <p className="t-ui c-body">{meta}</p>}
                </div>
                <Button disabled={busy !== null} onClick={() => restoreOne(item)}>{busy === item.id ? '복원 중…' : '복원'}</Button>
              </div>
            )
          })}
          {!items.length && <p className="t-control table__empty">휴지통이 비어 있어요.</p>}
        </div>
      </LoadState>
      {error && <p className="t-ui composer__errors" role="alert">{error}</p>}
    </Dialog>
  )
}
