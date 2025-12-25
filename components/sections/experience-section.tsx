"use client"

import { PORTFOLIO_DATA } from "@/constants/portfolio"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function ExperienceSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="experience" className="py-20 px-4 bg-muted/30">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold animate-in fade-in slide-in-from-bottom-4 duration-700">
            Experience
          </h2>
          <p className="text-lg text-muted-foreground animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            My professional journey and key roles
          </p>
        </div>

        <div ref={ref} className="space-y-8">
          {PORTFOLIO_DATA.experience.map((exp, index) => (
            <div
              key={exp.id}
              className={`border-l-4 border-primary pl-8 py-4 relative transition-all duration-500 hover:border-primary/60 hover:translate-x-2 ${
                isVisible ? "animate-in fade-in slide-in-from-left-4" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="absolute -left-3 top-6 w-5 h-5 bg-primary rounded-full border-4 border-background" />

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                <h3 className="text-2xl font-semibold">{exp.role}</h3>
                <span className="text-sm text-muted-foreground">
                  {exp.startDate} – {exp.endDate}
                </span>
              </div>
              <p className="text-primary font-medium mb-2">{exp.company}</p>
              <p className="text-muted-foreground">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
