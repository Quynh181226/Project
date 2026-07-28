import { List, ShoppingCart, MagnifyingGlass, X } from '@phosphor-icons/react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChatbotWidget } from './ChatbotWidget'
import { navItems } from '../data/site'
import { cn } from '../lib/cn'
import { useUiStore } from '../store/uiStore'
import { useCartStore } from '../store/cartStore'

type AppShellProps = {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const location = useLocation()
  const mobileMenuOpen = useUiStore((state) => state.mobileMenuOpen)
  const setMobileMenuOpen = useUiStore((state) => state.setMobileMenuOpen)
  const totalCartItems = useCartStore((state) => state.getTotalItems())

  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <NavLink to="/" className="flex items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
            <span className="grid size-10 place-items-center rounded-lg bg-orange-600 text-base font-black text-white shadow-sm">
              FC
            </span>
            <span>
              <span className="block text-base font-bold leading-tight tracking-tight text-ink">FoodCourt</span>
              <span className="block text-xs font-medium text-muted">Ẩm thực & Đặt món</span>
            </span>
          </NavLink>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-2 text-sm font-semibold text-muted transition hover:bg-orange-50 hover:text-orange-600',
                    isActive && 'bg-orange-50 text-orange-600 font-bold',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/checkout"
              className="relative inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-orange-700 active:translate-y-px"
            >
              <ShoppingCart size={20} weight="bold" />
              <span className="hidden sm:inline">Giỏ hàng</span>
              {totalCartItems > 0 && (
                <span className="ml-1 grid min-w-5 h-5 place-items-center rounded-full bg-white px-1.5 text-xs font-black text-orange-600">
                  {totalCartItems}
                </span>
              )}
            </Link>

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
                    isActive && 'bg-orange-50 text-orange-600 font-bold',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-3 grid gap-2 border-t border-line pt-3">
              <NavLink
                to="/tra-cuu-don"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg border border-line px-3 py-3 text-sm font-semibold text-ink"
              >
                <MagnifyingGlass size={18} />
                Tra cứu đơn hàng
              </NavLink>
              <NavLink
                to="/checkout"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between rounded-lg bg-orange-600 px-3 py-3 text-sm font-bold text-white"
              >
                <span className="flex items-center gap-2">
                  <ShoppingCart size={18} />
                  Giỏ hàng
                </span>
                {totalCartItems > 0 && (
                  <span className="rounded-full bg-white px-2 py-0.5 text-xs font-black text-orange-600">
                    {totalCartItems} món
                  </span>
                )}
              </NavLink>
            </div>
          </nav>
        )}
      </header>

      <main>{children}</main>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 text-sm text-muted sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8">
          <div>
            <p className="font-bold text-ink">FoodCourt - Khu Ẩm Thực & Đặt Món Trực Tuyến</p>
            <p className="mt-1">
              Trải nghiệm hàng trăm món ăn đa dạng từ ẩm thực Việt Nam, Châu Á và tráng miệng hấp dẫn. Đặt món nhanh, tiện lợi, không cần đăng nhập.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:items-end">
            <Link to="/lien-he" className="font-semibold text-orange-600 hover:underline">
              Liên hệ tư vấn tiệc & B2B
            </Link>
            <Link to="/tra-cuu-don" className="font-semibold text-muted hover:text-ink">
              Tra cứu tiến độ đơn hàng
            </Link>
          </div>
        </div>
      </footer>
      {location.pathname !== '/admin' && <ChatbotWidget />}
    </div>
  )
}
