import { Card, CardContent } from "@/components/ui/card";
import { Users, Calendar, Lightbulb, Sparkles, MapPin, MessageCircle, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const CommunityC = () => {
  const { t } = useLanguage();
  return (
    <section className="py-16 md:py-24 bg-gradient-hero">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="text-primary">{t("AI 疯人院", "AI Madness Lab")}</span> {t("的社群文化", "Community Culture")}
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            {t(
              "在 AI 疯人院，我们打破传统的师生关系，建立了一个平等、开放、充满创造力的社群文化",
              "At AI Madness Lab, we break traditional teacher-student relationships and build an equal, open, and creative community culture"
            )}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto mb-12">
          <Card className="border-primary/30 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-6 shadow-soft">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t('互称"院友"', 'Fellow Members')}</h3>
              <p className="text-sm text-muted-foreground">
                {t(
                  '在 AI 疯人院，没有"老师"和"学生"之分，大家都是院友。我们一起探索、一起成长，平等交流。',
                  'At AI Madness Lab, we eliminate traditional hierarchies — there are no "teachers" or "students," only Fellows. We explore collaboratively, grow collectively, and exchange ideas as equals.'
                )}
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent/30 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-warm flex items-center justify-center mx-auto mb-6 shadow-soft">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t("疯狂实验日", "Innovation Lab Days")}</h3>
              <p className="text-sm text-muted-foreground">
                {t(
                  '每月定期举办院友分享会，展示最新的 AI 实验成果和创意想法。在这里，没有"对错"，只有"敢不敢试"。',
                  'Monthly showcase sessions where Fellows present cutting-edge AI experiments and breakthrough ideas. Here, we celebrate bold experimentation over conventional correctness.'
                )}
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/30 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-6 shadow-soft">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t("共享共创", "Collaborative Innovation")}</h3>
              <p className="text-sm text-muted-foreground">
                {t(
                  "分享作品、策略、AI 工具配置，一起做项目、打造 IP",
                  "Share works, strategies, and AI configurations. Collaborate on projects, architect intellectual property, and co-create transformative initiatives."
                )}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="p-8 md:p-12 rounded-2xl bg-card border border-accent/20 text-center">
            <Sparkles className="w-12 h-12 text-accent mx-auto mb-6" />
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              {t("加入我们的社群", "Join Our Community")}
            </h3>
            <p className="text-base text-muted-foreground mb-8">
              {t(
                "我们建立了活跃的线上交流平台，更重要的是，我们更喜欢在线下社区见面学习：",
                "We have established active online communication platforms, but more importantly, we prefer to meet and learn in our offline community:"
              )}
            </p>
            
            <div className="space-y-6 mb-8">
              <div className="p-6 rounded-xl bg-gradient-primary/5 border border-primary/20">
                <MapPin className="w-10 h-10 text-primary mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-2 text-primary">
                  {t("线下社区见面", "Offline Community Meetups")}
                </h4>
                <p className="text-muted-foreground">
                  {t(
                    "我们更喜欢面对面交流！定期举办线下聚会、工作坊和实践活动，让院友们真实相遇，深度交流",
                    "We prefer face-to-face communication! Regularly organize offline gatherings, workshops and practical activities for members to truly meet and deeply exchange"
                  )}
                </p>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-4 text-foreground">
                  {t("在线联系方式", "Online Contact")}
                </h4>
                <div className="flex flex-wrap justify-center gap-4">
                  <a 
                    href="#" 
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-accent/10 border border-accent/30 hover:bg-accent/20 transition-colors"
                  >
                    <span className="text-accent font-semibold">{t("Telegram 频道", "Telegram Channel")}</span>
                  </a>
                  <a 
                    href="#" 
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-green-500/10 border border-green-500/30 hover:bg-green-500/20 transition-colors"
                  >
                    <span className="text-green-600 font-semibold">WhatsApp</span>
                  </a>
                  <a 
                    href="#" 
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-blue-500/10 border border-blue-500/30 hover:bg-blue-500/20 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-blue-600" />
                    <span className="text-blue-600 font-semibold">{t("在线客服", "Live Chat")}</span>
                  </a>
                  <a 
                    href="mailto:support@madnesslab.ai" 
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/20 transition-colors"
                  >
                    <Mail className="w-5 h-5 text-purple-600" />
                    <span className="text-purple-600 font-semibold">support@madnesslab.ai</span>
                  </a>
                </div>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground">
              {t("* Telegram 和 WhatsApp 链接将在加入后提供", "* Telegram and WhatsApp links will be provided after joining")}
            </p>
          </div>

          <div className="mt-12 p-8 rounded-2xl bg-gradient-card border border-primary/20">
            <p className="text-center text-base md:text-lg text-foreground/90">
              <span className="text-primary font-bold">{t('"一个人可以走得很快，', '"You can go fast alone,')}</span>
              <br className="hidden md:block" />
              <span className="text-accent font-bold">{t('一群人可以走得很远。"', 'but you can go far together."')}</span>
            </p>
            <p className="text-center text-sm text-muted-foreground mt-4">
              {t("在 AI 疯人院，你不是一个人在战斗", "At AI Madness Lab, you are not fighting alone")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityC;
