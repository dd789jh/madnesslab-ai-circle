import { Rocket, Users, Sparkles, TrendingUp } from "lucide-react";

const missions = [
  {
    icon: Rocket,
    title: "AI 生产力革命",
    description: "用 AI 重构你的工作流程，实现 10 倍效率提升"
  },
  {
    icon: Users,
    title: "人机共生时代",
    description: "学会与 AI 协作，成为增强型人类"
  },
  {
    icon: Sparkles,
    title: "自动化收入系统",
    description: "构建 AI 驱动的自动化赚钱机器"
  },
  {
    icon: TrendingUp,
    title: "未来思维模型",
    description: "提前 5 年看到趋势，抓住时代红利"
  }
];

const Mission2049 = () => {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-3 rounded-full bg-accent/10 border border-accent/30 mb-6">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">Mission</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            2049 视角：我们在为<span className="text-primary">哪一年</span>做准备？
          </h2>
          <div className="max-w-3xl mx-auto space-y-4 text-base md:text-lg text-muted-foreground">
            <p>
              2049 不只是一个年份，它代表着<span className="text-foreground font-semibold">人类与 AI 深度共生</span>的未来
            </p>
            <p>
              在那个时代，不懂 AI 的人类将被边缘化
            </p>
            <p className="text-accent font-semibold">
              AI 疯实验室帮助你提前建立未来优势
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {missions.map((mission, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-medium hover:-translate-y-2"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4 group-hover:shadow-soft transition-shadow">
                <mission.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                {mission.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {mission.description}
              </p>
            </div>
          ))}
        </div>

        {/* Vision Statement */}
        <div className="mt-20 max-w-4xl mx-auto">
          <div className="p-8 md:p-12 rounded-2xl bg-gradient-card border border-primary/20 shadow-medium">
            <p className="text-xl md:text-2xl font-bold text-center mb-6 bg-gradient-primary bg-clip-text text-transparent">
              "普通人学工具，疯人学未来"
            </p>
            <p className="text-base text-center text-muted-foreground">
              我们不是在教你今天的 AI，而是在训练你掌握未来 25 年的生存技能
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission2049;
