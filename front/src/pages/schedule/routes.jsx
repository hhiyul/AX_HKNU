// 일정(schedule) 화면 경로. { path, element, public?, project? }
//   /schedule?view=month|week|list&date=YYYY-MM-DD
import SchedulePage from './SchedulePage.jsx'

const Main = (p) => <SchedulePage {...p} mode="main" />
const Task = (p) => <SchedulePage {...p} mode="task" />
const Undated = (p) => <SchedulePage {...p} mode="undated" />
const Brand = (p) => <SchedulePage {...p} mode="brand" />
const Trash = (p) => <SchedulePage {...p} mode="trash" />

export const routes = [
  { path: '/schedule', element: Main, project: true },
  { path: '/schedule/task/:id', element: Task, project: true },
  { path: '/schedule/undated', element: Undated, project: true },
  { path: '/schedule/brand', element: Brand, project: true },
  { path: '/schedule/trash', element: Trash, project: true },
]
