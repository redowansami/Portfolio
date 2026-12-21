import type { Ref } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { iconButton } from './styles'

type MenuButtonProps = {
  open: boolean
  onClick: () => void
  controls: string
  ref?: Ref<HTMLButtonElement>
}

export default function MenuButton({ open, onClick, controls, ref }: MenuButtonProps) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls={controls}
      aria-label={open ? 'Close menu' : 'Open menu'}
      className={iconButton}
    >
      {open ? <FiX className="size-5" aria-hidden="true" /> : <FiMenu className="size-5" aria-hidden="true" />}
    </button>
  )
}
