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
    description: "Plataforma web para la gestión y evaluación de proyectos.",
    technologies: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    github: "#",
    demo: "#",
  },
  {
    title: "Proyecto 2",
    description: "Descripción 2",
    technologies: ["Tecnología 2.1", "Tecnología 2.2", "Tecnología 2.3"],
    github: "#",
    demo: "#",
  },
  {
    title: "Proyecto 3",
    description: "Descripción 3",
    technologies: ["Tecnología 3.1", "Tecnología 3.2", "Tecnología 3.3"],
    github: "#",
    demo: "#",
  }
]