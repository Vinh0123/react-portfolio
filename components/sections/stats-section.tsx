"use client"

import { useEffect, useRef, useState } from "react"
import { PORTFOLIO_DATA } from "@/constants/portfolio"

export default function StatsSection() {
  const [counts, setCounts] = useState<Record<string, number>>({})
  const sectionRef = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true

          PORTFOLIO_DATA.stats.forEach((stat, index) => {
            const numValue = Number.parseInt(stat.value)
            let current = 0
            const increment = Math.ceil(numValue / 50)

            const timer = setInterval(() => {
              current += increment
              if (current >= numValue) {
                current = numValue
                clearInterval(timer)
              }
              setCounts((prev) => ({
                ...prev,
                [index]: current,
              }))
            }, 20)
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
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-background/95 to-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PORTFOLIO_DATA.stats.map((stat, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:bg-card/50"
            >
              <div className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                {counts[index] ?? 0}
                {stat.value.replace(/\d+/g, "")}
              </div>
              <p className="text-foreground/70 text-sm sm:text-base font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
