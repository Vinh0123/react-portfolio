import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowUpRight } from "lucide-react"

export default function Projects() {
  const projects = [
    {
      title: "E-commerce Platform",
      description: "Một nền tảng mua sắm hiện đại với tính năng checkout nâng cao, quản lý giỏ hàng và thanh toán.",
      tags: ["React", "Next.js", "TypeScript", "Stripe"],
      link: "#",
    },
    {
      title: "Analytics Dashboard",
      description: "Bảng điều khiển phân tích thời gian thực với biểu đồ tương tác và báo cáo chi tiết.",
      tags: ["React", "Chart.js", "TailwindCSS", "Node.js"],
      link: "#",
    },
    {
      title: "Task Management App",
      description: "Ứng dụng quản lý nhiệm vụ với tính năng cộng tác, được tối ưu hóa cho hiệu suất cao.",
      tags: ["React", "Firebase", "Real-time Sync"],
      link: "#",
    },
    {
      title: "Design System",
      description: "Thư viện thành phần UI có thể tái sử dụng được dùng trên nhiều dự án nội bộ.",
      tags: ["React", "Storybook", "TypeScript"],
      link: "#",
    },
  ]

  return (
    <section id="projects" className="border-b border-border/40 py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12">Dự án</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="border border-border/50 hover:border-primary/50 transition-colors">
              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription className="text-base text-muted-foreground">{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2 flex-wrap">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 rounded-md bg-secondary/20 text-secondary-foreground text-xs">
                      {tag}
                    </span>
                  ))}
                </div>

                <Button variant="outline" size="sm" className="gap-2 w-full bg-transparent">
                  Xem dự án
                  <ArrowUpRight size={16} />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
