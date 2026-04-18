'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { formatCurrency } from '@/lib/utils'

interface InvoiceWithProject {
  id: string
  invoice_number: string
  billing_period: string | null
  total: number
  status: string
  due_date: string | null
  created_at: string
  projects: { project_name: string; client_name: string } | null
}

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<InvoiceWithProject[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/invoices')
      .then((res) => res.json())
      .then((data) => {
        setInvoices(data)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <p className="text-zinc-500">読み込み中...</p>
      </div>
    )
  }

  const statusLabel: Record<string, string> = {
    draft: '下書き',
    sent: '送信済',
    paid: '入金済',
    overdue: '期限超過',
  }

  const statusColor: Record<string, string> = {
    draft: 'bg-zinc-100 text-zinc-700',
    sent: 'bg-blue-100 text-blue-700',
    paid: 'bg-green-100 text-green-700',
    overdue: 'bg-red-100 text-red-700',
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          請求書
        </h1>
        <Link
          href="/invoices/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
        >
          請求書作成
        </Link>
      </div>

      {invoices.length === 0 ? (
        <p className="text-zinc-500">請求書がありません。</p>
      ) : (
        <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-900">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-zinc-600 dark:text-zinc-400">番号</th>
                <th className="text-left px-4 py-3 font-medium text-zinc-600 dark:text-zinc-400">クライアント</th>
                <th className="text-left px-4 py-3 font-medium text-zinc-600 dark:text-zinc-400">期間</th>
                <th className="text-right px-4 py-3 font-medium text-zinc-600 dark:text-zinc-400">金額</th>
                <th className="text-center px-4 py-3 font-medium text-zinc-600 dark:text-zinc-400">状態</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-t border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900">
                  <td className="px-4 py-3">
                    <Link href={`/invoices/${inv.id}`} className="text-blue-600 hover:underline">
                      {inv.invoice_number}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-zinc-700 dark:text-zinc-300">
                    {inv.projects?.client_name ?? '-'}
                  </td>
                  <td className="px-4 py-3 text-zinc-500">{inv.billing_period ?? '-'}</td>
                  <td className="px-4 py-3 text-right font-medium text-zinc-900 dark:text-white">
                    {formatCurrency(inv.total)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-xs px-2 py-1 rounded-full ${statusColor[inv.status] ?? ''}`}>
                      {statusLabel[inv.status] ?? inv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
