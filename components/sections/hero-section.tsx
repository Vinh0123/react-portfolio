"use client"

import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

export default function HeroSection() {
  const [displayedText, setDisplayedText] = useState("")
  const fullText = "Creative Developer"

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(interval)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-background px-6 py-20 relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 left-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
        <h1 className="text-6xl md:text-7xl font-bold text-balance tracking-tight">
          {displayedText}
          <span className="animate-pulse">|</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
          Crafting beautiful and functional digital experiences with modern technologies
        </p>

        <div className="flex gap-4 justify-center pt-8 flex-wrap animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700">
          <Button
            size="lg"
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 hover:scale-105 transition-transform duration-300 font-medium"
          >
            View My Work
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 hover:scale-105 transition-transform duration-300 font-medium"
          >
            Get in Touch
          </Button>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
