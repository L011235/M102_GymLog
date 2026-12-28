import { useId } from 'react'

// 라벨, 입력칸, 에러 메시지를 한 묶음으로 만든다. multiline이면 여러 줄 입력칸이 된다.
export default function Input({ label, error, hint, multiline = false, ...rest }) {
  const id = useId()
  const Field = multiline ? 'textarea' : 'input'
  const message = error ?? hint

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Field
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={message ? `${id}-message` : undefined}
        {...rest}
      />
      {message && (
        <p id={`${id}-message`} className={error ? 'field-error' : 'field-hint'}>
          {message}
        </p>
      )}
    </div>
  )
}
