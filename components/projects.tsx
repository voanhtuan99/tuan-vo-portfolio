import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bot, Calendar, Headphones, ShoppingCart, Users } from "lucide-react"

const projects = [
  {
    icon: Bot,
    name: "GeniiAI - Acrew",
    description:
      "AI chatbot platform with script preparation for AI models across categories. Features regular AI chatbot and pre-made folder-based AI chatbot.",
    tech: ["Svelte", "Python", "FastAPI", "PostgreSQL"],
    team: "3 members",
    role: "Lead Frontend",
  },
  {
    icon: Users,
    name: "AMB PANEL",
    description:
      "Ambassador Admin Panel for managing AI services including Voicebot, Chatbot, and Transcription services.",
    tech: ["Vue 3", "Vuetify", "FastAPI", "AWS"],
    team: "3 members",
    role: "Fullstack Developer",
  },
  {
    icon: Calendar,
    name: "ZOSS",
    description:
      "Booking management system for scheduling appointments, tracking employee schedules, and managing business operations.",
    tech: ["Vue 3", "Vuetify", "FastAPI", "PostgreSQL"],
    team: "3 members",
    role: "Core Developer",
  },
  {
    icon: Headphones,
    name: "Call Monitoring Panel",
    description:
      "Admin panel to develop and manage AI services including chat, voice, face-to-face, transcript, and predictions.",
    tech: ["Vue 3", "Socket.io", "FastAPI", "AWS"],
    team: "2 members",
    role: "Fullstack Developer",
  },
  {
    icon: ShoppingCart,
    name: "POS Order System",
    description: "AI-powered point of sale system that helps customers make the best choices when selecting dishes.",
    tech: ["Vue 3", "Vuetify", "FastAPI", "PostgreSQL"],
    team: "4 members",
    role: "Fullstack Developer",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-card/50">
      <div className="container mx-auto px-6">
        <div className="space-y-4 mb-12">
          <h2 className="text-3xl font-bold text-foreground">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card
              key={project.name}
              className="bg-card border-border hover:border-primary/30 transition-all hover:-translate-y-1"
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <project.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-foreground">{project.name}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>Team: {project.team}</span>
                    <span>•</span>
                    <span>{project.role}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
