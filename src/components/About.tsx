function About() {
  return (
    <section id="about" className="border-t border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">

        <div className="grid gap-12 md:grid-cols-2 md:items-center">

          <div>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-500">
              Sobre mí
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Desarrollo soluciones,
              <span className="block text-slate-400">
                no solo código.
              </span>
            </h2>
          </div>

          <div className="space-y-6 text-slate-400 leading-7">
            <p>
              Soy desarrollador Full Stack y egresado de Ingeniería en
              Desarrollo y Gestión de Software. Me interesa construir
              aplicaciones web que sean funcionales, mantenibles y fáciles
              de utilizar.
            </p>

            <p>
              Durante mi formación he trabajado en proyectos que abarcan
              desde aplicaciones web hasta experiencias de realidad virtual,
              participando tanto en el desarrollo frontend como backend.
            </p>

            <p>
              Actualmente busco seguir desarrollando mis habilidades
              profesionales y participar en proyectos donde pueda aprender,
              aportar soluciones y crecer como desarrollador.
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default About