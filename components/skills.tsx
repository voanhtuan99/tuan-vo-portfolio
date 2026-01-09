import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    title: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Java"],
  },
  {
    title: "Frontend",
    skills: ["Vue.js (Vue 3)", "Vuetify", "Svelte", "Next.js", "AntDesign", "HTML/CSS"],
  },
  {
    title: "Backend",
    skills: ["Python (FastAPI)", "Node.js", "Java (Spring Boot)", "GraphQL"],
  },
  {
    title: "Database",
    skills: ["PostgreSQL", "MongoDB"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS", "Git", "Docker", "Azure"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="space-y-4 mb-12">
          <h2 className="text-3xl font-bold text-foreground">Skills</h2>
          <div className="w-20 h-1 bg-primary rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-lg bg-card border border-border hover:border-primary/30 transition-colors"
            >
              <h3 className="font-semibold text-foreground mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge key={skill} variant="outline" className="hover:bg-primary/10 transition-colors">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
