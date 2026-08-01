import { NavLink } from 'react-router-dom'

const links = [
  { label: 'Dashboard', to: '/admin' },
  { label: 'Products', to: '/admin/products' },
  { label: 'Orders', to: '/admin/orders' },
  { label: 'Categories', to: '/admin/categories' },
  { label: 'Testimonials', to: '/admin/testimonials' },
]

export default function AdminSidebar() {
  return (
    <aside className="w-full shrink-0 rounded-[1.5rem] border border-surface-container bg-surface-container-low p-4 lg:w-72">
      <div className="mb-6 px-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Admin</p>
        <h2 className="mt-2 text-xl font-semibold text-on-surface">Cruise3D Studio</h2>
      </div>

      <nav className="space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center rounded-[1rem] px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? 'bg-primary text-on-primary shadow-sm shadow-primary/20'
                  : 'text-on-surface-variant hover:bg-surface-container hover:text-primary'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
