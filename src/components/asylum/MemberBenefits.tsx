import { Gift, Workflow, Users, Rocket, TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const MemberBenefits = () => {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: Workflow,
      title: t("系统化 AI 训练", "Comprehensive AI Curriculum"),
      description: t(
        "完整的 AI 学习路径，从入门到精通，配合实战项目和院友社群支持",
        "Structured learning pathway from foundations to mastery, complemented by hands-on projects and peer-driven community support"
      )
    },
    {
      icon: Gift,
      title: t("可复制的工作流与模板", "Battle-Tested Workflows & Templates"),
      description: t(
        "获取经过验证的 AI 工具配置、提示词模板、自动化脚本，拿来即用。",
        "Access proven AI configurations, prompt libraries, and automation scripts — ready for immediate deployment."
      )
    },
    {
      icon: Users,
      title: t("真实陪跑的社群", "Active Peer Learning Network"),
      description: t(
        "加入活跃的院友社群，与志同道合的伙伴一起成长、分享和协作",
        "Join a vibrant community of like-minded fellows committed to collaborative growth, knowledge sharing, and mutual advancement"
      )
    },
    {
      icon: Rocket,
      title: t("内容共创机会", "Strategic Co-Creation Initiatives"),
      description: t(
        "与院友一起做项目、打造 IP、实现商业化，不只是学习者，更是创造者。",
        "Collaborate with fellows on projects, build intellectual property, and achieve commercialization — you're not just learning, you're creating."
      )
    },
    {
      icon: TrendingUp,
      title: t("面向 2049 的长期成长路径", "Future-Proof Development Trajectory to 2049"),
      description: t(
        "不只是解决当下问题，而是建立持续进化的能力，始终保持未来优势。",
        "Beyond immediate solutions — cultivate continuous evolution capabilities to maintain competitive advantages well into the future."
      )
    }
  ];
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            {t("成为", "Become a ")}<span className="text-accent">{t("院友", "Fellow")}</span>{t("，你将获得", ", You Will Get")}
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("这不只是一个学习平台，更是一个", "This is not just a learning platform, but a ")}<span className="text-primary font-semibold">{t("成长生态", "growth ecosystem")}</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto mb-12">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-medium hover:-translate-y-2"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6 group-hover:shadow-soft transition-shadow">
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
          <div className="md:col-span-2 lg:col-span-1 p-8 rounded-xl bg-gradient-accent border border-accent/30 shadow-medium">
            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-6 shadow-soft">
              <Gift className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-accent">
              {t("+ 更多隐藏福利", "+ More Hidden Benefits")}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t(
                "定期的线下活动、行业大咖分享、独家资源对接、商业合作机会...这些都是院友专属的疯狂红利。",
                "Regular offline events, industry expert sharing, exclusive resource connections, business collaboration opportunities... these are fellow-exclusive madness dividends."
              )}
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <div className="p-8 md:p-10 rounded-2xl bg-card border border-primary/20">
            <p className="text-lg md:text-xl font-semibold text-foreground mb-4">
              {t("💡 重要提示", "💡 Important Note")}
            </p>
            <p className="text-base text-muted-foreground">
              {t(
                "AI 疯人院不是速成班，而是一个长期成长型社群。我们拒绝课程思维，拥抱院友文化。",
                "AI Madness Lab is not a quick-fix bootcamp, but a long-term growth community. We reject course mindset and embrace fellow culture."
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MemberBenefits;
