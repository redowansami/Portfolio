import { navLinks } from '../data/navLinks'
import { useMobileMenu } from '../hooks/useMobileMenu'
import { useScrollSpy } from '../hooks/useScrollSpy'
import Container from './Container'
import Grid from './Grid'
import Logo from './Logo'
import MenuButton from './MenuButton'
import NavLinks from './NavLinks'

const ids = navLinks.map((l) => l.id)
const MENU_ID = 'mobile-menu'

export default function Navbar() {
  const activeId = useScrollSpy(ids)
  const { open, toggle, close, buttonRef, menuRef } = useMobileMenu()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur">
      <Grid className="h-16 items-center">
        <div className="col-span-8 lg:col-span-3">
          <Logo />
        </div>
        <nav className="col-span-4 flex justify-end lg:col-span-9" aria-label="Main">
          <NavLinks activeId={activeId} className="hidden gap-1 lg:flex" />
          <div className="lg:hidden">
            <MenuButton ref={buttonRef} open={open} onClick={toggle} controls={MENU_ID} />
          </div>
        </nav>
      </Grid>
      {open && (
        <div ref={menuRef} id={MENU_ID} className="border-t border-border lg:hidden">
          <Container className="py-3">
            <NavLinks activeId={activeId} block onNavigate={close} className="flex flex-col gap-1" />
          </Container>
        </div>
      )}
    </header>
  )
}
