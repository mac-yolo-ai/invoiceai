export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            InvoiceAI
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            アカウントにログイン
          </p>
        </div>
        <div className="space-y-4">
          <button className="w-full flex items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700">
            Google でログイン
          </button>
        </div>
      </div>
    </div>
  );
}
