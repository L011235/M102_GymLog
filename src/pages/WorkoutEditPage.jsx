import { useNavigate, useParams } from 'react-router'
import AsyncView from '../components/AsyncView.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import WorkoutForm from '../components/WorkoutForm.jsx'
import { useToast } from '../contexts/ToastContext.jsx'
import { useWorkoutDetail } from '../hooks/useWorkoutDetail.js'
import { updateWorkout } from '../lib/workoutsApi.js'

export default function WorkoutEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const showToast = useToast()
  const { workout, status, error, reload } = useWorkoutDetail(id)

  async function handleSubmit(values) {
    await updateWorkout(id, values)
    showToast('기록을 수정했습니다.')
    navigate(`/workouts/${id}`, { replace: true })
  }

  return (
    <>
      <div className="page-header">
        <h1>기록 수정</h1>
      </div>
      <AsyncView
        status={status}
        error={error}
        onRetry={reload}
        isEmpty={!workout}
        emptyMessage="기록을 찾을 수 없습니다."
        emptyAction={<Button to="/workouts">목록으로</Button>}
      >
        {() => (
          <Card>
            <WorkoutForm
              workout={workout}
              submitLabel="수정 저장"
              cancelTo={`/workouts/${id}`}
              onSubmit={handleSubmit}
            />
          </Card>
        )}
      </AsyncView>
    </>
  )
}
