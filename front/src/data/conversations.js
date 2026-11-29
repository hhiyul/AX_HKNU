// HF-AI-04~10·14, 실패 요청 수정, 일정·정산에서 새 채팅 — 대화 장면 데이터.
// 블록 종류: user · ai(text, source) · sources(버튼) · answerActions · card · notice · note · context

const ASK = '포장 메모를 보고, 공방에 확인할 내용과 다음 할 일을 정리해줘.'
const ANSWER = `공방에 확인할 내용은 세 가지예요.

• 제작 가능 수량과 추가 제작에 걸리는 기간
• 제품 검수·포장에 필요한 기간
• 포장재 발주일과 도착 예정일

확인한 내용은 펀딩 문서의 제작·배송 계획에 반영할 수 있어요.
필요하면 확인할 일을 날짜와 함께 정리해드릴게요.`

const SCHEDULE_CONTEXT = {
  type: 'context',
  title: '칠보 팔찌 컬렉션 · 현재 보이는 11월 일정',
  body: '11월 달력에 표시된 할 일과 완료 상태',
  action: ['일정으로 돌아가기', '/schedule'],
}

export const scenarios = {
  // HF-AI-04 일반 대화·다음 작업
  answer: {
    placeholder: '이어서 질문하거나 다음 작업을 요청하세요.',
    blocks: [
      { type: 'user', text: ASK },
      { type: 'ai', text: ANSWER, source: '참고 · 포장재 납기 확인 / 칠보 컬러 팔찌 제품 정보' },
      { type: 'sources', label: '참고 자료 2개 보기' },
      { type: 'answerActions' },
    ],
  },
  // HF-AI-05 지난 대화 이어가기
  past: {
    title: '공방 제작 일정 확인',
    placeholder: '지난 대화에 이어서 요청할 내용을 적어주세요.',
    blocks: [
      { type: 'notice', title: '11월 22일의 대화', body: '이전 질문과 답변을 그대로 불러왔어요. 이어서 이야기하거나 현재 참고 정보를 확인할 수 있어요.' },
      { type: 'user', text: '공방에 제작 일정을 확인하려고 해. 어떤 내용을 준비하면 좋을까?' },
      { type: 'ai', text: '제품별 필요한 수량과 제작 소요 기간, 검수와 포장 일정을 구분해서 확인하면 좋아요. 포장재가 준비되는 날짜도 함께 기록해두세요.' },
      { type: 'card', title: '기존 답변의 기준을 확인해주세요.', body: '과거 답변은 당시의 기록을 기준으로 남아 있어요. 현재 제품·자료가 변경됐다면 원본을 확인한 뒤 이어서 요청하세요.', actions: [['현재 참고 정보 확인', 'context']] },
    ],
  },
  // HF-AI-06 기록 찾기·원본 확인
  record: {
    placeholder: '찾은 기록에 대해 이어서 물어보세요.',
    blocks: [
      { type: 'user', text: '지난번 공방 연락처를 어디에 적어뒀지?' },
      { type: 'ai', text: '브랜드 공통 자료에서 ‘칠보 제작 공방’ 거래처 기록을 찾았어요.\n담당자와 연락처는 아직 입력되지 않았어요. 기록에 있는 메모를 확인하거나, 원본에서 연락처를 보완할 수 있어요.' },
      { type: 'record', title: '칠보 제작 공방', body: '담당자·연락처: 미입력\n메모: 시제품 제작과 제작 수량 확인 담당', meta: '브랜드 공통 · 거래처 기록', action: ['원본 보기', '/docs/library/contact'] },
      { type: 'buttons', items: [['거래처 기록 열기', '/docs/library/contact', 'ink'], ['거래처 이름·메모 복사', 'copy']] },
      { type: 'note', text: '기록에 없는 연락처는 임의로 채우지 않아요.' },
    ],
  },
  // HF-AI-07 일치하는 기록 없음
  notFound: {
    placeholder: '기록했을 법한 다른 이름이나 단서를 적어주세요.',
    blocks: [
      { type: 'user', text: '빛공방 담당자 연락처 찾아줘.' },
      { type: 'ai', text: '현재 참고 범위에서 ‘빛공방’과 일치하는 거래처 기록을 찾지 못했어요.\n다른 이름으로 기록했는지 알려주시거나, 참고 범위를 확인해보세요. 새 거래처라면 자료를 추가할 수 있어요.' },
      { type: 'buttons', items: [['참고 범위 확인', 'scope'], ['거래처 자료 추가', '/docs/library/add'], ['대화 기록 검색', 'search']] },
    ],
  },
  // HF-AI-08 날짜 확인 후 할 일 연결
  clarify: {
    placeholder: '다른 날짜나 추가 조건이 있으면 알려주세요.',
    blocks: [
      { type: 'user', text: '공방 확인과 촬영 준비를 할 일로 등록하고 싶어.' },
      { type: 'ai', text: '등록하기 전에 두 작업의 날짜를 확인할게요.\n공방에 확인할 내용과 촬영 준비를 선택하고, 다음 화면에서 각각의 날짜를 수정한 뒤 함께 등록할 수 있어요.' },
      { type: 'notice', title: '날짜 제안 · 확인 후 등록', body: '공방에 납품일 확인: 11월 27일\n촬영 준비 사항 정리: 11월 28일', actions: [['내용·날짜 확인하기', 'task', 'ink'], ['먼저 더 이야기하기', 'focus']] },
    ],
  },
  // HF-AI-09 답변 생성 중
  generating: {
    generating: true,
    placeholder: '답변을 작성하고 있어요.',
    blocks: [
      { type: 'user', text: ASK },
      { type: 'ai', text: '현재 프로젝트의 제품 정보와 포장 메모를 확인하고 있어요.\n공방에 확인할 항목을 정리하는 중이에요.' },
      { type: 'note', text: '답변 작성 중 · 입력한 요청과 이전 대화는 유지돼요.' },
    ],
  },
  // HF-AI-09A 생성 중지·부분 답변 보존
  stopped: {
    placeholder: '요청을 바꾸거나 대화를 이어가세요.',
    blocks: [
      { type: 'user', text: ASK },
      { type: 'ai', text: '공방에는 제작 가능 수량과 소요 기간을 확인하면 좋겠어요.' },
      { type: 'notice', title: '답변 생성을 중지했어요.', body: '작성된 부분과 입력한 요청은 남아 있어요. 이어서 생성하거나 다른 요청을 보낼 수 있어요.', actions: [['이어서 생성', 'resume']] },
    ],
  },
  // HF-AI-10 응답 실패·재시도
  error: {
    keepDraft: ASK,
    placeholder: '',
    blocks: [
      { type: 'user', text: ASK },
      { type: 'notice', big: true, title: '답변을 불러오지 못했어요.', body: '입력한 요청과 이전 대화는 유지했어요. 다시 시도하거나 요청을 수정해주세요.', actions: [['다시 시도', 'retry', 'ink'], ['요청 수정하기', 'edit']] },
    ],
  },
  // HF-AI · 실패한 요청을 대화에서 수정
  edit: {
    headerAction: true,
    hideComposer: true,
    blocks: [
      { type: 'user', text: ASK },
      { type: 'editRequest', text: ASK },
    ],
  },
  // HF-AI · 수정한 요청으로 답변 생성 중
  editGenerating: {
    generating: true,
    placeholder: '답변을 작성하고 있어요.',
    blocks: [
      { type: 'user', text: '포장 메모를 보고, 공방에 납품일을 확인할 질문만 정리해줘.' },
      { type: 'ai', text: '수정한 요청으로 납품일 확인 질문을 정리하고 있어요.' },
      { type: 'note', text: '답변 작성 중 · 수정한 요청과 이전 대화는 유지돼요.' },
    ],
  },
  // HF-AI · 수정한 요청의 답변
  editAnswer: {
    placeholder: '이어서 질문하거나 다음 작업을 요청하세요.',
    blocks: [
      { type: 'user', text: '포장 메모를 보고, 공방에 납품일을 확인할 질문만 정리해줘.' },
      { type: 'ai', text: '공방에 납품일을 확인할 때 아래 세 가지를 물어보세요.\n\n• 현재 요청 수량을 언제까지 납품할 수 있나요?\n• 검수와 포장 기간도 납품 일정에 포함되나요?\n• 일정이 바뀌면 언제까지 알려주실 수 있나요?' },
      { type: 'sources', label: '참고 자료 2개 보기' },
      { type: 'answerActions' },
    ],
  },
  // HF-AI · 수정한 요청의 생성 중지
  editStopped: {
    placeholder: '요청을 바꾸거나 대화를 이어가세요.',
    blocks: [
      { type: 'user', text: '포장 메모를 보고, 공방에 납품일을 확인할 질문만 정리해줘.' },
      { type: 'ai', text: '공방에 납품일을 확인할 때 아래 질문을 물어보세요.\n\n• 현재 요청 수량을 언제까지 납품할 수 있나요?' },
      { type: 'notice', title: '답변 생성을 중지했어요.', body: '작성된 부분과 수정한 요청은 남아 있어요. 이어서 생성하거나 다른 요청을 보낼 수 있어요.', actions: [['이어서 생성', 'resume']] },
    ],
  },
  // HF-AI-14 할 일 등록 후 대화 복귀
  taskSaved: {
    placeholder: '등록한 일에 대해 더 요청하거나 다른 작업을 이어가세요.',
    blocks: [
      { type: 'user', text: '제안한 두 가지 일을 확인했어. 일정에 등록해줘.' },
      { type: 'ai', text: '일정에서 날짜와 완료 여부를 확인할 수 있어요.' },
      { type: 'notice', title: '할 일 2개 등록됨', body: '11월 27일 · 공방에 납품일 최종 확인\n11월 28일 · 촬영 준비 사항 정리', actions: [['등록된 할 일 보기', 'registered', 'ink'], ['펀딩 문서 이어가기', '/docs/fund/f01']] },
    ],
  },
  // HF · 일정·정산을 참고한 답변
  scheduleAnswer: {
    scope: '칠보 팔찌 컬렉션 · 현재 보이는 11월 일정',
    placeholder: '이어서 질문하거나 다음 작업을 요청하세요.',
    blocks: [
      SCHEDULE_CONTEXT,
      { type: 'user', text: '지금 보이는 일정에서 먼저 할 일을 정리해줘.' },
      { type: 'ai', text: '먼저 제품 사진 촬영 준비를 확인하세요. 촬영 전에 필요한 제품과 소품을 정리하면 다음 일정이 잡기 쉬워요. 포장재 발주 전에는 재고와 납기를 확인해두세요.' },
    ],
  },
}

// 일정·정산에서 연 새 채팅 (HF · 일정·정산에서 새 채팅)
export const contextStarts = {
  schedule: {
    title: '일정을 보고 무엇을 도와드릴까요?',
    context: SCHEDULE_CONTEXT,
    draft: '지금 보이는 일정에서 먼저 할 일을 정리해줘.',
    scope: '칠보 팔찌 컬렉션 · 현재 보이는 11월 일정',
    next: 'scheduleAnswer',
  },
  finance: {
    title: '정산을 보고 무엇을 도와드릴까요?',
    context: {
      type: 'context',
      title: '칠보 팔찌 컬렉션 · 11월 정산',
      body: '보던 기간의 수입·지출과 아직 받지 못한 돈',
      action: ['정산으로 돌아가기', '/finance'],
    },
    draft: '이번 달 정산에서 먼저 확인할 일을 정리해줘.',
    scope: '칠보 팔찌 컬렉션 · 11월 정산',
    next: 'scheduleAnswer',
  },
}
