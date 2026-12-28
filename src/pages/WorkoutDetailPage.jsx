import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import AsyncView from '../components/AsyncView.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import StatTile from '../components/StatTile.jsx'
import { useToast } from '../contexts/ToastContext.jsx'
import { useWorkoutDetail } from '../hooks/useWorkoutDetail.js'
import { formatDate } from '../lib/date.js'
import { totalMinutes } from '../lib/stats.js'
import { deleteWorkout } from '../lib/workoutsApi.js'

export default function WorkoutDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const showToast = useToast()
  const { workout, status, error, reload } = useWorkoutDetail(id)
  const [isConfirming, setIsConfirming] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState(null)

  async function handleDelete() {
    setIsDeleting(true)
    setDeleteError(null)
    try {
      await deleteWorkout(id)
      showToast('기록을 삭제했습니다.')
      navigate('/workouts', { replace: true })
    } catch (err) {
      setDeleteError(err.message)
      setIsDeleting(false)
    }
  }

  return (
    <AsyncView
      status={status}
      error={error}
      onRetry={reload}
      isEmpty={!workout}
      emptyMessage="기록을 찾을 수 없습니다."
      emptyAction={<Button to="/workouts">목록으로</Button>}
    >
      {() => (
        <>
          <div className="page-header">
            <h1>{formatDate(workout.workout_date)}</h1>
          </div>
          <div className="stats">
            <StatTile label="총 시간" value={totalMinutes(workout)} unit="분" />
            <StatTile label="유산소" value={workout.cardio_minutes} unit="분" />
            <StatTile label="근력" value={workout.strength_minutes} unit="분" />
          </div>
          <Card title="메모">
            <p className="memo">{workout.memo || '메모가 없습니다.'}</p>
          </Card>
          {deleteError && (
            <p className="form-error" role="alert">
              {deleteError}
            </p>
          )}
          {isConfirming ? (
            <div className="actions">
              <span>이 기록을 삭제할까요?</span>
              <Button variant="danger" onClick={handleDelete} isLoading={isDeleting}>
                {isDeleting ? '삭제 중' : '삭제'}
              </Button>
              <Button variant="secondary" onClick={() => setIsConfirming(false)} disabled={isDeleting}>
                취소
              </Button>
            </div>
          ) : (
            <div className="actions">
              <Button to={`/workouts/${id}/edit`}>수정</Button>
              <Button variant="danger" onClick={() => setIsConfirming(true)}>
                삭제
              </Button>
              <Button variant="secondary" to="/workouts">
                목록으로
              </Button>
            </div>
          )}
        </>
      )}
    </AsyncView>
  )
}
