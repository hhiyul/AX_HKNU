// 07 펀딩 상세페이지 · 08 프로젝트 사업계획서 · 09 브랜드 사업계획서 — 항목별 작성 화면
// HF-DOC-06~09 · fund_F02/F03/F05/F08 · DOC-13 AI 수정안 반영 후 · DOC-15 기존 글 비교 · DOC-16 원본 변경 확인
// HF-DOC-10/11/12 · business_B02~B08 · brand_B02~B08 · 사업계획서 AI 수정안 반영·비교
import { useEffect, useRef, useState } from 'react'
import productPhoto from '../assets/product-bracelet.png'
import ImageEditDialog from '../components/ImageEditDialog.jsx'
import Shell from '../components/Shell.jsx'
import { Button, Choice, Dialog, Toast } from '../components/ui.jsx'
import { go, paths } from '../router.js'

const REF = '참고 · 제품 정보 · 브랜드 소개'
const BREF = '참고 · 브랜드 정보 · 선택한 제품·프로젝트'

// 각 항목: id, chip, title, intro, blocks, ai(AI 패널 대화), aiDraft(수정안)
const FUND = [
  {
    id: 'f01', chip: 'F01 소개', title: 'F01 · 프로젝트 소개', intro: '선택한 제품의 기본 정보는 가져왔어요. 소개글을 직접 쓰거나 AI 도움을 받아보세요.',
    blocks: [
      { t: 'facts', title: '칠보 컬러 팔찌 · 칠보 미니 목걸이', body: '소재: 칠보 장식·은 체인 / 팔찌: S 16cm·M 18cm / 목걸이: 체인 45cm' },
      { t: 'field', key: 'intro', multi: true, label: '프로젝트 소개 · 필수', placeholder: '프로젝트를 시작한 배경과 소개를 작성해주세요.', help: '기록된 사실을 참고하되, 설명 글은 직접 확인해 작성해요.', ai: true },
    ],
    ref: REF,
    ai: { label: '프로젝트 소개 · F01', ask: '프로젝트 소개를 다듬어줘.', answer: '제품의 칠보 소재와 제작 의도를 바탕으로 소개문을 정리했어요. 확인되지 않은 제작 조건은 추가하지 않았어요.', source: '참고 · 제품 정보·브랜드 소개' },
    draft: '칠보의 색을 일상의 장신구로 전하는 팔찌와 목걸이를 소개합니다. 이번 펀딩에서는 제품 구성과 제작·판매 과정을 확인하고 고객 반응을 다음 작업에 활용하려 합니다.',
  },
  {
    id: 'f02', chip: 'F02 특징', title: 'F02 · 제품 특징', intro: '제품 기록에서 가져온 정보를 확인하고 필요한 설명을 보완하세요.',
    blocks: [
      { t: 'field', key: 'spec', label: '소재·규격 · 필수', value: '칠보 장식·은 체인 / 팔찌 S·M, 목걸이 45cm' },
      { t: 'field', key: 'color', label: '컬러·구성 · 필수', value: '레드·블루 / 팔찌·목걸이' },
      { t: 'field', key: 'feature', multi: true, label: '제품의 특징과 사용 장면 · 필수', value: '직접 색을 입힌 칠보 장식으로 일상의 옷차림에 색을 더합니다.', ai: true },
    ],
    ref: REF,
    ai: { label: '제품 특징 · F02', ask: '사용 장면을 더 구체적으로 써줘.', answer: '제품 기록의 소재와 구성을 바탕으로 사용 장면을 보완했어요. 기록에 없는 효능이나 수치는 넣지 않았어요.', source: '참고 · 제품 정보' },
    draft: '직접 색을 입힌 칠보 장식이 출근길 셔츠 소매나 주말의 니트 위에서 작은 포인트가 됩니다. 레드와 블루 두 가지 색으로 옷차림에 맞춰 고를 수 있어요.',
  },
  {
    id: 'f03', chip: 'F03 배경', title: 'F03 · 제작 배경', intro: '왜 만들었고 어떤 제작 과정을 거쳤나요?',
    blocks: [
      { t: 'field', key: 'why', multi: true, label: '제작 의도와 배경 · 필수', value: '매일 사용할 수 있는 작은 장신구로 칠보의 색을 전하고 싶었습니다.', ai: true },
      { t: 'field', key: 'process', label: '제작 과정 · 필수', value: '도안 → 채색·소성 → 체인 조립 → 검수·포장' },
    ],
    ref: REF,
    ai: { label: '제작 배경 · F03', ask: '제작 배경을 공방 이야기로 풀어줘.', answer: '브랜드 소개와 제작 과정을 바탕으로 배경을 정리했어요. 공방의 경력이나 수상 이력처럼 기록에 없는 내용은 넣지 않았어요.', source: '참고 · 브랜드 소개·제품 정보' },
    draft: '온결 공방은 칠보의 깊은 색을 매일 쓰는 물건에 담고 싶었습니다. 도안부터 채색·소성, 체인 조립과 검수까지 공방에서 직접 진행합니다.',
  },
  {
    id: 'f04', chip: 'F04 리워드', title: 'F04 · 리워드 구성', intro: '제품·옵션과 포함 개수를 조합하고 할인 후 펀딩 가격을 정하세요.',
    blocks: [
      { t: 'field', key: 'reward', label: '리워드명 · 필수', value: '팔찌 2개 + 목걸이 1개 세트' },
      { t: 'table', cols: ['제품·옵션', '기본 판매가', '포함 수량', '기본가 합계'], rows: [['팔찌 · 레드/S', '30,000원', '2개', '60,000원'], ['미니 목걸이 · 기본', '50,000원', '1개', '50,000원']] },
      { t: 'button', label: '구성 제품 추가' },
      { t: 'row', fields: [['할인 방식', '할인율'], ['할인율', '10%'], ['제공 수량 · 필수', '30세트']] },
      { t: 'calc', lines: ['기본가 합계 110,000원 − 할인 11,000원'], big: '최종 펀딩 가격 99,000원', note: '제품의 기본 판매가는 유지하고 이 리워드에만 적용해요.' },
      { t: 'button', label: '리워드 추가' },
    ],
    ref: REF,
    ai: { label: '리워드 구성 · F04', ask: '세트 할인율이 적당한지 봐줘.', answer: '기본가 합계와 할인 후 가격을 계산했어요. 할인율은 직접 정하고, 계산은 문서의 리워드 표 기준으로 다시 확인해주세요.', source: '참고 · 제품 판매가' },
  },
  {
    id: 'f05', chip: 'F05 예산', title: 'F05 · 프로젝트 예산', intro: '예상 비용과 산출 근거를 항목별로 확인하세요.',
    blocks: [
      { t: 'field', key: 'goal', label: '펀딩 목표금액 · 필수', value: '5,000,000원' },
      { t: 'table', cols: ['비용 항목', '산출 기준', '기준 단위', '예상 비용'], rows: [['제품 제작비', '제품 원가 합계', '1세트', '42,000원'], ['포장재', '박스·완충재', '1세트', '2,000원'], ['배송비', '출고 배송', '1세트', '4,000원']] },
      { t: 'field', key: 'basis', multi: true, label: '산출 근거와 확인 내용 · 필수', value: '선택한 제품 원가와 견적 자료를 참고해 비용을 확인합니다.', help: '예산은 실제 입출금 내역과 구분해요.', ai: true },
    ],
    ref: '참고 · 제품 원가 · 공방 견적서',
    ai: { label: '프로젝트 예산 · F05', ask: '예산 근거를 정리해줘.', answer: '제품 원가와 공방 견적서를 기준으로 근거를 정리했어요. 실제 입출금 내역은 정산에서 따로 관리돼요.', source: '참고 · 제품 원가·공방 견적서' },
    draft: '제품 제작비는 등록된 옵션별 원가를, 포장재와 배송비는 공방 견적서와 포장 메모를 기준으로 산출했습니다.',
  },
  {
    id: 'f06', chip: 'F06 제작·배송', title: 'F06 · 제작·배송 계획', intro: '단계별 일정과 확인할 조건을 적고 실행할 일을 연결하세요.',
    blocks: [
      { t: 'table', cols: ['단계', '담당·확인처', '예정일', '확정 여부'], rows: [['제작', '온결 공방', '12월 1일', '확정'], ['검수', '온결 공방', '12월 8일', '확정'], ['포장·발송', '협력 공방', '확인 필요', '미확정']] },
      { t: 'field', key: 'ship', multi: true, label: '제작·배송 조건 · 필수', placeholder: '확인한 제작 수량과 발송 조건을 기록해주세요.', help: '미확정 정보가 남으면 문서를 완료할 수 없어요.', ai: true },
      { t: 'button', label: '확인할 일을 할 일로 정리', act: 'task' },
    ],
    ref: '참고 · 제작 기록 · 포장재 납기 기록',
    ai: { label: '제작·배송 계획 · F06', ask: '미확정 일정을 할 일로 정리해줘.', answer: '포장·발송 일정이 아직 확정되지 않았어요. 협력 공방에 확인할 일을 날짜와 함께 등록할 수 있어요.', source: '참고 · 제작 기록·포장재 납기 기록' },
    draft: '제작 수량 100세트는 12월 1일까지 공방에서 제작하고, 12월 8일 검수 후 협력 공방에서 포장·발송합니다. 발송일은 협력 공방 확인 후 안내합니다.',
  },
  {
    id: 'f07', chip: 'F07 이미지', title: 'F07 · 이미지·참고 자료', intro: '제품 사진을 가져와 순서와 설명을 정리하세요.',
    blocks: [
      { t: 'photos', items: ['대표 컷', '디테일 컷'] },
      { t: 'buttons', items: [['이미지 추가'], ['선택 이미지 편집', 'image'], ['앞으로'], ['뒤로'], ['삭제']] },
      { t: 'field', key: 'imgdesc', multi: true, label: '이미지 설명 · 필수', value: '칠보 장식의 색과 팔찌 착용 모습을 보여주는 제품 사진입니다.', help: '문서에 표시할 설명을 적어주세요.', ai: true },
    ],
    ref: REF,
    ai: { label: '이미지·참고 자료 · F07', ask: '이미지 설명을 짧게 다듬어줘.', answer: '사진에 보이는 내용만으로 설명을 줄였어요. 이미지 자르기·회전은 이미지 편집에서 할 수 있어요.', source: '참고 · 제품 사진' },
    draft: '칠보 장식의 색과 착용한 모습을 함께 보여주는 사진입니다.',
  },
  {
    id: 'f08', chip: 'F08 안내', title: 'F08 · 위험·후원자 안내', intro: '변동 가능한 조건과 대응 방법을 확인하세요.',
    blocks: [
      { t: 'field', key: 'risk', multi: true, label: '확인한 위험과 대응 · 필수', placeholder: '제작·배송 과정에서 변동 가능한 조건과 대응 방법을 작성해주세요.', help: '확인되지 않은 내용을 사실처럼 기재하지 않도록 검토해요.', ai: true },
      { t: 'field', key: 'notice', multi: true, label: '후원자 안내 · 필수', placeholder: '진행 상황과 변경 사항을 알릴 방법을 작성해주세요.' },
    ],
    ref: REF,
    ai: { label: '위험·후원자 안내 · F08', ask: '변동 가능한 조건을 정리해줘.', answer: '제작·배송 계획에서 미확정인 포장·발송 일정을 위험 요소로 정리했어요. 대응 방법은 직접 확인해 작성해주세요.', source: '참고 · 제작·배송 계획' },
    draft: '칠보 소성 과정에서 색이 고르지 않으면 재제작으로 발송이 늦어질 수 있습니다. 일정이 바뀌면 후원자에게 바로 알리겠습니다.',
  },
]

const twoFields = (a, av, b, bv) => [
  { t: 'field', key: 'a', multi: true, label: `${a} · 필수`, value: av, ai: true },
  { t: 'field', key: 'b', multi: true, label: `${b} · 필수`, value: bv },
]

const BUSINESS = (brandWide) => [
  {
    id: 'b01', chip: 'B01 요약', title: 'B01 · 사업 요약', intro: '사업의 대상과 제공할 가치를 정리하세요.',
    blocks: [
      { t: 'facts', title: brandWide ? '온결 공방 · 브랜드 전체' : '온결 공방 · 칠보 팔찌 컬렉션', body: brandWide ? '제품 라인업: 칠보 컬러 팔찌 · 칠보 미니 목걸이 / 프로젝트 1개' : '브랜드 소개와 제품 라인업: 칠보 컬러 팔찌 · 칠보 미니 목걸이' },
      ...twoFields('사업 개요', '칠보 제품을 개발하고 펀딩과 온라인 채널로 고객 반응을 확인합니다.', '사업의 목표', '제품의 제작·판매 과정을 정리하고 다음 운영에 활용합니다.'),
    ],
    ref: BREF,
    ai: { label: '사업 요약 · B01', ask: '사업 요약을 한 문단으로 다듬어줘.', answer: '브랜드 소개와 선택한 제품을 바탕으로 요약을 정리했어요. 매출 목표처럼 기록에 없는 수치는 넣지 않았어요.', source: '참고 · 브랜드 정보·선택한 제품' },
    draft: '온결 공방은 직접 색을 입힌 칠보 장신구를 만드는 브랜드입니다. 칠보 컬러 팔찌와 미니 목걸이를 펀딩과 온라인 채널로 선보이고, 고객 반응을 다음 제품 운영에 활용합니다.',
  },
  { id: 'b02', chip: 'B02 고객', title: 'B02 · 고객과 문제', intro: '누구의 어떤 필요를 해결하나요?', blocks: twoFields('주요 고객', '자신의 취향을 표현할 장신구를 찾는 고객', '고객의 필요와 문제', '제품 선택 상황과 필요한 가치를 구체적으로 작성합니다.'), ref: BREF, ai: { label: '고객과 문제 · B02', ask: '고객의 필요를 구체적으로 써줘.', answer: '브랜드 정보의 주요 고객을 기준으로 정리했어요.', source: '참고 · 브랜드 정보' } },
  { id: 'b03', chip: 'B03 시장', title: 'B03 · 시장과 기회', intro: '주장의 근거가 되는 자료를 함께 기록하세요.', blocks: twoFields('시장·기회', '대상 시장과 판매 기회를 자료를 바탕으로 작성합니다.', '근거 자료·출처·조사 시점', '자료명과 출처, 확인한 시점을 입력하세요.'), ref: BREF, ai: { label: '시장과 기회 · B03', ask: '시장 근거를 찾아줘.', answer: '참고 범위에서 시장 규모 자료를 찾지 못했어요. 출처가 있는 자료를 추가하면 근거로 정리할 수 있어요.', source: '참고 · 참고 자료' } },
  { id: 'b04', chip: 'B04 제품', title: 'B04 · 제품과 차별점', intro: '브랜드의 라인업과 현재 제품을 구분해 설명하세요.', blocks: twoFields('제품 설명', '칠보 컬러 팔찌·미니 목걸이의 소재, 규격과 구성을 소개합니다.', '차별점', '직접 색을 입힌 칠보 장식과 제작 경험을 설명합니다.'), ref: BREF, ai: { label: '제품과 차별점 · B04', ask: '차별점을 정리해줘.', answer: '제품 정보의 소재와 제작 과정을 바탕으로 차별점을 정리했어요.', source: '참고 · 제품 정보' } },
  { id: 'b05', chip: 'B05 판매·홍보', title: 'B05 · 판매·홍보 전략', intro: '채널과 실행할 내용을 구체적으로 정리하세요.', blocks: twoFields('판매 채널', '펀딩·온라인 판매', '홍보 실행 계획', '제품 소개글·이미지를 준비하고 게시할 일을 연결합니다.'), ref: BREF, ai: { label: '판매·홍보 전략 · B05', ask: '홍보 계획을 정리해줘.', answer: 'SNS 글과 펀딩 문서를 기준으로 홍보 순서를 정리했어요.', source: '참고 · 문서' } },
  {
    id: 'b06', chip: 'B06 수익·비용', title: 'B06 · 수익·비용 계획', intro: '가격과 수량 가정, 원가 근거를 분리해 작성하세요.',
    blocks: [
      { t: 'table', cols: ['예상 매출 항목', '판매가 가정', '수량 가정', '금액'], rows: [['팔찌', '30,000원', '20개', '600,000원'], ['목걸이', '50,000원', '10개', '500,000원']] },
      { t: 'table', cols: ['비용 항목', '산출 기준', '기준', '예상 비용'], rows: [['제품 제작원가', '원가×수량', '제품별', '420,000원'], ['운영비', '운영 예산', '1회', '80,000원']] },
      { t: 'calc', lines: [], big: '예상 매출 1,100,000원', sub: '예상 비용 500,000원', note: '사업계획서의 가정값 · 실제 정산과 별도로 관리해요.', small: true },
      { t: 'field', key: 'cost', multi: true, label: '원가·비용 근거 · 필수', value: '견적 자료와 원가 기록의 기준을 확인해주세요.', help: '근거를 확인한 뒤 검토 완료로 표시해요.', ai: true },
    ],
    ref: '참고 · 제품 원가 · 견적 자료',
    ai: { label: '수익·비용 계획 · B06', ask: '비용 근거를 정리해줘.', answer: '제품 원가와 견적서를 기준으로 근거를 정리했어요. 가정값은 실제 정산과 따로 관리돼요.', source: '참고 · 제품 원가·견적 자료' },
    draft: '제품 제작원가는 옵션별 원가 기록과 공방 견적서를 기준으로, 운영비는 포장재·배송 예산을 합산했습니다.',
  },
  { id: 'b07', chip: 'B07 일정', title: 'B07 · 추진 일정', intro: '시작·완료 조건과 날짜를 적고 실행할 일을 연결하세요.', blocks: twoFields('추진 일정', '자료 확인 → 문서 검토 → 펀딩 준비 → 홍보 실행', '단계별 확인 기준', '각 단계에 필요한 자료와 완료 기준을 작성합니다.'), ref: BREF, ai: { label: '추진 일정 · B07', ask: '일정을 할 일로 정리해줘.', answer: '단계별 일정을 확인했어요. 날짜가 정해진 단계만 할 일로 등록할 수 있어요.', source: '참고 · 일정' } },
  { id: 'b08', chip: 'B08 운영·검증', title: 'B08 · 운영·검증 계획', intro: '어떻게 운영하고 결과를 확인할지 정리하세요.', blocks: twoFields('운영 방법·역할', '제작·판매·홍보·재고 확인의 담당과 방법을 작성합니다.', '검증·기록 방법', '고객 반응과 판매 기록을 어떤 방식으로 확인할지 작성합니다.'), ref: BREF, ai: { label: '운영·검증 계획 · B08', ask: '검증 방법을 정리해줘.', answer: '판매 기록과 정산 기록을 기준으로 확인 방법을 정리했어요.', source: '참고 · 판매·정산 기록' } },
]

const DOCS = {
  fund: { title: '칠보 팔찌 펀딩 상세페이지', sub: '칠보 팔찌 컬렉션 · 펀딩 상세페이지', sections: FUND, manage: 'fund' },
  business: { title: '칠보 팔찌 제품 사업계획서', sub: '칠보 팔찌 컬렉션 · 프로젝트 사업계획서', sections: BUSINESS(false), manage: 'business' },
  brand: { title: '온결 공방 사업계획서', sub: '브랜드 전체 · 브랜드 사업계획서', sections: BUSINESS(true), manage: 'brand' },
}

// ── 문서 블록 ──────────────────────────────────────────
function Block({ b, values, setValue, onAct }) {
  switch (b.t) {
    case 'facts':
      return <div className="notice notice--roomy"><p className="t-row-title">{b.title}</p><p className="t-control">{b.body}</p></div>
    case 'field': {
      const Tag = b.multi ? 'textarea' : 'input'
      const id = `doc-${b.key}`
      return (
        <div className="field">
          <label className="t-control" htmlFor={id}>{b.label}</label>
          <Tag id={id} className={b.multi ? 'field__input' : 'field__input field__input--line'} placeholder={b.placeholder}
            value={values[b.key] ?? b.value ?? ''} onChange={(e) => setValue(b.key, e.target.value)} />
          {b.help && <p className="t-ui">{b.help}</p>}
        </div>
      )
    }
    case 'table':
      return (
        <div className="table">
          <div className="table__head t-ui">
            <span className="table__grow">{b.cols[0]}</span>
            <span style={{ width: 144 }}>{b.cols[1]}</span><span style={{ width: 96 }}>{b.cols[2]}</span><span style={{ width: 144 }}>{b.cols[3]}</span>
          </div>
          {b.rows.map((r) => (
            <div key={r[0]} className="table__row table__row--input">
              <span className="table__grow t-control">{r[0]}</span>
              <input className="compact-input" style={{ width: 144 }} defaultValue={r[1]} aria-label={`${r[0]} ${b.cols[1]}`} />
              <input className="compact-input" style={{ width: 96 }} defaultValue={r[2]} aria-label={`${r[0]} ${b.cols[2]}`} />
              <input className="compact-input" style={{ width: 144 }} defaultValue={r[3]} aria-label={`${r[0]} ${b.cols[3]}`} />
            </div>
          ))}
        </div>
      )
    case 'row':
      return (
        <div className="field-row">
          {b.fields.map(([l, v]) => (
            <div key={l} className="field">
              <label className="t-control" htmlFor={`doc-${l}`}>{l}</label>
              <input id={`doc-${l}`} className="field__input field__input--line" defaultValue={v} />
            </div>
          ))}
        </div>
      )
    case 'calc':
      return (
        <div className="notice notice--roomy">
          {b.lines.map((l) => <p key={l} className="t-control">{l}</p>)}
          <p className={b.small ? 't-row-title' : 't-section'}>{b.big}</p>
          {b.sub && <p className="t-control">{b.sub}</p>}
          <p className="t-ui">{b.note}</p>
        </div>
      )
    case 'button':
      return <div className="btn-row"><Button onClick={() => onAct(b.act)}>{b.label}</Button></div>
    case 'buttons':
      return (
        <div className="btn-row">
          {b.items.map(([l, act]) => <Button key={l} onClick={() => onAct(act)}>{l}</Button>)}
        </div>
      )
    case 'photos':
      return (
        <div className="row row--top">
          {b.items.map((m) => (
            <div key={m} className="photo" style={{ width: 240 }}>
              <div className="photo__image"><img src={productPhoto} alt={m} /></div>
              <p className="t-ui">{m}</p>
            </div>
          ))}
        </div>
      )
    default:
      return null
  }
}

function SectionCard({ s, values, setValue, onSave, onAi, onAct, saved, refEl }) {
  return (
    <section className="doc-section" id={s.id} ref={refEl}>
      <h2 className="t-section">{s.title}</h2>
      <p className="t-control">{s.intro}</p>
      {s.blocks.map((b, i) => <Block key={i} b={b} values={values} setValue={setValue} onAct={onAct} />)}
      <p className="t-ui">{s.ref}</p>
      <div className="row">
        <p className="t-ui" style={{ flex: 1 }}>{saved ? '항목 저장됨 · 직접 검토 필요' : '작성 내용 저장됨 · 직접 검토 필요'}</p>
        <Button tone="blue" onClick={onSave}>항목 저장</Button>
        <Button tone="soft" onClick={onAi}>AI 도움</Button>
      </div>
    </section>
  )
}

// HF-DOC-15 기존 글과 수정안 비교
function CompareDialog({ section, before, after, onClose, onApply }) {
  return (
    <Dialog title="기존 글과 수정안을 비교하세요." size="compare" onClose={onClose}
      actions={<><Button onClick={onClose}>취소</Button><Button tone="blue" onClick={onApply}>확인하고 반영</Button></>}>
      <p className="t-control">반영 대상 · {section.title.replace(' · ', ' ')}</p>
      <div className="compare">
        <div className="compare__card">
          <p className="t-row-title">기존 글</p>
          <p className="t-control">{before || '프로젝트를 시작한 배경과 소개를 작성해주세요.'}</p>
        </div>
        <div className="compare__card compare__card--ai">
          <p className="t-row-title">AI 수정안</p>
          <p className="t-control">{after}</p>
        </div>
      </div>
      <p className="t-ui">반영 후 직접 수정·저장·검토할 수 있어요.</p>
    </Dialog>
  )
}

// HF-DOC-16 제품 원본 정보 변경 확인
function SourceChangeDialog({ onClose }) {
  return (
    <Dialog title="제품 정보가 변경됐어요." size="task" onClose={onClose}
      actions={<><Button size={44} onClick={onClose}>현재 문서 유지</Button><Button size={44} tone="ink" onClick={onClose}>변경 확인 후 문서로</Button></>}>
      <p className="t-control">칠보 컬러 팔찌 · M 옵션 판매가</p>
      <div className="compare">
        <div className="compare__card"><p className="t-ui">문서에 남아 있는 금액</p><p className="t-heading">30,000원</p></div>
        <div className="compare__card compare__card--ai"><p className="t-ui">현재 제품 정보</p><p className="t-heading">35,000원</p></div>
      </div>
      <p className="t-control">문서 내용은 유지돼요. 변경된 값을 확인하고 직접 반영해주세요.</p>
    </Dialog>
  )
}

export default function DocEditor({ type = 'fund', section = 'f01', dialog }) {
  const doc = DOCS[type] || DOCS.fund
  const sections = doc.sections
  const [active, setActive] = useState(sections.find((s) => s.id === section)?.id || sections[0].id)
  const [values, setValues] = useState({})
  const [saved, setSaved] = useState({})
  const [applied, setApplied] = useState(false)
  const [open, setOpen] = useState(dialog || null)
  const [toast, setToast] = useState('')
  const [chat, setChat] = useState([])
  const [draft, setDraft] = useState('')
  const refs = useRef({})
  const cur = sections.find((s) => s.id === active) || sections[0]
  const aiField = cur.blocks.find((b) => b.ai)
  const key = (k) => `${active}.${k}`

  useEffect(() => {
    refs.current[section]?.scrollIntoView({ block: 'start' })
  }, [section])

  const jump = (id) => {
    setActive(id)
    refs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const setValue = (sid) => (k, v) => setValues({ ...values, [`${sid}.${k}`]: v })
  const sectionValues = (sid) => Object.fromEntries(Object.entries(values).filter(([k]) => k.startsWith(`${sid}.`)).map(([k, v]) => [k.split('.')[1], v]))
  const reviewed = Object.keys(saved).length

  const apply = () => {
    if (aiField && cur.draft) setValues({ ...values, [key(aiField.key)]: cur.draft })
    setApplied(true)
    setOpen(null)
  }
  const send = (e) => {
    e.preventDefault()
    if (!draft.trim()) return
    setChat([...chat, draft.trim()])
    setDraft('')
  }

  return (
    <Shell section="docs">
      <div className="editor">
        <div className="editor__doc">
          <header className="editor__header">
            <div className="row">
              <div className="table__identity" style={{ flex: 1 }}>
                <h1 className="t-section">{doc.title}</h1>
                <p className="t-ui">{doc.sub}</p>
              </div>
              <Button href={paths.docManage(doc.manage)}>문서 관리</Button>
              <Button href={type === 'fund' ? paths.docPick('fund') : paths.docPick(type)}>참고 제품</Button>
              <Button tone="ink" href={paths.review(type)}>검토하기</Button>
            </div>
            <div className="row t-ui">
              <p style={{ flex: 1 }}>{applied ? 'AI 수정안 반영됨 · 저장 전' : '변경 내용 저장됨'}</p>
              <p>직접 확인 {reviewed}/{sections.length}</p>
            </div>
            <div className="choice-row choice-row--tight choice-row--scroll">
              {sections.map((s) => <Choice key={s.id} selected={active === s.id} onClick={() => jump(s.id)}>{s.chip}</Choice>)}
            </div>
          </header>
          <div className="editor__scroll">
            <div className="editor__content">
              {sections.map((s) => (
                <SectionCard key={s.id} s={s} values={sectionValues(s.id)} setValue={setValue(s.id)}
                  saved={saved[s.id]} refEl={(el) => { refs.current[s.id] = el }}
                  onSave={() => { setSaved({ ...saved, [s.id]: true }); setApplied(false); setToast('항목을 저장했어요.') }}
                  onAi={() => setActive(s.id)}
                  onAct={(a) => {
                    if (a === 'task') go(`${paths.conversation('c1')}?s=clarify&dialog=task`)
                    if (a === 'image') setOpen('image')
                  }} />
              ))}
            </div>
          </div>
        </div>

        <aside className="ai-panel" aria-label="AI 도움">
          <div className="ai-panel__context">
            <div className="row">
              <p className="t-row-title" style={{ flex: 1 }}>AI 도움</p>
              <Button href={paths.library}>참고 자료</Button>
            </div>
            <p className="t-ui c-body">{cur.ai.label}</p>
          </div>
          <div className="ai-panel__scroll">
            <p className="ai-panel__ask">{cur.ai.ask}</p>
            <div className="ai-panel__answer">
              <p className="t-control">{cur.ai.answer}</p>
              <p className="t-ui c-body">{cur.ai.source}</p>
            </div>
            <div className="btn-row btn-row--tight" style={{ alignSelf: 'stretch' }}>
              {cur.draft && <Button tone="ink" onClick={() => setOpen('compare')}>수정안 비교</Button>}
              <Button onClick={() => go(`${paths.conversation('c1')}?s=clarify&dialog=task`)}>할 일로 정리</Button>
            </div>
            {chat.map((m, i) => (
              <div key={i} className="stack-8" style={{ alignSelf: 'stretch' }}>
                <p className="ai-panel__ask" style={{ alignSelf: 'flex-end' }}>{m}</p>
                <p className="t-ui c-body">답변을 작성하고 있어요. 작성 중인 문서는 그대로 유지돼요.</p>
              </div>
            ))}
          </div>
          <form className="ai-panel__composer" onSubmit={send}>
            <input className="compact-input" style={{ flex: 1 }} placeholder="바꿀 내용을 입력하세요." aria-label="AI에게 요청"
              value={draft} onChange={(e) => setDraft(e.target.value)} />
            <Button size={44} type="submit" disabled={!draft.trim()}>보내기</Button>
          </form>
        </aside>
      </div>
      {open === 'compare' && cur.draft && (
        <CompareDialog section={cur} before={aiField && (values[key(aiField.key)] ?? aiField.value)} after={cur.draft}
          onClose={() => setOpen(null)} onApply={apply} />
      )}
      {open === 'source' && <SourceChangeDialog onClose={() => setOpen(null)} />}
      {open && open.startsWith('image') && (
        <ImageEditDialog initial={{ crop: open === 'image-crop', rotate: open === 'image-rotate' ? 90 : 0, preset: open === 'image-warm' ? '따뜻한' : open === 'image-mono' ? '흑백' : '원본' }}
          onClose={() => setOpen(null)} onApply={() => { setOpen(null); setToast('편집본을 적용했어요.') }} />
      )}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}
