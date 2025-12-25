import { Button } from "@/components/ui/button"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"

export default function Hero() {
  return (
    <section className="min-h-[90vh] flex items-center border-b border-border/40">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            Xin chào, tôi là <span className="text-primary">Lập Trình Viên</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
            Tôi tạo ra các trải nghiệm web tuyệt vời bằng cách kết hợp thiết kế tư duy với kỹ thuật vững chắc. Tôi
            chuyên tạo các ứng dụng có hiệu suất cao và dễ sử dụng.
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-4 mb-12 flex-wrap">
            <Button size="lg" className="gap-2">
              Xem dự án của tôi
              <ArrowRight size={18} />
            </Button>
            <Button size="lg" variant="outline">
              Liên hệ tôi
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex gap-6">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="GitHub">
              <Github size={24} />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Email">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
