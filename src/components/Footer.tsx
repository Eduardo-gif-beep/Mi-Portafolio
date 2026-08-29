


function Footer() {
  return (
    <footer className="border-t border-[var(--c-border)] bg-[var(--c-bg-alt)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-sm text-[var(--c-text-soft)] sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} Sixto Eduardo Amador
        </p>

        <div className="flex gap-6">
          <a
            href="https://github.com/Eduardo-gif-beep"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[var(--c-primary)]"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/sixto-eduardo-amador"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[var(--c-primary)]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer