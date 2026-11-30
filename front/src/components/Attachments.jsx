// 채팅 사진·파일 첨부. 서버 규칙: PNG·JPEG·WebP 사진, TXT·MD·DOCX 문서, 파일당 2MB, 프로젝트당 20개.
// 고른 파일은 먼저 프로젝트 자료(/assets)로 올리고, 메시지에는 asset_ids만 붙인다.
import { fileUrl, uploadFile } from '../api/library.js'

export const PHOTO_ACCEPT = '.png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp'
export const FILE_ACCEPT = '.txt,.md,.docx,text/plain,text/markdown,application/vnd.openxmlformats-officedocument.wordprocessingml.document'
export const MAX_FILE_BYTES = 2 * 1024 * 1024

export const isImage = (asset) => asset.mime_type?.startsWith('image/')

// 고른 파일들을 올리고 { assets, errors } 를 돌려준다. 크기는 먼저 걸러 불필요한 업로드를 막는다.
export async function uploadAttachments(projectId, fileList, kind) {
  const assets = []
  const errors = []
  for (const file of fileList) {
    if (file.size > MAX_FILE_BYTES) {
      errors.push(`${file.name}: 파일은 2MB까지 올릴 수 있어요.`)
      continue
    }
    try {
      assets.push(await uploadFile(file, { projectId, assetType: kind === 'photo' ? 'product_image' : 'document' }))
    } catch (err) {
      errors.push(`${file.name}: ${err.message || '올리지 못했어요.'}`)
    }
  }
  return { assets, errors }
}

const FileIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" />
  </svg>
)

// 메시지에 붙은 파일. 사진은 작은 미리보기, 그 밖의 파일은 이름 칩. 누르면 새 탭에서 원본을 연다.
// onRemove가 있으면 보내기 전 첨부(지울 수 있음)다.
export function FileChips({ items, onRemove, align }) {
  if (!items?.length) return null
  const cls = ['attachments', align === 'end' && 'attachments--end'].filter(Boolean).join(' ')
  return (
    <div className={cls}>
      {items.map((item) => (
        <div key={item.id} className={isImage(item) ? 'attachment-photo' : 'attachment-chip'}>
          <a href={fileUrl(item.id)} target="_blank" rel="noopener noreferrer" title={item.file_name}>
            {isImage(item)
              ? <img src={fileUrl(item.id)} alt={item.file_name} loading="lazy" />
              : <><FileIcon /><span>{item.file_name}</span></>}
          </a>
          {onRemove && (
            <button type="button" className="attachment-remove" aria-label={`${item.file_name} 첨부 취소`}
              onClick={() => onRemove(item.id)}>×</button>
          )}
        </div>
      ))}
    </div>
  )
}
