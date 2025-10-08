const highlights = [
  'Landing page section with hero, features, and CTA',
  'Responsive utility-first styling powered by Tailwind CSS',
  'Ready for React 18 components, hooks, and router integration',
]

function App() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-slate-950 text-slate-100">
      <div className="absolute inset-0 -z-20 bg-radial-gradient" aria-hidden />
      <header className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-8 lg:py-16">
        <nav className="flex items-center justify-between">
          <span className="text-lg font-semibold tracking-wide text-primary-400">
            Capstone Starter
          </span>
          <button
            type="button"
            className="rounded-full border border-primary-500/40 px-4 py-2 text-sm font-medium text-primary-200 transition hover:border-primary-400 hover:text-primary-100"
          >
            Documentation
          </button>
        </nav>

        <section className="grid gap-12 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="inline-flex rounded-full border border-primary-500/40 bg-primary-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-primary-200">
              React 18 + Tailwind 3.4.17
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Build your capstone interface faster with a modern React boilerplate.
            </h1>
            <p className="max-w-xl text-lg text-slate-300">
              Spin up new features quickly with sensible defaults, responsive design tokens,
              component-ready utilities, and clean project structure. Customise the look and
              ship production UI in days, not weeks.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="https://tailwindcss.com/docs/installation"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:bg-primary-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
              >
                Explore Tailwind
              </a>
              <a
                href="https://react.dev"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
              >
                Visit React Docs
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/40 p-6 shadow-2xl shadow-primary-500/20 backdrop-blur">
            <div className="absolute -left-20 top-10 h-40 w-40 rounded-full bg-primary-500/40 blur-3xl" aria-hidden />
            <div className="absolute -right-16 bottom-10 h-32 w-32 rounded-full bg-fuchsia-500/40 blur-3xl" aria-hidden />
            <div className="relative flex flex-col gap-4">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 transition hover:border-primary-500/60"
                >
                  <span className="mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-primary-400" />
                  <p className="text-sm text-slate-200">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </header>

      <footer className="mt-auto bg-slate-950/80 py-6 text-center text-xs text-slate-500">
        Kickstart your capstone UI. Update this footer with project details when you&apos;re ready.
      </footer>
    </div>
  )
}

export default App
