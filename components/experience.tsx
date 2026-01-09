import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "lucide-react"

const experiences = [
  {
    company: "Fuhon Service Trading (FTL Tech)",
    role: "Fullstack Developer",
    period: "April 2023 - Present",
    description:
      "Working on various AI-powered applications and management systems, taking leadership roles in frontend development.",
    projects: [
      {
        name: "GeniiAI - Acrew",
        period: "Feb 2025 - Present",
        description:
          "AI chatbot platform with script preparation for AI models across categories (Sales, Marketing, Legal, Content). Regular AI chatbot and pre-made folder-based AI chatbot.",
        tech: ["Svelte", "Python (FastAPI)", "PostgreSQL"],
        responsibilities: "Lead Frontend, create tasks, develop Backend parts, review code, help n8n team test",
      },
      {
        name: "AMB PANEL - Ambassador Admin Panel",
        period: "April 2024 - Present",
        description: "Admin panels to manage AI services (Voicebot, Chatbot, Transcription)",
        tech: ["Vue 3", "Vuetify", "Socket", "Python (FastAPI)", "AWS", "PostgreSQL"],
        responsibilities: "Work with Back-end team to develop APIs, create new UIs, fix bugs, create tasks",
      },
      {
        name: "ZOSS - Booking Management System",
        period: "April 2024 - Present",
        description:
          "System for scheduling appointments, tracking employee schedules, and managing business operations.",
        tech: ["Vue 3", "Vuetify", "Socket", "Python (FastAPI)", "AWS", "PostgreSQL"],
        responsibilities:
          "Set up core project, library, common components and 50% pages, collaborate with Back-end developer",
      },
      {
        name: "Call Monitoring Admin Panel",
        period: "April 2024 - Present",
        description: "Manage company's AI services (chat, voice, face-to-face, transcript, predictions)",
        tech: ["Vue 3", "Vuetify", "Socket", "Python (FastAPI)", "AWS", "PostgreSQL"],
        responsibilities: "Develop APIs, create UIs, fix bugs, review code, review API from backend team",
      },
      {
        name: "POS Order System",
        period: "April 2024 - Present",
        description: "AI-powered system to give customers the best choices in choosing dishes",
        tech: ["Vue 3", "Vuetify", "Socket", "Python (FastAPI)", "PostgreSQL"],
        responsibilities: "Work with Back-end team, develop APIs, create UIs, fix bugs, review code",
      },
    ],
  },
  {
    company: "Defide Saigon",
    role: "Front-End Developer",
    period: "December 2021 - April 2023",
    projects: [
      {
        name: "CX - JOB SCOPE",
        period: "July 2021 - April 2024",
        description:
          "Comprehensive web application for managing employee profiles, tasks, evaluations, salaries, and development plans. Features included internal chat and 1-on-1 video meetings.",
        tech: ["VueJS", "Vuetify", "GraphQL", "EChart", "Azure"],
        responsibilities:
          "Handle QC team requests, fix bugs, create new components, UI, CRUDs to implement APIs, review code for teammates",
      },
    ],
  },
  {
    company: "Cozwork JSC",
    role: "Fullstack Developer",
    period: "May 2021 - December 2021",
    projects: [
      {
        name: "HR RECORD",
        period: "May 2021 - December 2021",
        description: "Web application for managing candidate profiles and resumes.",
        tech: ["VueJS", "AntDesign", "Java", "Spring Boot", "PostgreSQL"],
        responsibilities: "Create new components, UI, implement new CRUDs, fix bugs for the front-end",
      },
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-card/50">
      <div className="container mx-auto px-6">
        <div className="space-y-4 mb-12">
          <h2 className="text-3xl font-bold text-foreground">Work Experience</h2>
          <div className="w-20 h-1 bg-primary rounded-full" />
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-64 flex-shrink-0">
                  <div className="sticky top-24">
                    <p className="text-sm text-primary font-mono">{exp.period}</p>
                    <h3 className="text-xl font-bold text-foreground mt-2">{exp.role}</h3>
                    <p className="text-muted-foreground flex items-center gap-1">
                      {exp.company}
                      <ExternalLink size={14} />
                    </p>
                  </div>
                </div>

                <div className="flex-1 space-y-6">
                  {exp.description && <p className="text-muted-foreground">{exp.description}</p>}

                  {exp.projects.map((project, pIndex) => (
                    <div
                      key={pIndex}
                      className="p-6 rounded-lg bg-card border border-border hover:border-primary/30 transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <h4 className="font-semibold text-foreground">{project.name}</h4>
                        <span className="text-xs text-muted-foreground font-mono">{project.period}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                      <p className="text-sm text-muted-foreground mb-4">
                        <span className="text-foreground font-medium">Responsibilities:</span>{" "}
                        {project.responsibilities}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
