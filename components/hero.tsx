import Link from "next/link"
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-primary font-mono text-sm">Hello, I&apos;m</p>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground text-balance">Vo Anh Tuan</h1>
              <h2 className="text-2xl md:text-3xl font-semibold text-muted-foreground">Fullstack Developer</h2>
            </div>

            <p className="text-muted-foreground leading-relaxed max-w-lg">
              Dedicated Fullstack Developer with 4 years of experience specializing in web development within the
              JavaScript/TypeScript ecosystem. Passionate about learning new technologies and integrating AI services
              into practical web solutions.
            </p>

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-primary" />
                <span>Ho Chi Minh, Vietnam</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-primary" />
                <span>tuanvo19991604@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-primary" />
                <span>0345160969</span>
              </div>
            </div>

            <div className="flex gap-4">
              <Button asChild>
                <a href="#contact">Get in Touch</a>
              </Button>
              <Button asChild variant="outline">
                <a href="#projects">View Projects</a>
              </Button>
            </div>

            <div className="flex gap-4 pt-4">
              <Link
                href="https://github.com/voanhtuan99"
                target="_blank"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Github size={24} />
              </Link>
              <Link
                href="https://www.linkedin.com/in/vatuandev/"
                target="_blank"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin size={24} />
              </Link>
              <Link
                href="mailto:tuanvo19991604@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail size={24} />
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <div className="w-64 h-64 rounded-full bg-card border border-border flex items-center justify-center">
                  <span className="text-6xl font-bold text-primary">VAT</span>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-lg bg-card border border-border flex items-center justify-center">
                <span className="text-3xl font-bold text-foreground">4+</span>
              </div>
              <p className="absolute -top-4 -right-4 translate-x-full ml-2 text-xs text-muted-foreground w-16">
                Years Experience
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
