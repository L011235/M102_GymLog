import { memo } from 'react'
import { Link } from 'react-router'
import { formatDate } from '../lib/date.js'
import { totalMinutes } from '../lib/stats.js'

// props가 그대로면 다시 그리지 않는다. 필터를 바꿔도 남아 있는 항목은 재렌더링되지 않는다.
const WorkoutItem = memo(function WorkoutItem({ workout }) {
  return (
    <li>
      <Link to={`/workouts/${workout.id}`} className="workout-item">
        <div>
          <p className="workout-date">{formatDate(workout.workout_date)}</p>
          <p className="workout-meta">
            유산소 {workout.cardio_minutes}분, 근력 {workout.strength_minutes}분
          </p>
          {workout.memo && <p className="workout-memo">{workout.memo}</p>}
        </div>
        <strong>{totalMinutes(workout)}분</strong>
      </Link>
    </li>
  )
})

export default function WorkoutList({ workouts }) {
  return (
    <ul className="workout-list">
      {workouts.map((workout) => (
        <WorkoutItem key={workout.id} workout={workout} />
      ))}
    </ul>
  )
}
