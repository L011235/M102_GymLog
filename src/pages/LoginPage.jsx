import { useState } from 'react'
import { Navigate, useLocation } from 'react-router'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import Input from '../components/Input.jsx'
import Loading from '../components/Loading.jsx'
import { useAuth } from '../contexts/AuthContext.jsx'
import { signIn, signUp } from '../lib/authApi.js'

export default function LoginPage() {
  const { user, isLoading } = useAuth()
  const location = useLocation()
  const [mode, setMode] = useState('signIn')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState(null)
  const [notice, setNotice] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (isLoading) return <Loading message="로그인 상태를 확인하는 중입니다." />
  // 로그인에 성공하면 user가 바뀌고, 다시 렌더링되면서 원래 가려던 화면으로 이동한다
  if (user) return <Navigate to={location.state?.from ?? '/'} replace />

  const isSignUp = mode === 'signUp'

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!/^\S+@\S+\.\S+$/.test(email)) nextErrors.email = '이메일 주소를 정확히 입력하세요.'
    if (!password) nextErrors.password = '비밀번호를 입력하세요.'
    else if (isSignUp && password.length < 6) nextErrors.password = '6자 이상 입력하세요.'
    setErrors(nextErrors)
    setSubmitError(null)
    setNotice(null)
    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    try {
      if (isSignUp) {
        const { needsConfirm } = await signUp(email, password)
        if (needsConfirm) setNotice('인증 메일을 보냈습니다. 메일의 링크를 누른 뒤 로그인하세요.')
      } else {
        await signIn(email, password)
      }
    } catch (error) {
      setSubmitError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  function toggleMode() {
    setMode(isSignUp ? 'signIn' : 'signUp')
    setErrors({})
    setSubmitError(null)
    setNotice(null)
  }

  return (
    <div className="narrow">
      <div className="page-header">
        <h1>{isSignUp ? '회원가입' : '로그인'}</h1>
      </div>
      <Card>
        <form className="form" onSubmit={handleSubmit} noValidate>
          {submitError && (
            <p className="form-error" role="alert">
              {submitError}
            </p>
          )}
          {notice && (
            <p className="form-notice" role="status">
              {notice}
            </p>
          )}
          <Input
            label="이메일"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />
          <Input
            label="비밀번호"
            type="password"
            autoComplete={isSignUp ? 'new-password' : 'current-password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />
          <Button type="submit" isLoading={isSubmitting}>
            {isSubmitting ? '처리 중' : isSignUp ? '가입하기' : '로그인'}
          </Button>
          <Button variant="secondary" onClick={toggleMode} disabled={isSubmitting}>
            {isSignUp ? '이미 계정이 있습니다' : '계정 만들기'}
          </Button>
        </form>
      </Card>
    </div>
  )
}
