import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function NotFoundPage() {
  return (
    <>
      <div className="page-header">
        <h1>404 Not Found</h1>
      </div>
      <EmptyState message="페이지를 찾을 수 없습니다." action={<Button to="/">홈으로</Button>} />
    </>
  )
}
