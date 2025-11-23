import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { Check, AlertTriangle } from '../icons'

const ToastContext = createContext({
  pushToast: () => {},
})

export const useToast = () => useContext(ToastContext)

let toastId = 0

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const pushToast = useCallback(({ title, description, type = 'success', duration = 4000 }) => {
    toastId += 1
    const id = toastId
    setToasts((prev) => [...prev, { id, title, description, type }])

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id))
    }, duration)
  }, [])

  const value = useMemo(() => ({ pushToast }), [pushToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3">
        <AnimatePresence>
          {toasts.map((toast) => (
            <Motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              className="w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start gap-3">
                <span
                  className={`rounded-full p-2 ${toast.type === 'success' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}
                >
                  {toast.type === 'success' ? <Check size={16} /> : <AlertTriangle size={16} />}
                </span>
                <div>
                  <p className="text-sm font-semibold">{toast.title}</p>
                  {toast.description && (
                    <p className="text-xs text-slate-500">{toast.description}</p>
                  )}
                </div>
              </div>
            </Motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

