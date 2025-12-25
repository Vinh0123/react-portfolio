"use client"

import { PORTFOLIO_DATA } from "@/constants/portfolio"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function AboutSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="about" className="py-20 px-4 bg-muted/30">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold animate-in fade-in slide-in-from-bottom-4 duration-700">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            {PORTFOLIO_DATA.personal.description}
          </p>
        </div>

        <div ref={ref} className="grid md:grid-cols-3 gap-8">
          {PORTFOLIO_DATA.skills.map((skillGroup, index) => (
            <div
              key={skillGroup.category}
              className={`space-y-4 p-6 bg-background rounded-lg border transition-all duration-500 hover:border-primary hover:shadow-lg hover:scale-105 ${
                isVisible ? "animate-in fade-in slide-in-from-bottom-4" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-xl font-semibold">{skillGroup.category}</h3>
              <ul className="space-y-2">
                {skillGroup.items.map((skill, idx) => (
                  <li
                    key={skill}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-300 pl-2 hover:pl-4"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
