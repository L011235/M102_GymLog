import { supabase } from './supabase.js'

// Supabase와 통신하는 코드는 이 파일에만 둔다.
const COLUMNS = 'id, workout_date, cardio_minutes, strength_minutes, memo'

// Postgres 오류 코드
const DUPLICATE = '23505' // unique 제약 위반
const INVALID_ID = ['22P02', '22003'] // /workouts/abc 처럼 숫자가 아닌 id

function toError(error) {
  if (error.code === DUPLICATE) {
    return new Error('이 날짜의 기록이 이미 있습니다. 기존 기록을 수정해 주세요.')
  }
  return new Error('요청에 실패했습니다. 다시 시도하세요.')
}

export async function fetchWorkouts() {
  const { data, error } = await supabase
    .from('workouts')
    .select(COLUMNS)
    .order('workout_date', { ascending: false })
  if (error) throw toError(error)
  return data
}

// 기록이 없으면 null을 돌려준다.
export async function fetchWorkout(id) {
  const { data, error } = await supabase.from('workouts').select(COLUMNS).eq('id', id).maybeSingle()
  if (error) {
    if (INVALID_ID.includes(error.code)) return null
    throw toError(error)
  }
  return data
}

export async function createWorkout(values) {
  const { data, error } = await supabase.from('workouts').insert(values).select(COLUMNS).single()
  if (error) throw toError(error)
  return data
}

export async function updateWorkout(id, values) {
  const { data, error } = await supabase
    .from('workouts')
    .update(values)
    .eq('id', id)
    .select(COLUMNS)
    .single()
  if (error) throw toError(error)
  return data
}

export async function deleteWorkout(id) {
  const { error } = await supabase.from('workouts').delete().eq('id', id)
  if (error) throw toError(error)
}
