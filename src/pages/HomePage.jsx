import { useMemo, useState } from 'react'
import AsyncView from '../components/AsyncView.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import StatTile from '../components/StatTile.jsx'
import WorkoutChart from '../components/WorkoutChart.jsx'
import { useWorkouts } from '../hooks/useWorkouts.js'
import { shiftMonth, today } from '../lib/date.js'
import { getMonthStats } from '../lib/stats.js'

export default function HomePage() {
  const { workouts, status, error, reload } = useWorkouts()
  const thisMonth = today().slice(0, 7)
  const [month, setMonth] = useState(thisMonth)

  // 기록이나 선택한 달이 바뀔 때만 다시 계산한다
  const stats = useMemo(() => getMonthStats(workouts ?? [], month), [workouts, month])
  const [year, monthNumber] = month.split('-').map(Number)

  return (
    <>
      <div className="page-header">
        <h1>
          {year}년 {monthNumber}월
        </h1>
        <div className="actions">
          <Button variant="secondary" onClick={() => setMonth(shiftMonth(month, -1))}>
            이전 달
          </Button>
          <Button
            variant="secondary"
            onClick={() => setMonth(shiftMonth(month, 1))}
            disabled={month >= thisMonth}
          >
            다음 달
          </Button>
        </div>
      </div>
      <AsyncView
        status={status}
        error={error}
        onRetry={reload}
        isEmpty={workouts?.length === 0}
        emptyAction={<Button to="/workouts/new">첫 기록 등록</Button>}
      >
        {() => (
          <>
            <div className="stats">
              <StatTile label="방문" value={stats.visits} unit="회" />
              <StatTile label="유산소" value={stats.cardio} unit="분" />
              <StatTile label="근력" value={stats.strength} unit="분" />
            </div>
            <Card title="날짜별 운동 시간">
              {stats.visits > 0 ? (
                <WorkoutChart key={month} days={stats.days} />
              ) : (
                <EmptyState message="이 달에는 표시할 데이터가 없습니다." />
              )}
            </Card>
          </>
        )}
      </AsyncView>
    </>
  )
}
