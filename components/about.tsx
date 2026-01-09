import { Code2, Database, Globe, Sparkles } from "lucide-react"

const highlights = [
  {
    icon: Code2,
    title: "Frontend Development",
    description: "Vue.js, Svelte, Next.js with modern UI frameworks",
  },
  {
    icon: Database,
    title: "Backend Development",
    description: "Node.js, Python (FastAPI), Java (Spring Boot)",
  },
  {
    icon: Globe,
    title: "Full Stack Solutions",
    description: "End-to-end web applications with scalable architecture",
  },
  {
    icon: Sparkles,
    title: "AI Integration",
    description: "Integrating AI services into practical web solutions",
  },
]

export function About() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <div className="space-y-4 mb-12">
          <h2 className="text-3xl font-bold text-foreground">About Me</h2>
          <div className="w-20 h-1 bg-primary rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              I&apos;m a dedicated Fullstack Developer with 4 years of experience specializing in web development within
              the JavaScript/TypeScript ecosystem. Proficient in building scalable applications using Vue.js, Next.js,
              and Node.js.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Additionally skilled in backend development with Python (FastAPI) and Java (Spring Boot). I&apos;m
              passionate about learning new technologies and integrating AI services into practical web solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Throughout my career, I&apos;ve worked on various projects ranging from admin panels for AI services to
              booking management systems and POS order systems. I enjoy collaborating with teams and taking on
              leadership roles when needed.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors"
              >
                <item.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
