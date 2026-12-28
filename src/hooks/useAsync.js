import { useCallback, useEffect, useState } from 'react'

// 비동기 요청 하나의 로딩/성공/실패 상태를 관리한다.
// request는 useCallback으로 고정된 함수여야 한다. request가 바뀌면 다시 요청한다.
export function useAsync(request) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false // 화면을 떠났거나 새 요청이 시작되면 늦게 온 응답을 버린다
    setState({ status: 'loading', data: null, error: null })

    request()
      .then((data) => {
        if (!ignore) setState({ status: 'success', data, error: null })
      })
      .catch((error) => {
        if (!ignore) setState({ status: 'error', data: null, error })
      })

    return () => {
      ignore = true
    }
  }, [request, attempt])

  const reload = useCallback(() => setAttempt((n) => n + 1), [])

  return { ...state, reload }
}
