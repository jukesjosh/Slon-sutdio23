import type { Metadata } from 'next'
import { SupabaseProvider } from '@/components/providers/SupabaseProvider'
import AdminSidebar from '@/components/admin/AdminSidebar'
import { Toaster } from 'react-hot-toast'
import siteConfig from '@/config/site-config'

export const metadata: Metadata = {
  title: `Admin | ${siteConfig.business.name}`,
  description: 'Admin dashboard',
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SupabaseProvider>
      <div className="min-h-screen bg-[#0A0A0F] flex">
        <AdminSidebar />
        <main className="flex-1 ml-64 p-8 overflow-y-auto min-h-screen">
          {children}
        </main>
      </div>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1a1a2e',
            color: '#fff',
            border: '1px solid rgba(0,212,255,0.2)',
          },
        }}
      />
    </SupabaseProvider>
  )
}
