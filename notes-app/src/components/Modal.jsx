import { motion as Motion, AnimatePresence } from 'framer-motion'

const Modal = ({ open, onClose, children, labelledBy }) => (
  <AnimatePresence>
    {open ? (
      <Motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
        aria-labelledby={labelledBy}
        role="dialog"
        aria-modal="true"
      >
        <div
          className="absolute inset-0"
          onClick={onClose}
          aria-hidden="true"
        />
        <Motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900"
        >
          {children}
        </Motion.div>
      </Motion.div>
    ) : null}
  </AnimatePresence>
)

export default Modal

