'use client'

import { Suspense, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import type { Project } from '@/types'

export default function NewInvoicePage() {
  return (
    <Suspense fallback={<div className="max-w-2xl mx-auto px-4 py-8"><p className="text-zinc-500">読み込み中...</p></div>}>
      <NewInvoiceForm />
    </Suspense>
  )
}

function NewInvoiceForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [projects, setProjects] = useState<Project[]>([])
  const [generating, setGenerating] = useState(false)
  const [form, setForm] = useState({
    project_id: searchParams.get('project_id') ?? '',
    billing_period: '',
    hours: 160,
    fixed_amount: 0,
    due_date: '',
  })

  useEffect(() => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then(setProjects)
  }, [])

  const selectedProject = projects.find((p) => p.id === form.project_id)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setGenerating(true)

    const res = await fetch('/api/invoices/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    if (res.ok) {
      const invoice = await res.json()
      router.push(`/invoices/${invoice.id}`)
    }
    setGenerating(false)
  }

  const update = (key: string, value: string | number) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
        請求書作成
      </h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
            案件
          </label>
          <select
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
            value={form.project_id}
            onChange={(e) => update('project_id', e.target.value)}
            required
          >
            <option value="">-- 案件を選択 --</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.project_name} ({p.client_name})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
            請求期間
          </label>
          <input
            type="text"
            placeholder="2026年4月"
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
            value={form.billing_period}
            onChange={(e) => update('billing_period', e.target.value)}
            required
          />
        </div>

        {selectedProject?.billing_type === 'hourly' && (
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              稼働時間
            </label>
            <input
              type="number"
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
              value={form.hours}
              onChange={(e) => update('hours', parseInt(e.target.value))}
            />
          </div>
        )}

        {selectedProject?.billing_type === 'fixed' && (
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              請求金額 (円)
            </label>
            <input
              type="number"
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
              value={form.fixed_amount}
              onChange={(e) => update('fixed_amount', parseInt(e.target.value))}
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
            支払期限
          </label>
          <input
            type="date"
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
            value={form.due_date}
            onChange={(e) => update('due_date', e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          disabled={generating}
          className="w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
        >
          {generating ? '生成中...' : '請求書を生成'}
        </button>
      </form>
    </div>
  )
}
