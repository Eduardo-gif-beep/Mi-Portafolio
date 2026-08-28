const skillGroups = [
  {
    title: "Frontend",
    skills: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Python", "FastAPI", "Node.js", "Express.js", "Java"],
  },
  {
    title: "Database",
    skills: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    title: "Tools & Others",
    skills: ["Git", "GitHub", "Docker", "Unity", "Figma"],
  },
]

function Skills() {
  return (
    <section id="skills" className="border-t border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">

        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-500">
            Tecnologías
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Herramientas con las que
            <span className="block text-slate-400">
              construyo proyectos.
            </span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-lg font-semibold text-white">
                {group.title}
              </h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Skills