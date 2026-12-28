import { useCallback } from 'react'
import { fetchWorkout } from '../lib/workoutsApi.js'
import { useAsync } from './useAsync.js'

// 상세 조회: id가 바뀔 때만 request가 새로 만들어져 다시 요청한다
export function useWorkoutDetail(id) {
  const request = useCallback(() => fetchWorkout(id), [id])
  const { data, ...rest } = useAsync(request)
  return { workout: data, ...rest }
}
