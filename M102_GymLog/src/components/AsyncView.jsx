import EmptyState from './EmptyState.jsx'
import ErrorState from './ErrorState.jsx'
import Loading from './Loading.jsx'

// 모든 화면의 로딩 → 에러 → 빈 상태 → 내용 순서를 한 곳에서 정한다.
// children은 데이터가 준비된 뒤에만 실행되도록 함수로 받는다.
export default function AsyncView({ status, error, onRetry, isEmpty, emptyMessage, emptyAction, children }) {
  if (status === 'loading') return <Loading />
  if (status === 'error') return <ErrorState message={error.message} onRetry={onRetry} />
  if (isEmpty) return <EmptyState message={emptyMessage} action={emptyAction} />
  return children()
}
