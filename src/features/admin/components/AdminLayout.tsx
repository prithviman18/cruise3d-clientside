import type { ReactNode } from 'react'
import AdminSidebar from '../../../components/layout/AdminSidebar'

interface AdminLayoutProps {
  title: string
  description: string
  children: ReactNode
}

export default function AdminLayout({ title, description, children }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-surface px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 lg:flex-row">
        <AdminSidebar />

        <div className="flex-1">
          <div className="mb-6 rounded-[1.5rem] border border-surface-container bg-surface-container-lowest p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Operations</p>
            <h1 className="mt-2 text-3xl font-semibold text-on-surface">{title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-on-surface-variant">{description}</p>
          </div>

          <div className="space-y-6">{children}</div>
        </div>
      </div>
    </div>
  )
}
