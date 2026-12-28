import { today } from './date.js'

export const MAX_MINUTES = 600
export const MAX_MEMO = 200

export function checkMinutes(value) {
  if (value === '') return null // 비워 두면 0분으로 본다
  const n = Number(value)
  if (!Number.isInteger(n) || n < 0 || n > MAX_MINUTES) {
    return `0부터 ${MAX_MINUTES} 사이의 정수로 입력하세요.`
  }
  return null
}

// 문제가 있는 항목만 담은 객체를 돌려준다. 빈 객체면 통과.
export function validateWorkout(values) {
  const errors = {}

  if (!values.workout_date) errors.workout_date = '날짜를 입력하세요.'
  else if (values.workout_date > today()) errors.workout_date = '미래 날짜는 기록할 수 없습니다.'

  const cardio = checkMinutes(values.cardio_minutes)
  const strength = checkMinutes(values.strength_minutes)
  if (cardio) errors.cardio_minutes = cardio
  if (strength) errors.strength_minutes = strength

  if (!cardio && !strength && Number(values.cardio_minutes) + Number(values.strength_minutes) === 0) {
    errors.cardio_minutes = '유산소와 근력 중 하나는 1분 이상 입력하세요.'
  }

  if (values.memo.length > MAX_MEMO) errors.memo = `메모는 ${MAX_MEMO}자까지 쓸 수 있습니다.`

  return errors
}
