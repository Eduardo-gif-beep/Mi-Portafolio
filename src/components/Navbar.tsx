

function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">

        <a
          href="#home"
          className="text-lg font-bold tracking-tight text-white"
        >
          SIXTO
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#home"
            className="text-sm text-slate-400 transition hover:text-white"
          >
            Inicio
          </a>

          <a
            href="#about"
            className="text-sm text-slate-400 transition hover:text-white"
          >
            Sobre mí
          </a>

          <a
            href="#projects"
            className="text-sm text-slate-400 transition hover:text-white"
          >
            Proyectos
          </a>

          <a
            href="#skills"
            className="text-sm text-slate-400 transition hover:text-white"
          >
            Habilidades
          </a>

          <a
            href="#contact"
            className="text-sm text-slate-400 transition hover:text-white"
          >
            Contacto
          </a>
        </div>

      </nav>
    </header>
  )
}

export default Navbar