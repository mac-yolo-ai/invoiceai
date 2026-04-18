import Link from 'next/link'

const navItems = [
  { href: '/dashboard', label: 'ダッシュボード' },
  { href: '/projects', label: '案件管理' },
  { href: '/invoices', label: '請求書' },
  { href: '/contracts', label: '契約書' },
  { href: '/settings', label: '設定' },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/dashboard" className="text-lg font-bold text-zinc-900 dark:text-white">
            InvoiceAI
          </Link>
          <nav className="flex gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      {children}
    </div>
  )
}
