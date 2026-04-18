import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-zinc-900 dark:text-white">
            InvoiceAI
          </h1>
          <nav className="flex gap-4">
            <Link
              href="/login"
              className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            >
              ログイン
            </Link>
            <Link
              href="/login"
              className="text-sm bg-zinc-900 text-white px-4 py-2 rounded-lg hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              無料で始める
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="max-w-2xl text-center space-y-6">
          <h2 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            請求書・契約書を
            <br />
            <span className="text-blue-600">AIで自動生成</span>
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto">
            フリーランスの面倒な書類作成を自動化。
            インボイス制度対応の請求書をワンクリックで。
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/login"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg text-base font-medium hover:bg-blue-700"
            >
              無料で始める（月3件まで）
            </Link>
          </div>
          <p className="text-sm text-zinc-500">
            Pro プラン: 月額 ¥980 で無制限
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl w-full">
          <div className="text-center space-y-2">
            <div className="text-3xl">📄</div>
            <h3 className="font-semibold text-zinc-900 dark:text-white">
              請求書生成
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              案件情報から自動で請求書を生成。PDF出力対応。
            </p>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl">📝</div>
            <h3 className="font-semibold text-zinc-900 dark:text-white">
              契約書生成
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              業務委託契約書のテンプレートから自動作成。
            </p>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl">🏢</div>
            <h3 className="font-semibold text-zinc-900 dark:text-white">
              インボイス対応
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              適格請求書発行事業者番号に対応した書式。
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-6">
        <p className="text-center text-sm text-zinc-500">
          &copy; 2026 InvoiceAI. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
