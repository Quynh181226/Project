import { List, X } from '@phosphor-icons/react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChatbotWidget } from './ChatbotWidget'
import { navItems } from '../data/site'
import { cn } from '../lib/cn'
import { useUiStore } from '../store/uiStore'

type AppShellProps = {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const location = useLocation()
  const mobileMenuOpen = useUiStore((state) => state.mobileMenuOpen)
  const setMobileMenuOpen = useUiStore((state) => state.setMobileMenuOpen)

  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <NavLink to="/" className="flex items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
            <span className="grid size-10 place-items-center rounded-lg bg-jikkei text-sm font-black text-white">
              JK
            </span>
            <span>
              <span className="block text-base font-bold leading-tight">Jikkei</span>
              <span className="block text-xs font-medium text-muted">Website giới thiệu</span>
            </span>
          </NavLink>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-2 text-sm font-semibold text-muted transition hover:bg-jikkei/10 hover:text-jikkei-deep',
                    isActive && 'bg-jikkei/10 text-jikkei-deep',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/lien-he"
              className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink transition hover:border-jikkei hover:text-jikkei-deep"
            >
              Liên hệ
            </Link>
            <Link
              to="/b2b"
              className="rounded-lg bg-jikkei px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-jikkei-deep active:translate-y-px"
            >
              B2B
            </Link>
          </div>

          <button
            type="button"
            className="grid size-10 place-items-center rounded-lg border border-line text-ink lg:hidden"
            aria-controls="mobile-navigation"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav id="mobile-navigation" className="border-t border-line bg-surface px-4 py-3 lg:hidden">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'block rounded-lg px-3 py-3 text-sm font-semibold text-muted',
                    isActive && 'bg-jikkei/10 text-jikkei-deep',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/lien-he"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 block rounded-lg border border-line px-3 py-3 text-sm font-semibold"
            >
              Liên hệ
            </NavLink>
            <NavLink
              to="/b2b"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 block rounded-lg bg-jikkei px-3 py-3 text-sm font-bold text-white"
            >
              B2B
            </NavLink>
          </nav>
        )}
      </header>

      <main>{children}</main>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 text-sm text-muted sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8">
          <p>Jikkei giới thiệu trải nghiệm, sự kiện, giá vé và thông tin liên hệ cho khách tham quan.</p>
          <Link to="/lien-he" className="font-semibold text-jikkei-deep hover:text-jikkei">
            Liên hệ tư vấn đoàn và doanh nghiệp
          </Link>
        </div>
      </footer>
      {location.pathname !== '/admin' && <ChatbotWidget />}
    </div>
  )
}
