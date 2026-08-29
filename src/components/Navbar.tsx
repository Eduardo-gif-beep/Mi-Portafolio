
function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between border-b border-neutral-800 px-6 py-4">

        <a
          href="#home"
          className="font-mono text-sm text-neutral-400 transition-colors hover:text-neutral-100"
        >
          sixto@portafolio:~
        </a>

        <span className="font-mono text-sm text-neutral-600">
          ~/portafolio
        </span>

      </nav>
    </header>
  )
}

export default Navbar