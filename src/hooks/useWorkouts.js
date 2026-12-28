import { fetchWorkouts } from '../lib/workoutsApi.js'
import { useAsync } from './useAsync.js'

// 목록 조회
export function useWorkouts() {
  const { data, ...rest } = useAsync(fetchWorkouts)
  return { workouts: data, ...rest }
}
