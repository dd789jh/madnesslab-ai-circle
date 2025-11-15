import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, TrendingUp, Video, Database, Telescope } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const CrazyPrograms = () => {
  const { t } = useLanguage();

  const programs = [
    {
      icon: Zap,
      title: t("AI 生产力狂暴模式", "AI Productivity Mastery"),
      description: t("掌握最前沿的 AI 工具矩阵，构建自动化工作流。", "Master the cutting-edge AI toolkit and architect automated workflows."),
      details: t(
        "从 ChatGPT 到 Midjourney，从自动化脚本到智能助手，打造属于你的 AI 生产力系统。",
        "From ChatGPT to Midjourney, from automation scripts to intelligent assistants — architect your personalized AI productivity ecosystem."
      )
    },
    {
      icon: TrendingUp,
      title: t("AI 创业与收入裂变", "AI Entrepreneurship & Revenue Acceleration"),
      description: t("用 AI 降低创业门槛，实现被动收入与规模化。", "Leverage AI to lower entry barriers, unlock passive income, and achieve exponential scale."),
      details: t(
        "学会用 AI 快速测试商业想法、自动化营销、构建数字产品，让收入指数级增长。",
        "Master rapid business validation with AI, automate your marketing engine, and build scalable digital products for exponential revenue growth."
      )
    },
    {
      icon: Video,
      title: t("AI 内容爆破体系", "AI Content Engine"),
      description: t("短视频、文案、品牌内容的 AI 批量生产方法论。", "Systematic AI methodology for producing video, copy, and brand content at scale."),
      details: t(
        "用 AI 实现内容的规模化生产，从 0 到 1 打造个人 IP，让内容为你自动工作。",
        "Achieve industrial-scale content production with AI, build your personal brand from the ground up, and create self-sustaining content systems."
      )
    },
    {
      icon: Database,
      title: t("第二大脑 × 自动化工作流", "Second Brain × Intelligent Automation"),
      description: t("构建你的数字分身，实现知识管理与任务自动化。", "Architect your digital twin for advanced knowledge management and seamless task automation."),
      details: t(
        "用 AI 建立个人知识库、自动化日常工作、创建智能工作流，释放你的时间和精力。",
        "Construct an AI-powered personal knowledge repository, automate routine operations, and engineer intelligent workflows to reclaim your time and cognitive resources."
      )
    },
    {
      icon: Telescope,
      title: t("2049 未来预言术", "2049 Foresight Framework"),
      description: t("趋势分析、战略思维、未来洞察的训练体系。", "Comprehensive training in trend analysis, strategic thinking, and future intelligence."),
      details: t(
        "学会像未来人一样思考，提前看到趋势，在变化中找到机会，建立长期优势。",
        "Develop future-forward thinking, identify emerging trends before they materialize, spot opportunities in disruption, and establish sustainable competitive advantages."
      )
    }
  ];
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            {t("五大", "Five ")}<span className="text-primary">{t("疯学", "Mad Studies")}</span>{t("：未来人类的必修技能", ": Essential Skills for Future Humans")}
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            {t(
              "这不是普通的课程列表，这是你通往 2049 的",
              "This is not an ordinary course list, these are your "
            )}<span className="text-accent font-semibold">{t("五个关键维度", "five key dimensions")}</span>{t("", " to 2049")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
          {programs.map((program, index) => (
            <Card 
              key={index}
              className={`border-border bg-card hover:border-primary/50 transition-all hover:shadow-medium hover:-translate-y-2 ${
                index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 shadow-soft">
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
          <div className="p-8 rounded-2xl bg-gradient-card border border-accent/20">
            <p className="text-center text-base md:text-lg text-muted-foreground mb-4">
              <span className="text-accent font-bold">{t("重要提醒：", "Important Note:")}</span>
            </p>
            <p className="text-center text-foreground/90">
              {t(
                "这五大疯学不是分散的课程，而是一个",
                "These five mad studies are not separate courses, but a "
              )}<span className="text-primary font-semibold">{t("完整的成长体系", "complete growth system")}</span>{t(
                "。它们相互关联，共同帮你建立面向未来的核心竞争力。",
                ". They are interconnected, helping you build core competitiveness for the future."
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CrazyPrograms;
