import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useCartStore } from '../../features/cart/useCartStore'

const navItems = [
  { label: 'Collections', to: '/products' },
  { label: 'Materials', to: '/products' },
  { label: 'Custom', to: '/products' },
  { label: 'Process', to: '#process' },
]

export default function Header() {
  const [isMenuOpen, setMenuOpen] = useState(false)
  const { getTotalItems, toggleCart } = useCartStore()
  const totalItems = getTotalItems()

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-surface-container-highest/80 bg-surface/95 backdrop-blur-xl text-on-surface shadow-sm shadow-surface-tint/10">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="text-lg font-bold tracking-tight text-on-surface">
          Cruise3D
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.to}
              className="text-sm font-medium text-secondary transition hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleCart}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-surface-container-low text-secondary transition hover:border-surface-container/80 hover:text-primary"
            aria-label="Shopping cart"
          >
            <span className="material-symbols-outlined">shopping_cart</span>
            {totalItems > 0 && (
              <span className="absolute -top-0.25 -right-0.25 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-on-primary">
                {totalItems > 99 ? '99+' : totalItems}
              </span>
            )}
          </button>
          <Link
            to="/login"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-surface-container-low text-secondary transition hover:border-surface-container/80 hover:text-primary"
            aria-label="User account"
          >
            <span className="material-symbols-outlined">person</span>
          </Link>
          <Link
            to="/products"
            className="rounded-[1rem] bg-primary px-5 py-3 text-sm font-semibold text-on-primary shadow-sm shadow-primary/20 transition hover:bg-primary-container"
          >
            Shop
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-surface-container-low text-secondary transition hover:border-surface-container/80 hover:text-primary md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span className="material-symbols-outlined">{isMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-surface-container-low bg-surface px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.to}
                className="text-base font-medium text-secondary transition hover:text-primary"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="rounded-[1rem] bg-primary px-5 py-3 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
              onClick={() => setMenuOpen(false)}
            >
              Shop
            </Link>
            <button
              type="button"
              onClick={() => {
                toggleCart()
                setMenuOpen(false)
              }}
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-surface-container-low text-secondary transition hover:border-surface-container/80 hover:text-primary"
              aria-label="Shopping cart"
            >
              <span className="material-symbols-outlined">shopping_cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-on-primary">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </button>
            <Link
              to="/login"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-surface-container-low text-secondary transition hover:border-surface-container/80 hover:text-primary"
              aria-label="User account"
              onClick={() => setMenuOpen(false)}
            >
              <span className="material-symbols-outlined">person</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
