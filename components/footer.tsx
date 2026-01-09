import Link from "next/link"
import { Github, Linkedin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} Vo Anh Tuan. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="https://github.com/voanhtuan99"
              target="_blank"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github size={18} />
            </Link>
            <Link
              href="https://www.linkedin.com/in/vatuandev/"
              target="_blank"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin size={18} />
            </Link>
            <Link
              href="mailto:tuanvo19991604@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail size={18} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
