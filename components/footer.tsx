"use client"

import { ArrowUp } from "lucide-react"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const footerLinks = [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Sitemap", href: "#" },
  ]

  return (
    <footer className="bg-card border-t border-border/40 relative overflow-hidden">
      {/* Background animated lines */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,#ffffff_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse" />
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Left section */}
          <div className="text-center md:text-left space-y-2 animate-in fade-in slide-in-from-left-4 duration-700">
            <p className="text-sm text-muted-foreground">&copy; 2025 Portfolio. All rights reserved.</p>
            <p className="text-xs text-muted-foreground/70">Crafted with care for an exceptional web experience.</p>
          </div>

          {/* Center section - Links */}
          <div className="flex gap-8">
            {footerLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 relative group animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Right section - Back to top button */}
          <button
            onClick={scrollToTop}
            className="p-2 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:scale-110 animate-in fade-in slide-in-from-right-4 duration-700 group"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>
        </div>

        {/* Divider */}
        <div className="mt-8 pt-8 border-t border-border/30">
          <div className="flex justify-center gap-2 text-xs text-muted-foreground/50">
            <span>●</span>
            <span>Portfolio 2025</span>
            <span>●</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
