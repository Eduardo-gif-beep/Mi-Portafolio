

function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen items-center"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-24">
        <div className="max-w-4xl">

          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-slate-400">
            Full Stack Developer
          </p>

          <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl">
            Sixto Eduardo
            <span className="block text-slate-400">
              Amador
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-400">
            Desarrollador de software enfocado en construir
            aplicaciones web modernas, funcionales y escalables.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="rounded-lg bg-white px-6 py-3 font-medium text-slate-950 transition hover:bg-slate-200"
            >
              Ver proyectos
            </a>

            <a
              href="https://github.com/Eduardo-gif-beep/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/20 px-6 py-3 font-medium text-white transition hover:bg-white/10"
            >
              GitHub
            </a>

          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
