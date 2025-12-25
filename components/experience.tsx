export default function Experience() {
  const experiences = [
    {
      title: "Senior Frontend Engineer",
      company: "Tech Company",
      period: "2023 - Present",
      description:
        "Phát triển và bảo trì các thành phần UI quan trọng, hợp tác với các nhóm đa chức năng để tối ưu hóa hiệu suất.",
      skills: ["React", "TypeScript", "Web Accessibility"],
    },
    {
      title: "Frontend Developer",
      company: "Digital Studio",
      period: "2021 - 2023",
      description: "Xây dựng các ứng dụng web có đáp ứng tốt, cải thiện UX/UI và tối ưu hóa hiệu suất.",
      skills: ["React", "JavaScript", "CSS"],
    },
    {
      title: "Junior Frontend Developer",
      company: "Startup",
      period: "2020 - 2021",
      description: "Bắt đầu sự nghiệp với việc xây dựng các tính năng giao diện người dùng và sửa lỗi.",
      skills: ["HTML", "CSS", "JavaScript"],
    },
  ]

  return (
    <section id="experience" className="border-b border-border/40 py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12">Kinh nghiệm</h2>

        <div className="max-w-3xl space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-primary mt-2" />
                {index !== experiences.length - 1 && <div className="w-0.5 h-32 bg-border my-4" />}
              </div>

              <div className="pb-8 flex-1">
                <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                <p className="text-primary text-sm mb-2">{exp.company}</p>
                <p className="text-xs text-muted-foreground mb-4">{exp.period}</p>
                <p className="text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>

                <div className="flex gap-2 flex-wrap">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
