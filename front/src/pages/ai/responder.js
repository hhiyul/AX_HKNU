// 가짜 AI 답변: 요청 문장의 낱말을 보고 Figma 예시 답변 중 하나를 고른다.
// 돌려주는 값: { text, refs[], card?, nav?, title? }
import { alive, getState } from '../../data/store.js'

export const SCOPES = [
  { key: 'brand', group: 'brand', label: '브랜드 소개·말투·공통 자료' },
  { key: 'product', group: 'project', label: (p) => `제품 정보 · ${p || '등록한 제품'}` },
  { key: 'docs', group: 'project', label: '문서 · 펀딩·사업계획서·SNS 글' },
  { key: 'refs', group: 'project', label: '참고 자료 · 포장 메모·견적서·거래처' },
  { key: 'tasks', group: 'project', label: '할 일·정산 기록' },
]
export const ALL_SCOPES = SCOPES.map((s) => s.key)

export const PRESETS = [
  { icon: 'search', text: '포장 메모에서 확인할 내용만 찾아줘' },
  { icon: 'intro', text: '제품 소개를 더 짧고 쉽게 다듬어줘' },
  { icon: 'list', text: '이 제품의 특징과 제작 의도를 정리해줘' },
]

export const TASKS_REQUEST = '확인할 내용을 할 일로 정리해줘.'

function mainProduct(projectId) {
  const s = getState()
  const list = alive(s.products).filter((p) => p.projectId === projectId && p.status !== 'draft')
  return list.find((p) => p.id === 'prd-1') || list[0] || null
}

function findContact(name) {
  const s = getState()
  return alive(s.references).find((r) => r.kind === 'contact' && (r.title || '').includes(name)) || null
}

const refPacking = () => {
  const s = getState()
  const r = alive(s.references).find((x) => /포장/.test(x.title || ''))
  return {
    id: r?.id || 'ref-packing',
    title: '포장재 납기 확인',
    body: '발주·도착 시점 확인이 필요한 참고 기록이에요.',
    scope: '현재 프로젝트 · 참고 기록',
    link: r ? `/docs/refs/${r.id}` : '/docs/refs?tab=record',
  }
}
const refProduct = (p) => ({
  id: p?.id || 'ref-product',
  title: p?.name || '칠보 컬러 팔찌',
  body: '소재·제작 의도가 기록된 제품 정보예요. 원본에서 내용을 확인하세요.',
  scope: '현재 프로젝트 · 제품 정보',
  link: p ? `/products/${p.id}` : '/products',
})

// 대화 제목: 프리셋은 짧은 이름, 그 밖에는 첫 질문을 줄여서
export function titleFor(text) {
  if (/포장/.test(text)) return '포장 메모 확인'
  if (/소개/.test(text) && /짧|쉽|다듬/.test(text)) return '팔찌 소개 다듬기'
  if (/특징|제작 의도/.test(text)) return '제품 특징 정리'
  if (/SNS|인스타|게시글/.test(text)) return 'SNS 글 준비'
  if (/연락처|거래처/.test(text)) return '거래처 기록 찾기'
  if (/할 일|일정/.test(text)) return '할 일 정리'
  const t = text.replace(/\s+/g, ' ').trim()
  return t.length > 20 ? `${t.slice(0, 20)}…` : t || '새 대화'
}

export function respond(text, { projectId, scope = ALL_SCOPES, images = 0 } = {}) {
  const q = text.replace(/\s+/g, ' ')

  // 글 없이 사진만 보낸 경우
  if (images && !q.trim()) {
    return {
      text: `사진 ${images}장을 받았어요.\n이 사진으로 무엇을 도와드릴지 적어주세요. 예를 들어 제품 소개 문구 쓰기, SNS 글 초안 만들기, 사진 속 제품 특징 정리하기 같은 요청을 할 수 있어요.`,
      refs: [],
    }
  }
  const product = mainProduct(projectId)
  const pname = product?.name || '칠보 컬러 팔찌'
  const noRefs = scope.length === 0

  // 기록에 없는 거래처
  const who = q.match(/([가-힣A-Za-z0-9]+공방)/)?.[1]
  if (/연락처|거래처|담당자/.test(q) && who && who !== '칠보 제작 공방' && !/지난번|어디/.test(q) && !findContact(who)) {
    return {
      text: `현재 참고 범위에서 ‘${who}’과 일치하는 거래처 기록을 찾지 못했어요.\n다른 이름으로 기록했는지 알려주시거나, 참고 범위를 확인해보세요. 새 거래처라면 자료를 추가할 수 있어요.`,
      refs: [],
      card: { type: 'notFound', name: who },
    }
  }

  // 거래처 기록 찾기
  if (/연락처|거래처|어디에 적어/.test(q)) {
    const c = findContact('칠보') || findContact('공방')
    const name = c?.title || '칠보 제작 공방'
    const phone = c?.contact?.phone
    const person = c?.contact?.name
    const memo = c?.body || '시제품 제작과 제작 수량 확인 담당'
    const link = c ? `/docs/refs/${c.id}` : '/docs/refs?tab=contact'
    return {
      text: `브랜드 공통 자료에서 ‘${name}’ 거래처 기록을 찾았어요.\n${phone || person ? '담당자와 연락처를 함께 확인할 수 있어요. 원본에서 최신 내용인지 확인해주세요.' : '담당자와 연락처는 아직 입력되지 않았어요. 기록에 있는 메모를 확인하거나, 원본에서 연락처를 보완할 수 있어요.'}`,
      refs: [{ id: c?.id || 'ref-contact', title: name, body: memo, scope: '브랜드 공통 · 거래처 기록', link }],
      card: {
        type: 'record',
        title: name,
        lines: [`담당자·연락처: ${[person, phone].filter(Boolean).join(' · ') || '미입력'}`, `메모: ${memo}`],
        meta: '브랜드 공통 · 거래처 기록',
        link,
      },
    }
  }

  // 할 일로 정리
  if (/할 일/.test(q) && /정리|등록|만들|추가/.test(q) && !/포장 메모/.test(q)) {
    return {
      text: '확인할 내용을 두 가지 할 일로 정리했어요.\n내용과 날짜는 AI 제안이에요. 등록 전에 바꾸고, 필요한 할 일만 선택할 수 있어요.',
      refs: [refPacking()],
      card: {
        type: 'tasks',
        items: [
          { title: '공방 제작 수량·기간 확인', date: '2026-12-08' },
          { title: '제품 검수·포장·포장재 납기 확인', date: '2026-12-10' },
        ],
      },
      nav: { title: 'AI가 제안한 할 일·날짜', body: '12월 8일 · 공방 제작 수량·기간 확인\n12월 10일 · 제품 검수·포장·포장재 납기 확인' },
    }
  }

  // 일정으로 옮길 준비 사항
  if (/일정/.test(q) && /추가|정리|옮/.test(q)) {
    return {
      text: '일정으로 옮길 준비 사항을 정리했어요.\n\n1. 공방 제작 가능 수량·기간 확인\n이번에 제작할 수량과 추가 제작에 필요한 기간을 확인해요.\n\n2. 제품 검수·포장 일정 확인\n제품 검수가 끝나는 날짜와 포장을 시작할 수 있는 날짜를 확인해요.\n\n3. 포장재 납기 확인\n포장재 도착 예정일을 확인하고 포장 일정과 맞춰요.\n\n아직 확인하지 않은 날짜는 비워두세요.\n실제 날짜를 확인한 뒤 선택한 항목을 일정에 등록할 수 있어요.',
      refs: [refPacking(), refProduct(product)],
      nav: { title: '일정으로 옮길 준비 사항', body: '제작 수량·기간, 검수·포장, 포장재 납기를\n일정에 올릴 수 있게 정리했어요.' },
    }
  }

  // SNS 초안
  if (/SNS|인스타|게시글|소개 글|소개글/.test(q) && !/짧|쉽/.test(q)) {
    return {
      text: `SNS 소개 글 초안을 정리했어요.\n\n손끝에서 완성한 작은 색의 조각, ${pname}.\n칠보의 색과 질감을 살린 포인트에 가벼운 체인을 더했어요.\n원하는 길이로 조절해 일상에서 편하게 착용할 수 있어요.\n\n함께 준비할 사진\n• 칠보의 색이 잘 보이는 대표 사진\n• 팔찌의 길이와 크기를 알 수 있는 착용 사진\n• 마감과 체인을 확인할 수 있는 상세 사진\n\n게시 전에는 실제 제품 정보와 사진이 맞는지 확인해주세요.`,
      refs: [refProduct(product)],
      nav: { title: '칠보 팔찌 SNS 글 초안', body: '칠보의 색과 질감을 소개하는 글이에요.\n대표 사진과 착용 사진을 함께 준비해요.' },
    }
  }

  // 포장 메모 + 다음 할 일
  if (/포장/.test(q) && /할 일|다음/.test(q)) {
    return {
      text: noRefs
        ? '공방에 확인할 내용은 세 가지예요.\n\n• 제작 가능 수량과 추가 제작에 걸리는 기간\n• 제품 검수·포장에 필요한 기간\n• 포장재 발주일과 도착 예정일\n\n확인한 내용은 펀딩 문서의 제작·배송 계획에 반영할 수 있어요.\n필요하면 확인할 일을 날짜와 함께 정리해드릴게요.'
        : '**기록에서 확인한 내용**\n‘포장재 납기 확인’ 기록에는 발주·도착 시점 확인이 필요한 것으로 남아 있어요.\n\n**AI 제안**\n• 제작 가능 수량과 추가 제작 기간\n• 제품 검수·포장 기간\n• 포장재 발주일과 도착 예정일을 공방에 확인해보세요.\n\n구체적인 수량·기간·날짜는 아직 자료에서 확인하지 못했어요.\n확인한 내용과 날짜를 검토한 뒤 필요한 항목만 할 일로 등록할 수 있어요.',
      refs: noRefs ? [] : [refPacking(), refProduct(product)],
      nav: { title: '공방에 확인할 내용', body: '포장재 납기 기록을 바탕으로\n공방에 확인할 세 가지를 정리했어요.' },
    }
  }

  // 포장 메모
  if (/포장/.test(q)) {
    return {
      text: '공방에는 제작·검수·포장재 순서로 확인하면 좋아요.\n\n1. 제작 수량과 기간\n현재 제작 가능한 수량과 추가 제작 소요 기간을 확인해주세요.\n\n2. 검수와 포장\n제품 검수에 필요한 시간과 포장 작업을 시작할 수 있는 날짜를 확인해주세요.\n\n3. 포장재 준비\n포장재 발주일과 도착 예정일을 확인해주세요.\n\n확인한 날짜를 일정에 기록하면 다음 준비 사항을 이어서 관리할 수 있어요.',
      refs: noRefs ? [] : [refPacking()],
      nav: { title: '공방에 확인할 내용', body: '제작 수량·기간, 검수와 포장, 포장재 준비를\n순서대로 정리했어요.' },
    }
  }

  // 소개 다듬기
  if (/소개/.test(q) && /짧|쉽|다듬|고쳐/.test(q)) {
    return {
      text: `${pname} 소개를 짧고 쉽게 다듬었어요.\n\n**다듬은 소개**\n일상 옷차림에 작은 색의 포인트가 되는 칠보 팔찌예요.\n${product?.material ? `${product.material}으로 가볍게 만들었어요.` : '가벼운 체인으로 편하게 착용할 수 있어요.'}\n\n**바꾼 점**\n• 한 문장에 한 가지 내용만 담았어요.\n• 어려운 표현 대신 착용 장면이 떠오르는 말을 골랐어요.\n\n제품 정보에 반영하기 전에 실제 내용과 맞는지 확인해주세요.`,
      refs: noRefs ? [] : [refProduct(product)],
      nav: { title: '팔찌 소개 다듬기', body: '짧고 쉬운 문장으로 고친 소개와\n바꾼 점을 정리했어요.' },
    }
  }

  // 제품 특징·제작 의도
  if (/특징|제작 의도|정리/.test(q) && product) {
    const opts = [...new Set((product.colors || []).filter(Boolean))].join('·')
    const sizes = (product.sizes || []).map((x) => String(x).split(' ')[0]).join('·')
    return {
      text: `${pname}의 특징과 제작 의도를 정리했어요.\n\n**제작 의도**\n${product.summary || '제작 의도가 아직 입력되지 않았어요.'}\n\n**특징**\n• 소재: ${product.material || '미입력'}\n${opts ? `• 색상: ${opts}\n` : ''}${sizes ? `• 크기: ${sizes}\n` : ''}${product.process ? `• 제작 과정: ${product.process}\n` : ''}\n이 내용은 펀딩 상세페이지나 SNS 글의 제품 소개에 활용할 수 있어요.`,
      refs: noRefs ? [] : [refProduct(product)],
      nav: { title: '제품 특징과 제작 의도', body: '제품 정보에 기록된 소재·옵션·제작 과정을\n바탕으로 정리했어요.' },
    }
  }

  return {
    text: noRefs
      ? '참고 자료 없이 답변할게요.\n\n요청하신 내용을 정리하려면 관련 제품이나 자료가 필요해요. 참고 범위를 다시 선택하거나, 확인하고 싶은 내용을 조금 더 자세히 적어주세요.'
      : `요청하신 내용을 현재 프로젝트 자료에서 확인했어요.\n\n• ${pname} 정보와 등록된 문서를 기준으로 볼 수 있어요.\n• 구체적인 날짜·수량은 자료에 없으면 임의로 채우지 않아요.\n\n확인하고 싶은 제품이나 문서를 알려주시면 더 정확하게 정리해드릴게요.`,
    refs: noRefs ? [] : [refProduct(product)],
  }
}
