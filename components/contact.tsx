import { Button } from "@/components/ui/button"
import { Mail, Linkedin, Github, Twitter } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="border-b border-border/40 py-20">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-6">Hãy liên hệ với tôi</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Tôi luôn mở để trao đổi về dự án mới, ý tưởng sáng tạo hoặc bất kỳ cơ hội hợp tác nào.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <a
            href="mailto:hello@example.com"
            className="p-6 rounded-lg border border-border/50 hover:border-primary/50 hover:bg-accent/50 transition-all group"
          >
            <Mail className="mb-4 text-primary" size={24} />
            <h3 className="font-semibold mb-2">Email</h3>
            <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              hello@example.com
            </p>
          </a>

          <a
            href="#"
            className="p-6 rounded-lg border border-border/50 hover:border-primary/50 hover:bg-accent/50 transition-all group"
          >
            <Linkedin className="mb-4 text-primary" size={24} />
            <h3 className="font-semibold mb-2">LinkedIn</h3>
            <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              /in/yourprofile
            </p>
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-12">
          <a
            href="#"
            className="p-3 rounded-lg bg-card border border-border/50 hover:border-primary/50 hover:bg-accent/50 transition-all"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="#"
            className="p-3 rounded-lg bg-card border border-border/50 hover:border-primary/50 hover:bg-accent/50 transition-all"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="#"
            className="p-3 rounded-lg bg-card border border-border/50 hover:border-primary/50 hover:bg-accent/50 transition-all"
            aria-label="Twitter"
          >
            <Twitter size={20} />
          </a>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button size="lg">Bắt đầu cuộc trò chuyện</Button>
        </div>
      </div>
    </section>
  )
}
