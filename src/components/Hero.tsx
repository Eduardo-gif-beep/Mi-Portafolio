import { useEffect, useState } from "react"
import type { FileName } from "../types"

type HeroProps = {
  selectedFile: FileName
  setSelectedFile: (file: FileName) => void
}

function Hero({ setSelectedFile }: HeroProps) {
  const [whoamiCommand, setWhoamiCommand] = useState("")
  const [pwdCommand, setPwdCommand] = useState("")
  const [lsCommand, setLsCommand] = useState("")
  const [showAscii, setShowAscii] = useState(false)

  const [showWhoami, setShowWhoami] = useState(false)
  const [showPwd, setShowPwd] = useState(false)
  const [showLs, setShowLs] = useState(false)
  const [showFinalCursor, setShowFinalCursor] = useState(false)

  useEffect(() => {
    const typeCommand = (
      command: string,
      setCommand: (value: string) => void,
      onComplete: () => void,
      speed = 100,
    ) => {
      let index = 0

      const interval = setInterval(() => {
        setCommand(command.slice(0, index + 1))
        index++

        if (index === command.length) {
          clearInterval(interval)
          onComplete()
        }
      }, speed)

      return interval
    }

    const whoamiTyping = typeCommand("whoami", setWhoamiCommand, () => {
      setTimeout(() => {
        setShowWhoami(true)

        setTimeout(() => {
          const pwdTyping = typeCommand("pwd", setPwdCommand, () => {
            setTimeout(() => {
              setShowPwd(true)

              setTimeout(() => {
                const lsTyping = typeCommand("ls", setLsCommand, () => {
                  setTimeout(() => {
                    setShowLs(true)

                    setTimeout(() => {
                      setShowAscii(true)

                      setTimeout(() => {
                        setShowFinalCursor(true)
                      }, 500)
                    }, 500)
                  }, 300)
                }, 150)

                return () => clearInterval(lsTyping)
              }, 300)
            }, 300)
          }, 150)

          return () => clearInterval(pwdTyping)
        }, 1200)
      }, 300)
    })

    return () => clearInterval(whoamiTyping)
  }, [])

  return (
    <section id="home" className="flex min-h-screen items-center px-6 py-12">
      <div className="mx-auto w-full max-w-7xl">
        <div className="overflow-hidden rounded-lg border border-[var(--c-border)] bg-[var(--c-panel-strong)] shadow-[0_0_0_1px_rgba(29,206,144,0.08)]">
          <div className="flex items-center gap-2 border-b border-[var(--c-border)] bg-[var(--c-panel)] px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[var(--c-orange)]" />
            <span className="h-3 w-3 rounded-full bg-[var(--c-red)]" />
            <span className="h-3 w-3 rounded-full bg-[var(--c-green)]" />

            <span className="ml-3 text-lg text-[var(--c-blue)]">
              sixto@portafolio: ~
            </span>
          </div>

          <div className="p-4 text-lg leading-7 text-[var(--c-text-soft)] sm:p-8">
            <p>
              <span className="text-[var(--c-purple)]">sixto@portafolio:~ ❯</span>{" "}
              {whoamiCommand}
              {!showWhoami && <span className="animate-pulse text-[var(--c-primary)]">█</span>}
            </p>

            {showWhoami && (
              <>
                <p className="mt-2 text-[var(--c-cream)] sm:text-xl">
                  SIXTO <span className="font-bold text-[var(--c-primary)]">EDUARDO</span> AMADOR
                </p>

                <p className="text-[var(--c-text-soft)]">Full Stack Developer</p>
              </>
            )}

            {showWhoami && (
              <div className="mt-8">
                <p>
                  <span className="text-[var(--c-purple)]">sixto@portafolio:~ ❯</span>{" "}
                  {pwdCommand}
                  {!showPwd && <span className="animate-pulse text-[var(--c-primary)]">█</span>}
                </p>

                {showPwd && <p className="mt-2 text-[var(--c-blue)]">/home/sixto/portafolio</p>}
              </div>
            )}

            {showPwd && (
              <div className="mt-8">
                <p>
                  <span className="text-[var(--c-purple)]">sixto@portafolio:~ ❯</span>{" "}
                  {lsCommand}
                  {!showLs && <span className="animate-pulse text-[var(--c-primary)]">█</span>}
                </p>

                {showLs && (
                  <div className="mt-2 grid gap-1 sm:grid-cols-2">
                    <button
                      onClick={() => {
                        setSelectedFile("About.tsx")
                        document.getElementById("editor")?.scrollIntoView({ behavior: "smooth" })
                      }}
                      className="w-fit animate-pulse text-[var(--c-text)] hover:text-[var(--c-primary)] hover:underline"
                    >
                      about/
                    </button>

                    <button
                      onClick={() => {
                        setSelectedFile("Projects.tsx")
                        document.getElementById("editor")?.scrollIntoView({ behavior: "smooth" })
                      }}
                      className="w-fit animate-pulse text-[var(--c-text)] hover:text-[var(--c-primary)] hover:underline"
                    >
                      projects/
                    </button>

                    <button
                      onClick={() => {
                        setSelectedFile("Skills.tsx")
                        document.getElementById("editor")?.scrollIntoView({ behavior: "smooth" })
                      }}
                      className="w-fit animate-pulse text-[var(--c-text)] hover:text-[var(--c-primary)] hover:underline"
                    >
                      skills/
                    </button>

                    <button
                      onClick={() => {
                        setSelectedFile("Contact.tsx")
                        document.getElementById("editor")?.scrollIntoView({ behavior: "smooth" })
                      }}
                      className="w-fit animate-pulse text-[var(--c-text)] hover:text-[var(--c-primary)] hover:underline"
                    >
                      contact/
                    </button>
                  </div>
                )}
              </div>
            )}

            {showAscii && (
              <div className="mt-8 overflow-x-auto">
                <pre className="w-fit text-xs leading-tight text-[var(--c-primary-deep)] sm:text-sm">
{`███████╗██╗██╗  ██╗████████╗ ██████╗
██╔════╝██║╚██╗██╔╝╚══██╔══╝██╔═══██╗
███████╗██║ ╚███╔╝    ██║   ██║   ██║
╚════██║██║ ██╔██╗    ██║   ██║   ██║
███████║██║██╔╝ ██╗   ██║   ╚██████╔╝
╚══════╝╚═╝╚═╝  ╚═╝   ╚═╝    ╚═════╝`}
                </pre>
              </div>
            )}

            {showFinalCursor && (
              <div className="mt-8">
                <span className="text-[var(--c-purple)]">sixto@portafolio:~ ❯</span>{" "}
                <span className="animate-pulse text-[var(--c-primary)]">█</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero