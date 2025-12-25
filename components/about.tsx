export default function About() {
  return (
    <section id="about" className="border-b border-border/40 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl">
          <h2 className="text-4xl font-bold mb-8">Về tôi</h2>

          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Tôi là một lập trình viên frontend đam mê tạo ra các giao diện người dùng dễ tiếp cận và có hiệu suất cao.
              Với niềm yêu thích kết hợp thiết kế tư duy với kỹ thuật vững chắc, tôi tạo ra những trải nghiệm không chỉ
              đẹp mắt mà còn được xây dựng kỹ lưỡng để có hiệu suất tối ưu.
            </p>

            <p>
              Hiện tại, tôi là một lập trình viên cấp cao, chuyên tạo ra các thành phần quan trọng cho các ứng dụng web.
              Tôi làm việc chặt chẽ với các nhóm đa chức năng để đảm bảo nền tảng của chúng tôi đáp ứng các tiêu chuẩn
              accessibility web và cung cấp trải nghiệm đặc biệt cho người dùng.
            </p>

            <p>
              Trong thời gian rảnh, tôi đọc sách, chơi thể thao hoặc tìm hiểu các công nghệ mới trong web development.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-6">
            {["React", "TypeScript", "Next.js", "Tailwind CSS", "Node.js", "JavaScript"].map((skill) => (
              <div key={skill} className="p-4 rounded-lg bg-card border border-border">
                <p className="font-semibold text-foreground">{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
