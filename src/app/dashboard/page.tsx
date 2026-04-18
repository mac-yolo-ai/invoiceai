import { createServerSupabaseClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import { SignOutButton } from '@/components/sign-out-button'

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            ダッシュボード
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {user.email}
          </p>
        </div>
        <SignOutButton />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <a
          href="/projects"
          className="block p-6 rounded-lg border border-zinc-200 hover:border-blue-300 dark:border-zinc-800 dark:hover:border-blue-700"
        >
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            案件管理
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            クライアント・案件を管理
          </p>
        </a>
        <a
          href="/invoices"
          className="block p-6 rounded-lg border border-zinc-200 hover:border-blue-300 dark:border-zinc-800 dark:hover:border-blue-700"
        >
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            請求書
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            請求書の作成・管理
          </p>
        </a>
        <a
          href="/contracts"
          className="block p-6 rounded-lg border border-zinc-200 hover:border-blue-300 dark:border-zinc-800 dark:hover:border-blue-700"
        >
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            契約書
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            業務委託契約書の作成
          </p>
        </a>
      </div>
    </div>
  )
}
