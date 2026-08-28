

function Contact() {
  return (
    <section id="contact" className="border-t border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">

          <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-500">
            Contacto
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            ¿Tienes un proyecto
            <span className="block text-slate-400">
              en mente?
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Estoy interesado en oportunidades para seguir desarrollándome
            profesionalmente y participar en proyectos de software.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <a
              href="mailto:tu-correo@example.com"
              className="rounded-lg bg-white px-6 py-3 font-medium text-slate-950 transition hover:bg-slate-200"
            >
              Enviar correo
            </a>

            <a
              href="https://www.linkedin.com/in/sixto-eduardo-amador"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/20 px-6 py-3 font-medium text-white transition hover:bg-white/10"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/Eduardo-gif-beep"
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

export default Contact