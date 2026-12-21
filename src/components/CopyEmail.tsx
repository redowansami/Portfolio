import { FiCheck, FiCopy, FiMail } from 'react-icons/fi'
import { useCopyToClipboard } from '../hooks/useCopyToClipboard'
import Button from './Button'
import Toast from './Toast'
import { iconButton } from './styles'

export default function CopyEmail({ email }: { email: string }) {
  const { copied, copy } = useCopyToClipboard()

  return (
    <div className="flex items-center gap-2">
      <Button href={`mailto:${email}`}>
        <FiMail className="size-4" aria-hidden="true" />
        {email}
      </Button>
      <button
        type="button"
        onClick={() => copy(email)}
        aria-label="Copy email address"
        title="Copy email"
        className={iconButton}
      >
        {copied ? <FiCheck className="size-5 text-accent" aria-hidden="true" /> : <FiCopy className="size-5" aria-hidden="true" />}
      </button>
      <Toast message="Email copied to clipboard" visible={copied} />
    </div>
  )
}
