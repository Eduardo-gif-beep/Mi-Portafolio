import type { FileName } from "../types"
import { FileCode2, FileText, FolderCode, Mail } from "lucide-react"

const fileIcons = {
  "About.tsx": FileText,
  "Skills.tsx": FileCode2,
  "Projects.tsx": FolderCode,
  "Contact.tsx": Mail,
}

type CodeEditorProps = {
  selectedFile: FileName
  setSelectedFile: (file: FileName) => void
}

type Token = {
  text: string
  color?: string
  href?: string
}

const files: Record<FileName, Token[][]> = {

"About.tsx": [
  [{ text: "const", color: "text-[var(--c-purple)]" }, { text: " developer = {" }],
  [{ text: "" }],

  // Identity
  [{ text: "  // About me" }],
  [{ text: "  {" }],

  [{ text: '    name: ' }, { text: '"Sixto Eduardo Amador"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    role: ' }, { text: '"Full Stack Developer"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    location: ' }, { text: '"Aguascalientes, Mexico"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: "" }],

  [{ text: "    profile:" }],
  [{
    text: '      "Software Development Engineering graduate with"',
    color: "text-[var(--c-primary)]"
  }],
  [{
    text: '      "practical experience building web applications."',
    color: "text-[var(--c-primary)]"
  }],
  [{
    text: '      "Interested in creating useful and reliable software."',
    color: "text-[var(--c-primary)]"
  }],
  [{ text: "  }," }],
  [{ text: "" }],

  // Education
  [{ text: "  // Education" }],
  [{ text: "  education: [" }],

  [{ text: "    {" }],
  [{
    text: '      degree: "Ingeniería en Desarrollo y Gestión de Software"',
    color: "text-[var(--c-primary)]"
  }, { text: "," }],
  [{
    text: '      institution: "Universidad Tecnológica El Retoño"',
    color: "text-[var(--c-primary)]"
  }, { text: "," }],
  [{ text: '      period: "2025 - 2026"' }, { text: "," }],
  [{ text: "    }," }],

  [{ text: "    {" }],
  [{
    text: '      degree: "TSU en Desarrollo de Software Multiplataforma"',
    color: "text-[var(--c-primary)]"
  }, { text: "," }],
  [{
    text: '      institution: "Universidad Tecnológica El Retoño"',
    color: "text-[var(--c-primary)]"
  }, { text: "," }],
  [{ text: '      period: "2022 - 2024"' }, { text: "," }],
  [{ text: "    }" }],

  [{ text: "  ]," }],
  [{ text: "" }],

  // Experience
  [{ text: "  // Experience" }],
  [{ text: "  experience: [" }],

  [{ text: "    {" }],
  [{ text: '      company: ' }, { text: '"INEGI"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '      project: ' }, { text: '"SIGI"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '      role: ' }, { text: '"Full Stack Developer"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '      year: 2026' }, { text: "," }],
  [{ text: "    }," }],

  [{ text: "    {" }],
  [{ text: '      project: ' }, { text: '"Virtual Reality"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '      institution: ' }, { text: '"Universidad Tecnológica El Retoño"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '      role: ' }, { text: '"VR Developer"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '      year: 2024' }, { text: "," }],
  [{ text: "    }" }],

  [{ text: "  ]," }],
  [{ text: "" }],

  // Languages
  [{ text: "  // Languages" }],
  [{ text: "  languages: {" }],
  [{ text: '    spanish: "Native"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    english: "B2 — Cambridge"', color: "text-[var(--c-primary)]" }],
  [{ text: "  }," }],
  [{ text: "" }],

  // Current status
  [{ text: "  // Current status" }],
  [{ text: '  status: "Open to opportunities"', color: "text-[var(--c-primary)]" }],
  [{ text: "" }],

  [{ text: "}" }],
],

"Skills.tsx": [
  [{ text: "const", color: "text-[var(--c-purple)]" }, { text: " skills = {" }],
  [{ text: "" }],

  // Languages
  [{ text: "  // Programming languages" }],
  [{ text: "  languages: [" }],
  [{ text: '    "Python"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    "JavaScript"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    "TypeScript"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    "Java"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    "C#"', color: "text-[var(--c-primary)]" }],
  [{ text: "  ]," }],
  [{ text: "" }],

  // Frontend
  [{ text: "  // Frontend development" }],
  [{ text: "  frontend: {" }],
  [{ text: '    framework: "React"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    mobile: "React Native"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    styling: "Tailwind CSS"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    markup: "HTML5 / CSS3"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    architecture: "SPA / Responsive UI"', color: "text-[var(--c-primary)]" }],
  [{ text: "  }," }],
  [{ text: "" }],

  // Backend
  [{ text: "  // Backend development" }],
  [{ text: "  backend: {" }],
  [{ text: '    framework: "FastAPI"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    runtime: "Node.js"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    framework_js: "Express.js"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    architecture: "REST APIs"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    authentication: "JWT"', color: "text-[var(--c-primary)]" }],
  [{ text: "  }," }],
  [{ text: "" }],

  // Databases
  [{ text: "  // Databases" }],
  [{ text: "  databases: {" }],
  [{ text: '    relational: ["PostgreSQL", "MySQL"]', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    nosql: ["MongoDB"]', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    orm: ["SQLAlchemy", "Mongoose"]', color: "text-[var(--c-primary)]" }],
  [{ text: "  }," }],
  [{ text: "" }],

  // Tools
  [{ text: "  // Development tools" }],
  [{ text: "  tools: [" }],
  [{ text: '    "Git"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    "GitHub"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    "Docker"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    "Linux"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    "Postman"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    "VS Code"', color: "text-[var(--c-primary)]" }],
  [{ text: "  ]," }],
  [{ text: "" }],

  // Practices
  [{ text: "  // Development practices" }],
  [{ text: "  practices: [" }],
  [{ text: '    "REST API development"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    "Responsive web development"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    "Version control with Git"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    "Database modeling"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    "CRUD operations"', color: "text-[var(--c-primary)]" }],
  [{ text: "  ]" }],
  [{ text: "" }],

  [{ text: "}" }],
],

"Projects.tsx": [
  [{ text: "const", color: "text-[var(--c-purple)]" }, { text: " projects = [" }],
  [{ text: "" }],

  // ─────────────────────────────────────
  // SIGI
  // ─────────────────────────────────────

  [{ text: "  // SIGI — Project Management & Evaluation" }],
  [{ text: "  {" }],

  [{ text: '    name: ' }, { text: '"SIGI"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    organization: ' }, { text: '"INEGI"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    type: ' }, { text: '"Professional"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    year: ' }, { text: "2026", color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    role: ' }, { text: '"Full Stack Developer"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: "" }],

  [{ text: "    description:" }],
  [{
    text: '      "Web platform for project management, tracking"',
    color: "text-[var(--c-primary)]"
  }],
  [{
    text: '      "and evaluation of institutional projects."',
    color: "text-[var(--c-primary)]"
  }],
  [{ text: "" }],

  [{ text: "    features: [" }],
  [{ text: '      "Dynamic evaluation forms"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '      "Configurable evaluation criteria"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '      "Project management and tracking"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '      "Evaluation results"', color: "text-[var(--c-primary)]" }],
  [{ text: "    ]," }],
  [{ text: "" }],

  [{ text: "    stack: [" }],
  [{
    text: '      "React", "TypeScript", "Tailwind CSS",',
    color: "text-[var(--c-primary)]"
  }],
  [{
    text: '      "FastAPI", "Python", "PostgreSQL",',
    color: "text-[var(--c-primary)]"
  }],
  [{
    text: '      "SQLAlchemy", "JWT"',
    color: "text-[var(--c-primary)]"
  }],
  [{ text: "    ]" }],

  [{ text: "  }," }],
  [{ text: "" }],

  // ─────────────────────────────────────
  // VIRTUAL REALITY
  // ─────────────────────────────────────

  [{ text: "  // Virtual Reality — Educational Environment" }],
  [{ text: "  {" }],

  [{ text: '    name: ' }, { text: '"Virtual Reality"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    organization: ' }, { text: '"Universidad Tecnológica El Retoño"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    type: ' }, { text: '"Academic"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    year: ' }, { text: "2024", color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    role: ' }, { text: '"VR Developer"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: "" }],

  [{ text: "    description:" }],
  [{
    text: '      "Interactive virtual environment developed"',
    color: "text-[var(--c-primary)]"
  }],
  [{
    text: '      "for educational and learning purposes."',
    color: "text-[var(--c-primary)]"
  }],
  [{ text: "" }],

  [{ text: "    features: [" }],
  [{ text: '      "Interactive virtual environment"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '      "Educational experience"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '      "VR interaction"', color: "text-[var(--c-primary)]" }],
  [{ text: "    ]," }],
  [{ text: "" }],

  [{ text: "    stack: [" }],
  [{
    text: '      "Unity", "C#"',
    color: "text-[var(--c-primary)]"
  }],
  [{ text: "    ]" }],

  [{ text: "  }," }],
  [{ text: "" }],

  // ─────────────────────────────────────
  // portafolio
  // ─────────────────────────────────────

  [{ text: "  // portafolio — Personal Website" }],
  [{ text: "  {" }],

  [{ text: '    name: ' }, { text: '"portafolio"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    type: ' }, { text: '"Personal"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    year: ' }, { text: "2026", color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: '    status: ' }, { text: '"In development"', color: "text-[var(--c-primary)]" }, { text: "," }],
  [{ text: "" }],

  [{ text: "    description:" }],
  [{
    text: '      "Personal portafolio designed as an interactive"',
    color: "text-[var(--c-primary)]"
  }],
  [{
    text: '      "terminal and code editor experience."',
    color: "text-[var(--c-primary)]"
  }],
  [{ text: "" }],

  [{ text: "    purpose:" }],
  [{
    text: '      "Showcase projects, technical skills and"',
    color: "text-[var(--c-primary)]"
  }],
  [{
    text: '      "professional experience."',
    color: "text-[var(--c-primary)]"
  }],
  [{ text: "" }],

  [{ text: "    stack: [" }],
  [{
    text: '      "React", "TypeScript", "Tailwind CSS", "Vite"',
    color: "text-[var(--c-primary)]"
  }],
  [{ text: "    ]" }],

  [{ text: "  }" }],
  [{ text: "" }],

  [{ text: "]" }],
],

  "Contact.tsx": [
    [{ text: "const", color: "text-[var(--c-purple)]" }, { text: " contact = {" }],
    [{ text: "" }],

    [{ text: '  name: "Sixto Eduardo Amador"', color: "text-[var(--c-primary)]" }, { text: "," }],
    [{ text: '  role: "Full Stack Developer"', color: "text-[var(--c-primary)]" }, { text: "," }],
    [{ text: '  location: "Aguascalientes, Mexico"', color: "text-[var(--c-primary)]" }, { text: "," }],
    [{ text: "" }],

    [{ text: "  links: {" }],

    [
      { text: "    github: " },
      {
        text: '"github.com/Eduardo-gif-beep"',
        color: "text-[var(--c-primary)] underline underline-offset-4",
        href: "https://github.com/Eduardo-gif-beep",
      },
      { text: "," },
    ],

    [
      { text: "    linkedin: " },
      {
        text: '"linkedin.com/in/sixto-eduardo-amador"',
        color: "text-[var(--c-primary)] underline underline-offset-4",
        href: "https://www.linkedin.com/in/sixto-eduardo-amador",
      },
      { text: "," },
    ],

    [
      { text: "    email: " },
      {
        text: '"lalito15632@gmail.com"',
        color: "text-[var(--c-primary)] underline underline-offset-4",
        href: "mailto:lalito15632@gmail.com",
      },
      { text: "," },
    ],

    [{ text: "  }," }],
    [{ text: "" }],

    [{ text: "  openTo: [" }],
    [{ text: '    "Full Stack Development"', color: "text-[var(--c-primary)]" }, { text: "," }],
    [{ text: '    "Frontend Development"', color: "text-[var(--c-primary)]" }, { text: "," }],
    [{ text: '    "Backend Development"', color: "text-[var(--c-primary)]" }, { text: "," }],
    [{ text: "  ]," }],
    [{ text: "" }],

    [{ text: '  status: "Open to opportunities"', color: "text-[var(--c-primary)]" }, { text: "," }],
    [{ text: "" }],

    [{ text: "}" }],
  ],
}


function CodeEditor({ selectedFile, setSelectedFile }: CodeEditorProps) {
  const currentFile = files[selectedFile]

  // Línea que simula estar seleccionada por el cursor
  const activeLine = 2

  return (
    <section id="editor" className="px-6 py-24">
      <div className="mx-auto w-full max-w-7xl">

        <div className="overflow-hidden rounded-lg border border-[var(--c-border)] bg-[var(--c-panel-strong)] shadow-[0_0_0_1px_rgba(29,206,144,0.08)]">

          {/* Terminal header */}
          <div className="flex items-center gap-2 border-b border-[var(--c-border)] bg-[var(--c-panel)] px-5 py-3">

            <span className="h-3 w-3 rounded-full bg-[var(--c-orange)]" />
            <span className="h-3 w-3 rounded-full bg-[var(--c-red)]" />
            <span className="h-3 w-3 rounded-full bg-[var(--c-green)]" />

            <span className="ml-3 font-mono text-sm text-[var(--c-text-soft)]">
              sixto@portafolio
            </span>

          </div>

          {/* Editor content */}
          <div className="flex min-h-[600px]">

            {/* Explorer */}
            <aside className="w-56 shrink-0 border-r border-[var(--c-border)] bg-[var(--c-panel)] p-5">

              <p className="mb-5 text-xs font-semibold tracking-widest text-[var(--c-text-soft)]">
                EXPLORER
              </p>

              <div className="space-y-2">

                {Object.keys(files).map((file) => {
                  const Icon = fileIcons[file as FileName]

                  return (
                    <button
                      key={file}
                      onClick={() => setSelectedFile(file as FileName)}
                      className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left font-mono text-sm transition-colors ${
                        selectedFile === file
                          ? "bg-[var(--c-panel-strong)] text-[var(--c-cream)]"
                          : "text-[var(--c-text-soft)] hover:text-[var(--c-primary)]"
                      }`}
                    >
                      <Icon
                        size={15}
                        strokeWidth={1.5}
                      />

                      {file}
                    </button>
                  )
                })}

              </div>

            </aside>

            {/* Editor */}
            <main className="min-w-0 flex-1 bg-[var(--c-panel-strong)]">

              {/* File tab */}
              <div className="flex h-10 items-center border-b border-[var(--c-border)] bg-[var(--c-panel)]">

                <div className="flex h-full items-center gap-2 border-r border-[var(--c-border)] border-t border-t-[var(--c-primary)] px-5">

                  {(() => {
                    const Icon = fileIcons[selectedFile]

                    return (
                      <Icon
                        size={15}
                        strokeWidth={1.5}
                        className="text-[var(--c-text-soft)]"
                      />
                    )
                  })()}

                  <span className="font-mono text-sm text-[var(--c-text)]">
                    {selectedFile}
                  </span>

                  <span className="ml-2 text-[var(--c-text-soft)] opacity-60">
                    ×
                  </span>

                </div>

              </div>

              {/* Code */}
              <div className="overflow-x-auto p-6 sm:p-8">

                <div className="font-mono text-base leading-8 sm:text-lg">

                  {currentFile.map((line, lineIndex) => (
                    <div
                      key={lineIndex}
                      className={`flex ${
                        lineIndex === activeLine
                          ? "bg-[var(--c-panel)]"
                          : ""
                      }`}
                    >

                      {/* Line number */}
                      <span
                        className={`mr-8 w-8 shrink-0 select-none text-right ${
                          lineIndex === activeLine
                            ? "text-[var(--c-text)]"
                            : "text-[var(--c-text-soft)] opacity-70"
                        }`}
                      >
                        {lineIndex + 1}
                      </span>

                      {/* Code */}
                      <code className="whitespace-pre text-[var(--c-cream)]">

                        {line.map((token, tokenIndex) => {

                          if (token.href) {
                            return (
                              <a
                                key={tokenIndex}
                                href={token.href}
                                target={token.href.startsWith("mailto:")
                                  ? undefined
                                  : "_blank"
                                }
                                rel={
                                  token.href.startsWith("mailto:")
                                    ? undefined
                                    : "noopener noreferrer"
                                }
                                className={token.color}
                              >
                                {token.text}
                              </a>
                            )
                          }

                          return (
                            <span
                              key={tokenIndex}
                              className={token.color}
                            >
                              {token.text}
                            </span>
                          )
                        })}

                      </code>

                    </div>
                  ))}

                </div>

              </div>

            </main>

          </div>

          {/* Status bar */}
          <div className="flex items-center justify-between border-t border-[var(--c-border)] bg-[var(--c-panel)] px-4 py-2">

            <div className="flex items-center gap-4 font-mono text-xs text-[var(--c-text-soft)]">

              <span>
                TypeScript React
              </span>

              <span>
                UTF-8
              </span>

            </div>

            <div className="font-mono text-xs text-[var(--c-text-soft)]">
              Ln {activeLine + 1}, Col 1
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default CodeEditor