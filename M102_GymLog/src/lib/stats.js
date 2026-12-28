import { daysInMonth } from './date.js'

export const totalMinutes = (w) => w.cardio_minutes + w.strength_minutes

// 한 달치 기록을 요약하고, 차트용으로 1일부터 말일까지 채운다.
export function getMonthStats(workouts, month) {
  const records = workouts.filter((w) => w.workout_date.startsWith(month))
  const byDay = new Map(records.map((w) => [Number(w.workout_date.slice(8)), w]))

  const days = Array.from({ length: daysInMonth(month) }, (_, i) => {
    const record = byDay.get(i + 1)
    return {
      day: i + 1,
      cardio: record?.cardio_minutes ?? 0,
      strength: record?.strength_minutes ?? 0,
    }
  })

  return {
    visits: records.length,
    cardio: records.reduce((sum, w) => sum + w.cardio_minutes, 0),
    strength: records.reduce((sum, w) => sum + w.strength_minutes, 0),
    days,
  }
}
