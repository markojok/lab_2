function Header() {
  return (
    <header className="relative overflow-hidden bg-linear-to-br from-slate-950 via-slate-900 to-blue-900 px-6 py-10 text-white sm:px-10 sm:py-12">
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-blue-500/25 blur-3xl" />
      <div className="relative">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
          Резюме
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Хращевський Марко
        </h1>
        <p className="mt-4 inline-flex rounded-full bg-blue-500/20 px-4 py-1.5 text-sm font-medium text-blue-100 ring-1 ring-blue-400/30">
          Junior Frontend Developer
        </p>
        <p className="mt-6">
          <a
            className="inline-flex items-center gap-2 text-sm text-slate-300 underline-offset-4 transition hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            href="mailto:marko.khrashchevskyi.kb.2025@lpnu.ua"
          >
            marko.khrashchevskyi.kb.2025@lpnu.ua
          </a>
        </p>
      </div>
    </header>
  )
}

export default Header
