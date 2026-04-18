'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { Project } from '@/types'

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        setProjects(data)
        setLoading(false)
      })
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('この案件を削除しますか？')) return
    await fetch(`/api/projects/${id}`, { method: 'DELETE' })
    setProjects(projects.filter((p) => p.id !== id))
  }

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <p className="text-zinc-500">読み込み中...</p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          案件管理
        </h1>
        <Link
          href="/projects/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
        >
          新規案件作成
        </Link>
      </div>

      {projects.length === 0 ? (
        <p className="text-zinc-500">案件がありません。</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-blue-300 dark:hover:border-blue-700"
            >
              <h3 className="font-semibold text-zinc-900 dark:text-white">
                {project.project_name}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                {project.client_name}
              </p>
              <p className="text-xs text-zinc-500 mt-1">
                {project.billing_type === 'hourly' && `時給 ¥${project.hourly_rate?.toLocaleString()}`}
                {project.billing_type === 'monthly' && `月額 ¥${project.monthly_rate?.toLocaleString()}`}
                {project.billing_type === 'fixed' && '固定報酬'}
              </p>
              <div className="mt-3 flex gap-2">
                <Link
                  href={`/invoices/new?project_id=${project.id}`}
                  className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-700"
                >
                  請求書作成
                </Link>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="text-xs text-red-600 hover:text-red-800 px-3 py-1.5 rounded border border-red-200 hover:border-red-300"
                >
                  削除
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
