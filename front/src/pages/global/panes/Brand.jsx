// 설정 · 브랜드 (Figma 'GL / 브랜드'). 수정은 브랜드 설정 화면(/settings/brand/edit)에서.
import { go } from '../../../lib/router.js'
import { useCurrent } from '../../../data/store.js'
import { Button, Empty } from '../../../ui/kit.jsx'
import { Act, Row, Sec } from '../parts.jsx'
import { resetBrandDraft } from '../BrandEdit.jsx'

export default function Brand() {
  const { brand } = useCurrent()
  if (!brand)
    return (
      <div className="gl-set__scroll">
        <div className="gl-pane">
          <p className="gl-desc">여러 프로젝트에서 함께 사용할 브랜드 정보를 관리해요.</p>
          <Sec>현재 브랜드</Sec>
          <Empty
            title="아직 브랜드가 없어요."
            body="브랜드를 만들면 여러 프로젝트에서 함께 참고할 수 있어요."
            action={
              <Button variant="primary" onClick={() => go('/brand/new/1')}>
                브랜드 만들기
              </Button>
            }
          />
        </div>
      </div>
    )
  return (
    <div className="gl-set__scroll">
      <div className="gl-pane">
        <p className="gl-desc">여러 프로젝트에서 함께 사용할 브랜드 정보를 관리해요.</p>
        <Sec>현재 브랜드</Sec>
        <Row label="브랜드 이름" value={brand.name} desc="현재 작업실에서 선택한 브랜드예요." />
        <Row label="한 줄 소개" tall desc={brand.intro || '아직 적지 않았어요.'} />
        <Row label="주요 작업 분야" value={(brand.fields || []).join(' · ') || '—'} desc="브랜드에서 주로 만드는 제품과 작업 분야예요." />
        <Sec>공통 정보와 프로젝트</Sec>
        <Row label="브랜드 정보 사용 범위" value="브랜드 공통" desc="이 브랜드에 속한 프로젝트와 문서에서 함께 참고해요." />
        <Row label="브랜드 기본 정보" desc="브랜드 이름·소개·작업 분야를 확인하고 수정해요.">
          <Act
            onClick={() => {
              resetBrandDraft()
              go('/settings/brand/edit')
            }}
          >
            수정
          </Act>
        </Row>
        <Row label="프로젝트" desc="브랜드에 속한 프로젝트를 선택하고 작업을 이어가요.">
          <Act onClick={() => go('/projects')}>보기</Act>
        </Row>
      </div>
    </div>
  )
}
