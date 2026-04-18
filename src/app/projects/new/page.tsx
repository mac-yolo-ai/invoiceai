'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function NewProjectPage() {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState({
    client_name: '',
    client_address: '',
    project_name: '',
    billing_type: 'hourly' as 'hourly' | 'fixed' | 'monthly',
    hourly_rate: 5000,
    monthly_rate: 500000,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    if (res.ok) {
      router.push('/projects')
    }
    setSubmitting(false)
  }

  const update = (key: string, value: string | number) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
        新規案件作成
      </h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
            クライアント名
          </label>
          <input
            type="text"
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
            value={form.client_name}
            onChange={(e) => update('client_name', e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
            クライアント住所
          </label>
          <input
            type="text"
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
            value={form.client_address}
            onChange={(e) => update('client_address', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
            プロジェクト名
          </label>
          <input
            type="text"
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
            value={form.project_name}
            onChange={(e) => update('project_name', e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
            課金方式
          </label>
          <select
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
            value={form.billing_type}
            onChange={(e) => update('billing_type', e.target.value)}
          >
            <option value="hourly">時間単価</option>
            <option value="fixed">固定報酬</option>
            <option value="monthly">月額固定</option>
          </select>
        </div>

        {form.billing_type === 'hourly' && (
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              時間単価 (円)
            </label>
            <input
              type="number"
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
              value={form.hourly_rate}
              onChange={(e) => update('hourly_rate', parseInt(e.target.value))}
            />
          </div>
        )}

        {form.billing_type === 'monthly' && (
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              月額 (円)
            </label>
            <input
              type="number"
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
              value={form.monthly_rate}
              onChange={(e) => update('monthly_rate', parseInt(e.target.value))}
            />
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
        >
          {submitting ? '作成中...' : '案件を作成'}
        </button>
      </form>
    </div>
  )
}
