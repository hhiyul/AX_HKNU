// 아직 옮기지 않은 화면 자리
import Shell from '../components/Shell.jsx'
import { PageHeading } from '../components/ui.jsx'

export default function Placeholder({ section, title }) {
  return (
    <Shell section={section}>
      <PageHeading title={title} subtitle="HF 화면 반영 예정" />
    </Shell>
  )
}
