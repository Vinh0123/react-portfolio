"use client"

import { Button } from "@/components/ui/button"
import { PORTFOLIO_DATA } from "@/constants/portfolio"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function ContactSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-b from-background to-muted/50">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold animate-in fade-in slide-in-from-bottom-4 duration-700">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            I'd love to hear from you. Feel free to reach out!
          </p>
        </div>

        <div ref={ref} className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          <p className="text-lg hover:text-primary transition-colors duration-300">
            <strong>Email:</strong>{" "}
            <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="text-primary hover:underline">
              {PORTFOLIO_DATA.personal.email}
            </a>
          </p>
          <p className="text-lg hover:text-primary transition-colors duration-300">
            <strong>Phone:</strong>{" "}
            <a href={`tel:${PORTFOLIO_DATA.personal.phone}`} className="text-primary hover:underline">
              {PORTFOLIO_DATA.personal.phone}
            </a>
          </p>
        </div>

        <div className="flex gap-4 justify-center pt-8 flex-wrap">
          {PORTFOLIO_DATA.socials.map((social, index) => (
            <Button
              key={social.name}
              variant="outline"
              size="lg"
              asChild
              className={`hover:scale-110 transition-transform duration-300 ${isVisible ? "animate-in fade-in slide-in-from-bottom-4" : "opacity-0"}`}
              style={{ animationDelay: `${index * 100 + 300}ms` }}
            >
              <a href={social.url} target="_blank" rel="noopener noreferrer">
                {social.name}
              </a>
            </Button>
          ))}
        </div>
      </div>
    </section>
  )
}
