import { Gift, Workflow, Users, Rocket, TrendingUp } from "lucide-react";

const benefits = [
  {
    icon: Workflow,
    title: "系统化 AI 训练",
    description: "不是零散的教程，而是完整的成长路径，从入门到精通的全方位训练体系。"
  },
  {
    icon: Gift,
    title: "可复制的工作流与模板",
    description: "获取经过验证的 AI 工具配置、提示词模板、自动化脚本，拿来即用。"
  },
  {
    icon: Users,
    title: "真实陪跑的社群",
    description: "不是冷冰冰的录播课程，而是活跃的院友社群，随时交流、答疑、共创。"
  },
  {
    icon: Rocket,
    title: "内容共创机会",
    description: "与院友一起做项目、打造 IP、实现商业化，不只是学习者，更是创造者。"
  },
  {
    icon: TrendingUp,
    title: "面向 2049 的长期成长路径",
    description: "不只是解决当下问题，而是建立持续进化的能力，始终保持未来优势。"
  }
];

const MemberBenefits = () => {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            成为<span className="text-accent">院友</span>，你将收获：
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            这不只是一个学习平台，更是一个<span className="text-primary font-semibold">成长生态</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-cyber hover:-translate-y-2"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-cyber flex items-center justify-center mb-6 group-hover:shadow-glow-blue transition-shadow">
                <benefit.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                {benefit.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}

          {/* Extra highlight card */}
          <div className="md:col-span-2 lg:col-span-1 p-8 rounded-xl bg-gradient-dark border border-accent/30 shadow-glow-green">
            <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mb-6 shadow-glow-green">
              <Gift className="w-7 h-7 text-accent-foreground" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-accent">
              + 更多隐藏福利
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              定期的线下活动、行业大咖分享、独家资源对接、商业合作机会...
              这些都是院友专属的"疯狂红利"。
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <div className="p-8 md:p-10 rounded-2xl bg-card border border-primary/20">
            <p className="text-lg md:text-xl font-semibold text-foreground mb-4">
              💡 重要提示
            </p>
            <p className="text-base text-muted-foreground">
              AI 疯人院不是<span className="text-destructive font-semibold">收割型课程</span>，
              而是<span className="text-primary font-semibold">成长型社群</span>。
              我们相信长期主义，陪伴每个院友持续进化，共同走向 2049。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MemberBenefits;
