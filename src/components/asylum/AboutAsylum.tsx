import { Card, CardContent } from "@/components/ui/card";
import { Brain, Zap } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutAsylum = () => {
  const { t } = useLanguage();
  return (
    <section className="py-16 md:py-24 bg-gradient-hero">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            {t("为什么叫", "Why")} <span className="text-primary">{t("AI 疯人院", "AI Madness Lab")}</span>{t("？", "?")}
          </h2>
          <div className="max-w-3xl mx-auto space-y-4 text-base md:text-lg text-muted-foreground">
            <p>
              {t("外面的人觉得玩 AI 玩到疯，这里的人叫", "Outsiders think we're obsessed with AI to the point of madness — here, we call each other")} <span className="text-accent font-semibold">{t("院友", "Fellows")}</span>
            </p>
            <p>
              <span className="text-primary font-bold">{t("AI 疯人院", "AI Madness Lab")}</span>
              {t("不仅仅是一个 AI 课程，而是一个面向未来的人类增强计划。", " is not merely an AI training program — it's a comprehensive human enhancement initiative designed for the future.")}
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="border-primary/30 bg-card/50 backdrop-blur-sm shadow-medium">
            <CardContent className="p-8">
              <div className="w-14 h-14 rounded-lg bg-gradient-primary flex items-center justify-center mb-6 shadow-soft">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4">
                {t("从 AI 课程到未来学院", "From AI Course to Future Academy")}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t(
                  "我们不再是传统的 AI 工具培训班。我们升级成为一个面向未来的人类增强计划，帮助每个成员建立起在 AI 时代的长期竞争力，成为真正的增强型人类。",
                  "We've transcended traditional AI tool training. We've evolved into a forward-looking human enhancement initiative, equipping each member with sustainable competitive advantages in the AI era to become genuinely augmented professionals."
                )}
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent/30 bg-card/50 backdrop-blur-sm shadow-medium">
            <CardContent className="p-8">
              <div className="w-14 h-14 rounded-lg bg-gradient-warm flex items-center justify-center mb-6 shadow-soft">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4">
                {t("不是学生，是院友", "Not Students, but Fellows")}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t("在这里，每个人不叫学员，叫", "Here, we don't call participants students — they're ")}<span className="text-primary font-semibold">{t("院友", "Fellows")}</span>{t("。因为我们相信，未来属于那些敢于探索、乐于分享、持续迭代的人。", ". Because we believe the future belongs to those who dare to explore, generously share, and continuously iterate.")}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Brand Story */}
        <div className="mt-12 max-w-4xl mx-auto text-center">
          <div className="inline-block px-6 py-3 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              {t("品牌故事", "Brand Story")}
            </span>
          </div>
          <div className="space-y-4 text-base md:text-lg text-foreground/90 leading-relaxed">
            <p>
              {t(
                "AI 疯人院诞生于 2025 年，创始人在探索 AI 的过程中发现：真正能驾驭 AI 的人，往往是那些不正常的人 —— 他们敢于打破常规，勇于尝试新事物，拥抱不确定性。",
                "AI Madness Lab was born in 2025. The founders discovered that those who truly master AI are often the abnormal ones — they dare to break conventions, try new things, and embrace uncertainty."
              )}
            </p>
            <p>
              {t(
                "于是，AI 疯人院应运而生。这里不是一个传统的培训机构，而是一个聚集了疯子们的精神家园，大家一起探索 AI 的边界，用疯狂的想法和行动，创造属于未来的可能性。",
                "Thus, AI Madness Lab was created. This is not a traditional training institution, but a spiritual home for mad ones to explore AI boundaries together, using crazy ideas and actions to create future possibilities."
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutAsylum;
