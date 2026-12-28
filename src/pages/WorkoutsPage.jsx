import { useMemo, useState } from 'react'
import AsyncView from '../components/AsyncView.jsx'
import Button from '../components/Button.jsx'
import FilterTabs from '../components/FilterTabs.jsx'
import WorkoutList from '../components/WorkoutList.jsx'
import { useWorkouts } from '../hooks/useWorkouts.js'

const FILTERS = [
  { value: 'all', label: '전체' },
  { value: 'cardio', label: '유산소' },
  { value: 'strength', label: '근력' },
]

export default function WorkoutsPage() {
  const { workouts, status, error, reload } = useWorkouts()
  const [filter, setFilter] = useState('all')

  const visible = useMemo(() => {
    if (!workouts || filter === 'all') return workouts ?? []
    return workouts.filter((w) => w[`${filter}_minutes`] > 0)
  }, [workouts, filter])

  return (
    <>
      <div className="page-header">
        <h1>운동 기록</h1>
        <Button to="/workouts/new">새 기록</Button>
      </div>
      <FilterTabs label="운동 종류" options={FILTERS} value={filter} onChange={setFilter} />
      <AsyncView status={status} error={error} onRetry={reload} isEmpty={visible.length === 0}>
        {() => (
          <>
            <p className="count">{visible.length}건</p>
            <WorkoutList workouts={visible} />
          </>
        )}
      </AsyncView>
    </>
  )
}
