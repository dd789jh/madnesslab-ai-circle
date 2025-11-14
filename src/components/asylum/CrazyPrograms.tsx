import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, TrendingUp, Video, Database, Telescope } from "lucide-react";

const programs = [
  {
    icon: Zap,
    title: "AI 生产力狂暴模式",
    description: "掌握最前沿的 AI 工具矩阵，构建自动化工作流。",
    details: "从 ChatGPT 到 Midjourney，从自动化脚本到智能助手，打造属于你的 AI 生产力系统。"
  },
  {
    icon: TrendingUp,
    title: "AI 创业与收入裂变",
    description: "用 AI 降低创业门槛，实现被动收入与规模化。",
    details: "学会用 AI 快速测试商业想法、自动化营销、构建数字产品，让收入指数级增长。"
  },
  {
    icon: Video,
    title: "AI 内容爆破体系",
    description: "短视频、文案、品牌内容的 AI 批量生产方法论。",
    details: "用 AI 实现内容的规模化生产，从 0 到 1 打造个人 IP，让内容为你自动工作。"
  },
  {
    icon: Database,
    title: "第二大脑 × 自动化工作流",
    description: "构建你的数字分身，实现知识管理与任务自动化。",
    details: "用 AI 建立个人知识库、自动化日常工作、创建智能工作流，释放你的时间和精力。"
  },
  {
    icon: Telescope,
    title: "2049 未来预言术",
    description: "趋势分析、战略思维、未来洞察的训练体系。",
    details: "学会像未来人一样思考，提前看到趋势，在变化中找到机会，建立长期优势。"
  }
];

const CrazyPrograms = () => {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            五大<span className="text-primary">疯学</span>：未来人类的必修技能
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            这不是普通的课程列表，这是你通往 2049 的<span className="text-accent font-semibold">五个关键维度</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {programs.map((program, index) => (
            <Card 
              key={index}
              className={`border-border bg-card hover:border-primary/50 transition-all hover:shadow-cyber hover:-translate-y-2 ${
                index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-gradient-cyber flex items-center justify-center mb-4 shadow-glow-blue">
                  <program.icon className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-xl">
                  {program.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="font-semibold text-foreground text-sm">
                  {program.description}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {program.details}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="p-8 rounded-2xl bg-gradient-dark border border-accent/20">
            <p className="text-center text-base md:text-lg text-muted-foreground mb-4">
              <span className="text-accent font-bold">重要提醒：</span>
            </p>
            <p className="text-center text-foreground/90">
              这五大疯学不是分散的课程，而是一个<span className="text-primary font-semibold">完整的成长体系</span>。
              它们相互关联，共同帮你建立面向未来的核心竞争力。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CrazyPrograms;
