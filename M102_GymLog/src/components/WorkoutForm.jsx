import { useState } from 'react'
import { today } from '../lib/date.js'
import { checkMinutes, MAX_MEMO, MAX_MINUTES, validateWorkout } from '../lib/validateWorkout.js'
import Button from './Button.jsx'
import Input from './Input.jsx'

function toFormValues(workout) {
  if (!workout) return { workout_date: today(), cardio_minutes: '', strength_minutes: '', memo: '' }
  return {
    workout_date: workout.workout_date,
    cardio_minutes: String(workout.cardio_minutes),
    strength_minutes: String(workout.strength_minutes),
    memo: workout.memo,
  }
}

// 등록과 수정이 함께 쓰는 폼. 저장 방법은 부모가 onSubmit으로 넘긴다.
export default function WorkoutForm({ workout, submitLabel, cancelTo, onSubmit }) {
  const [values, setValues] = useState(() => toFormValues(workout))
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // 총 시간은 입력값에서 계산할 수 있으므로 state로 따로 두지 않는다
  const isValidMinutes = !checkMinutes(values.cardio_minutes) && !checkMinutes(values.strength_minutes)
  const total = Number(values.cardio_minutes) + Number(values.strength_minutes)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateWorkout(values)
    setErrors(nextErrors)
    setSubmitError(null)
    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    try {
      await onSubmit({
        workout_date: values.workout_date,
        cardio_minutes: Number(values.cardio_minutes),
        strength_minutes: Number(values.strength_minutes),
        memo: values.memo.trim(),
      })
    } catch (error) {
      setSubmitError(error.message)
      setIsSubmitting(false)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {submitError && (
        <p className="form-error" role="alert">
          {submitError}
        </p>
      )}
      <Input
        label="날짜 (필수)"
        name="workout_date"
        type="date"
        max={today()}
        value={values.workout_date}
        onChange={handleChange}
        error={errors.workout_date}
      />
      <div className="field-row">
        <Input
          label="유산소 (분)"
          name="cardio_minutes"
          type="number"
          inputMode="numeric"
          min="0"
          max={MAX_MINUTES}
          placeholder="0"
          value={values.cardio_minutes}
          onChange={handleChange}
          error={errors.cardio_minutes}
        />
        <Input
          label="근력 (분)"
          name="strength_minutes"
          type="number"
          inputMode="numeric"
          min="0"
          max={MAX_MINUTES}
          placeholder="0"
          value={values.strength_minutes}
          onChange={handleChange}
          error={errors.strength_minutes}
        />
      </div>
      <p className="total-preview">
        총 운동 시간 <strong>{isValidMinutes ? `${total}분` : '계산할 수 없음'}</strong>
      </p>
      <Input
        label="메모 (선택)"
        name="memo"
        multiline
        rows={3}
        value={values.memo}
        onChange={handleChange}
        error={errors.memo}
        hint={`${values.memo.length}/${MAX_MEMO}자`}
      />
      <div className="actions">
        <Button type="submit" isLoading={isSubmitting}>
          {isSubmitting ? '저장 중' : submitLabel}
        </Button>
        <Button variant="secondary" to={cancelTo}>
          취소
        </Button>
      </div>
    </form>
  )
}
