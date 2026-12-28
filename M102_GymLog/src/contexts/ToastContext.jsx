import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const ToastContext = createContext(null)

// 저장 후 다른 화면으로 이동해도 알림이 남아 있도록 전역에 둔다
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message) => setToast({ message }), [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <ToastContext value={showToast}>
      {children}
      <div className="toast-region" role="status">
        {toast && <div className="toast">{toast.message}</div>}
      </div>
    </ToastContext>
  )
}

export const useToast = () => useContext(ToastContext)
