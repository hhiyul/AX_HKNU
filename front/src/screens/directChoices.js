// 미리 정한 선택지 + '직접 입력'. 직접 입력을 고르면 입력 칸이 열리고, 쉼표로 여러 개를 적을 수 있다.
import { useState } from 'react'

export const DIRECT = '직접 입력'
export const splitList = (text) =>
  text
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

/* presets 밖의 값은 직접 입력으로 본다. values 가 저장할 값이다. */
export function useDirectChoices(presets, initial = []) {
  const [picked, setPicked] = useState(() => initial.filter((v) => presets.includes(v)))
  const [text, setText] = useState(() => initial.filter((v) => !presets.includes(v)).join(', '))
  const [direct, setDirect] = useState(() => initial.some((v) => !presets.includes(v)))
  const typed = direct ? splitList(text) : []
  const onChips = (next) => {
    setDirect(next.includes(DIRECT))
    setPicked(next.filter((v) => v !== DIRECT))
  }
  return {
    selected: direct ? [...picked, DIRECT] : picked,
    onChips,
    direct,
    text,
    setText,
    values: [...new Set([...picked, ...typed])],
    incomplete: direct && typed.length === 0,
  }
}
