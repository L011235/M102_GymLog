import ErrorState from './ErrorState.jsx'

export default function ConfigError() {
  return (
    <main className="container">
      <ErrorState message="환경변수 VITE_SUPABASE_URL 과 VITE_SUPABASE_PUBLISHABLE_KEY 가 설정되지 않았습니다. README.md의 설정 방법을 확인하세요." />
    </main>
  )
}
