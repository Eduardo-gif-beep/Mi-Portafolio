export interface Project {
  title: string
  description: string
  technologies: string[]
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    title: "SIGI",
    description:
      "Plataforma web para la gestión y evaluación de proyectos.",
    technologies: [
      "React",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
    ],
    github: "#",
    demo: "#",
  },
  {
    title: "",
    description: "",
    technologies: [""],
    github: "",
    demo: "",
  }
]