import { GraduationCap, Award } from "lucide-react"

export function Education() {
  return (
    <section id="education" className="py-20">
      <div className="container mx-auto px-6">
        <div className="space-y-4 mb-12">
          <h2 className="text-3xl font-bold text-foreground">Education & Certificates</h2>
          <div className="w-20 h-1 bg-primary rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 rounded-lg bg-card border border-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg">
                  Posts and Telecommunications Institute of Technology
                </h3>
                <p className="text-muted-foreground">Information Technology</p>
                <p className="text-sm text-primary font-mono mt-2">2017 - 2022</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-lg bg-card border border-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg">TOEIC Certificate</h3>
                <p className="text-muted-foreground">Score: 600/990</p>
                <p className="text-sm text-primary font-mono mt-2">October 2022</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
