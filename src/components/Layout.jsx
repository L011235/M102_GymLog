import { useState } from 'react'
import { NavLink, Outlet } from 'react-router'
import { useAuth } from '../contexts/AuthContext.jsx'
import { useToast } from '../contexts/ToastContext.jsx'
import { signOut } from '../lib/authApi.js'
import Button from './Button.jsx'

export default function Layout() {
  const { user } = useAuth()
  const showToast = useToast()
  const [isSigningOut, setIsSigningOut] = useState(false)

  async function handleSignOut() {
    setIsSigningOut(true)
    try {
      await signOut()
      showToast('로그아웃했습니다.')
    } catch (error) {
      showToast(error.message)
    } finally {
      setIsSigningOut(false)
    }
  }

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <NavLink to="/" className="logo">
            헬스장 기록
          </NavLink>
          <nav aria-label="주요 메뉴">
            {user ? (
              <>
                <NavLink to="/" end>
                  홈
                </NavLink>
                <NavLink to="/workouts" end>
                  목록
                </NavLink>
                <NavLink to="/workouts/new">등록</NavLink>
                <Button variant="secondary" onClick={handleSignOut} isLoading={isSigningOut}>
                  로그아웃
                </Button>
              </>
            ) : (
              <NavLink to="/login">로그인</NavLink>
            )}
          </nav>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  )
}
