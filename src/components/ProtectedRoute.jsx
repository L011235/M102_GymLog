import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../contexts/AuthContext.jsx'
import Loading from './Loading.jsx'

// 로그인하지 않았으면 로그인 화면으로 보내고, 로그인 후 돌아올 주소를 함께 넘긴다
export default function ProtectedRoute() {
  const { user, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) return <Loading message="로그인 상태를 확인하는 중입니다." />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}
