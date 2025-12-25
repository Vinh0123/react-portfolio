"use client"

import { useEffect, useRef } from "react"
import { PORTFOLIO_DATA } from "@/constants/portfolio"

export default function TechStackSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const items = sectionRef.current?.querySelectorAll("[data-tech-item]")
          items?.forEach((item, index) => {
            setTimeout(() => {
              item.classList.add("animate-in")
            }, index * 50)
          })
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-background to-secondary/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">Tech Stack</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tools and technologies I use to build exceptional digital experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PORTFOLIO_DATA.techStack.map((stack, idx) => (
            <div
              key={idx}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <h3 className="text-lg font-semibold text-primary mb-5 flex items-center gap-2">
                <span className="w-1 h-6 bg-gradient-to-b from-primary to-accent rounded-full"></span>
                {stack.category}
              </h3>

              <div className="flex flex-wrap gap-2.5">
                {stack.tech.map((tech, i) => (
                  <span
                    key={i}
                    data-tech-item
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary/8 to-accent/8 text-foreground text-sm font-medium border border-primary/20 hover:border-primary/60 hover:bg-primary/15 hover:shadow-md hover:shadow-primary/20 transition-all duration-300 cursor-default opacity-0 group-hover:scale-105"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
