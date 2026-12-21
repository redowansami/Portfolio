import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Open/close state for the mobile menu.
 * Closes on Escape and on a click outside, moves focus to the first link
 * when it opens, and returns focus to the menu button when it closes.
 */
export function useMobileMenu() {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const wasOpen = useRef(false)

  const close = useCallback(() => setOpen(false), [])
  const toggle = useCallback(() => setOpen((o) => !o), [])

  // Focus management
  useEffect(() => {
    const opening = open
    const justClosed = !open && wasOpen.current
    wasOpen.current = open

    if (opening) {
      menuRef.current?.querySelector<HTMLElement>('a, button')?.focus()
      return
    }
    if (!justClosed) return

    // Wait a tick so the browser's own focus change (from the click or the
    // in-page link jump) happens first, then put focus back on the button
    const id = setTimeout(() => buttonRef.current?.focus({ preventScroll: true }))
    return () => clearTimeout(id)
  }, [open])

  // Escape key and outside clicks
  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node
      if (!menuRef.current?.contains(target) && !buttonRef.current?.contains(target)) close()
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open, close])

  return { open, toggle, close, buttonRef, menuRef }
}
