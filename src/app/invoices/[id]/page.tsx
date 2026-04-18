'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { formatCurrency } from '@/lib/utils'
import type { InvoiceItem } from '@/types'

interface InvoiceDetail {
  id: string
  invoice_number: string
  billing_period: string | null
  items: InvoiceItem[]
  subtotal: number
  tax_amount: number
  total: number
  due_date: string | null
  status: string
  created_at: string
  projects: {
    project_name: string
    client_name: string
    client_address: string | null
  } | null
}

export default function InvoiceDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [invoice, setInvoice] = useState<InvoiceDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/invoices/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setInvoice(data)
        setLoading(false)
      })
  }, [id])

  if (loading || !invoice) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-zinc-500">読み込み中...</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
              請求書
            </h1>
            <p className="text-sm text-zinc-500 mt-1">
              {invoice.invoice_number}
            </p>
          </div>
          <div className="text-right text-sm text-zinc-600 dark:text-zinc-400">
            <p>発行日: {new Date(invoice.created_at).toLocaleDateString('ja-JP')}</p>
            {invoice.due_date && (
              <p>支払期限: {new Date(invoice.due_date).toLocaleDateString('ja-JP')}</p>
            )}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            {invoice.projects?.client_name} 御中
          </h2>
          {invoice.projects?.client_address && (
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              {invoice.projects.client_address}
            </p>
          )}
        </div>

        {invoice.billing_period && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
            請求期間: {invoice.billing_period}
          </p>
        )}

        <table className="w-full text-sm mb-6">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-700">
              <th className="text-left py-2 font-medium text-zinc-600 dark:text-zinc-400">内容</th>
              <th className="text-right py-2 font-medium text-zinc-600 dark:text-zinc-400">数量</th>
              <th className="text-right py-2 font-medium text-zinc-600 dark:text-zinc-400">単価</th>
              <th className="text-right py-2 font-medium text-zinc-600 dark:text-zinc-400">金額</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, i) => (
              <tr key={i} className="border-b border-zinc-100 dark:border-zinc-800">
                <td className="py-2 text-zinc-700 dark:text-zinc-300">{item.description}</td>
                <td className="py-2 text-right text-zinc-700 dark:text-zinc-300">{item.quantity}</td>
                <td className="py-2 text-right text-zinc-700 dark:text-zinc-300">{formatCurrency(item.unit_price)}</td>
                <td className="py-2 text-right text-zinc-700 dark:text-zinc-300">{formatCurrency(item.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end">
          <div className="w-64 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-zinc-600 dark:text-zinc-400">小計</span>
              <span className="text-zinc-900 dark:text-white">{formatCurrency(invoice.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-600 dark:text-zinc-400">消費税 (10%)</span>
              <span className="text-zinc-900 dark:text-white">{formatCurrency(invoice.tax_amount)}</span>
            </div>
            <div className="flex justify-between border-t border-zinc-200 dark:border-zinc-700 pt-2 font-bold">
              <span className="text-zinc-900 dark:text-white">合計</span>
              <span className="text-zinc-900 dark:text-white">{formatCurrency(invoice.total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
