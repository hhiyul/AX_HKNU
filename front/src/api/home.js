// 백엔드 /home (backend/app/routers/home.py, services/home.py)
// { today, recent_docs[], today_tasks[], overdue_tasks[], docs_in_progress[], recommendations[] }
import { get } from './client.js'

export const getHome = (brandId) => get(`/home${brandId ? `?brand_id=${brandId}` : ''}`)
