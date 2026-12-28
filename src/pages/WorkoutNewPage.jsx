import { useNavigate } from 'react-router'
import Card from '../components/Card.jsx'
import WorkoutForm from '../components/WorkoutForm.jsx'
import { useToast } from '../contexts/ToastContext.jsx'
import { createWorkout } from '../lib/workoutsApi.js'

export default function WorkoutNewPage() {
  const navigate = useNavigate()
  const showToast = useToast()

  async function handleSubmit(values) {
    const created = await createWorkout(values)
    showToast('기록을 저장했습니다.')
    navigate(`/workouts/${created.id}`, { replace: true })
  }

  return (
    <>
      <div className="page-header">
        <h1>새 기록</h1>
      </div>
      <Card>
        <WorkoutForm submitLabel="저장" cancelTo="/workouts" onSubmit={handleSubmit} />
      </Card>
    </>
  )
}
