import Modal from './Modal'
import { AlertTriangle } from '../icons'

const ConfirmDialog = ({
  open,
  onClose,
  title = 'Are you sure?',
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  destructive = false,
}) => (
  <Modal open={open} onClose={onClose} labelledBy="confirm-title">
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span
          className={`rounded-full p-2 ${destructive ? 'bg-red-100 text-red-600' : 'bg-accent/10 text-accent'}`}
        >
          <AlertTriangle size={18} />
        </span>
        <div>
          <h2 id="confirm-title" className="text-lg font-semibold">
            {title}
          </h2>
          {description && <p className="text-sm text-slate-500">{description}</p>}
        </div>
      </div>
      <div className="flex justify-end gap-3">
        <button type="button" onClick={onClose} className="btn-secondary px-4 py-2">
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={async () => {
            await onConfirm?.()
            onClose()
          }}
          className={`btn-primary px-4 py-2 ${destructive ? 'bg-red-600 hover:bg-red-500 focus-visible:outline-red-500' : ''}`}
        >
          {confirmLabel}
        </button>
      </div>
    </div>
  </Modal>
)

export default ConfirmDialog

