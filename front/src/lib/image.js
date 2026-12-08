// 사진 파일을 원본 비율 그대로 줄여서 dataURL 로 (저장 공간 절약)
export function shrinkImage(file, { max = 1200, quality = 0.82 } = {}) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('read'))
    reader.onload = () => {
      // GIF는 줄이면 움직임이 사라지므로 그대로 둔다(서버가 20MB까지 받는다)
      if (file.type === 'image/gif') {
        if (file.size > 20 * 1024 * 1024) return reject(new Error('too-large'))
        return resolve(reader.result)
      }
      const img = new Image()
      img.onerror = () => reject(new Error('image'))
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height))
        const c = document.createElement('canvas')
        c.width = Math.round(img.width * k)
        c.height = Math.round(img.height * k)
        const g = c.getContext('2d')
        // 투명한 PNG 가 JPEG 로 바뀔 때 검게 되지 않게 흰 바탕을 깐다
        g.fillStyle = '#fff'
        g.fillRect(0, 0, c.width, c.height)
        g.drawImage(img, 0, 0, c.width, c.height)
        resolve(c.toDataURL('image/jpeg', quality))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}
