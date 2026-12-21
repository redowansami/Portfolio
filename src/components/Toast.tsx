import { FiCheckCircle } from 'react-icons/fi'

type ToastProps = {
  message: string
  visible: boolean
}

export default function Toast({ message, visible }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-fg shadow-lg transition-all duration-300 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      {visible && (
        <>
          <FiCheckCircle className="size-4 text-accent" aria-hidden="true" />
          {message}
        </>
      )}
    </div>
  )
}
