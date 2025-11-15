import { Check, TrendingUp, Zap, Sparkles, Target, Brain } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const WhoIsThisFor = () => {
  const { t, language } = useLanguage();

  const targetAudience = language === "zh" ? [
    {
      text: "想用 AI 提升收入的创业者和自由职业者",
      icon: TrendingUp,
      color: "text-green-500"
    },
    {
      text: "想用 AI 做自动化、减少重复劳动的职场人",
      icon: Zap,
      color: "text-yellow-500"
    },
    {
      text: "想打造个人 IP / 自媒体的内容创作者",
      icon: Sparkles,
      color: "text-purple-500"
    },
    {
      text: "对未来有点焦虑，但愿意主动改变的行动派",
      icon: Target,
      color: "text-blue-500"
    },
    {
      text: "身边的人觉得你对 AI 有点太上头的疯子",
      icon: Brain,
      color: "text-pink-500"
    }
  ] : [
    {
      text: "Entrepreneurs and freelancers seeking to accelerate revenue growth through AI",
      icon: TrendingUp,
      color: "text-green-500"
    },
    {
      text: "Professionals aiming to leverage AI automation to eliminate repetitive tasks",
      icon: Zap,
      color: "text-yellow-500"
    },
    {
      text: "Content creators ready to architect a personal brand or media presence",
      icon: Sparkles,
      color: "text-purple-500"
    },
    {
      text: "Proactive individuals with future anxiety who are committed to transformation",
      icon: Target,
      color: "text-blue-500"
    },
    {
      text: "The visionaries whose peers think they're obsessively passionate about AI",
      icon: Brain,
      color: "text-pink-500"
    }
  ];
  return (
    <section className="py-16 md:py-24 bg-gradient-hero">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              {t("谁适合加入 ", "Who Should Join ")}<span className="text-primary">{t("AI 疯人院", "AI Madness Lab")}</span>{t("？", "?")}
            </h2>
            <p className="text-base md:text-lg text-muted-foreground">
              {t("如果你符合以下任何一条，这里就是为你准备的", "If you match any of the following, this place is for you")}
            </p>
          </div>

          <div className="space-y-3 mb-10">
            {targetAudience.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div 
                  key={index}
                  className="flex items-start gap-4 p-6 rounded-xl bg-card/50 border border-border hover:border-primary/50 transition-all hover:shadow-medium backdrop-blur-sm group"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-primary/10 flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform">
                    <IconComponent className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center shadow-soft mt-1">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <p className="text-base md:text-lg text-foreground flex-1">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-8 md:p-12 rounded-2xl bg-card border border-accent/30 text-center mb-8">
            <p className="text-xl md:text-2xl font-bold mb-4 text-accent">
              {t("如果你感觉自己和周围的世界格格不入...", "If you feel out of sync with the world around you...")}
            </p>
            <p className="text-base md:text-lg text-muted-foreground mb-6">
              {t("恭喜你，你可能已经是一个未来人类了。", "Congratulations, you might already be a future human.")}
            </p>
            <p className="text-foreground/90">
              {t("AI 疯人院就是你的", "AI Madness Lab is your ")}<span className="text-primary font-semibold">{t("精神家园", "spiritual home")}</span>{t(
                "，在这里，没有人会觉得你疯，因为大家都在用行动塑造未来。",
                ". Here, no one thinks you're crazy, because everyone is shaping the future through action."
              )}
            </p>
          </div>

          <div className="p-8 md:p-12 rounded-2xl bg-gradient-card border border-primary/20 shadow-medium">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">
              {t("想通过 ", "Want to become an industry leader through ")}<span className="text-primary">{t("AI 智能体", "AI Agents")}</span>{t(" 成为行业领军者？", "?")}
            </h3>
            <div className="space-y-6 text-foreground/90">
              <p className="text-base md:text-lg leading-relaxed">
                {t(
                  "在 AI 疯人院，我们不只是教你使用 AI 工具，更重要的是帮助你打造属于自己的 ",
                  "At AI Madness Lab, we don't just teach you to use AI tools, we help you build your own "
                )}<span className="font-semibold text-primary">{t("AI 智能体矩阵", "AI Agent Matrix")}</span>{t("。", ".")}
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-background/50 border border-border">
                  <h4 className="font-semibold text-accent mb-2">
                    {t("🚀 AI 赋能加速", "🚀 AI-Powered Acceleration")}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {t(
                      "让 AI 智能体成为你的 24/7 助手，自动化处理重复工作，让你专注于战略决策",
                      "Make AI agents your 24/7 assistants, automate repetitive work so you can focus on strategic decisions"
                    )}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-border">
                  <h4 className="font-semibold text-accent mb-2">
                    {t("💡 创新突破", "💡 Innovation Breakthrough")}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {t(
                      "掌握 AI 智能体的构建方法，在你的领域创造前所未有的解决方案",
                      "Master AI agent building methods to create unprecedented solutions in your field"
                    )}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-border">
                  <h4 className="font-semibold text-accent mb-2">
                    {t("📈 效率倍增", "📈 Efficiency Multiplier")}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {t(
                      "通过智能体矩阵实现工作流程自动化，效率提升 10 倍以上",
                      "Automate workflows through agent matrix for 10x+ efficiency boost"
                    )}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-border">
                  <h4 className="font-semibold text-accent mb-2">
                    {t("🎯 行业领先", "🎯 Industry Leadership")}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {t(
                      "率先掌握 AI 智能体技术，在你的行业中建立不可替代的竞争优势",
                      "Master AI agent technology first and build irreplaceable competitive advantages in your industry"
                    )}
                  </p>
                </div>
              </div>
              <p className="text-center text-base md:text-lg font-semibold text-primary pt-4">
                {t(
                  "加入 AI 疯人院，让我们一起用 AI 智能体重新定义你所在的行业！",
                  "Join AI Madness Lab and let's redefine your industry with AI agents together!"
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoIsThisFor;
