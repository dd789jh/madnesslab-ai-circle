import { Card, CardContent } from "@/components/ui/card";
import { Users, Calendar, Lightbulb, Sparkles } from "lucide-react";

const CommunityC = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-hero">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="text-primary">AI 疯人院</span> 的社群文化
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            在 AI 疯人院，我们打破传统的师生关系，建立了一个平等、开放、充满创造力的社群文化
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          <Card className="border-primary/30 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-6 shadow-soft">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">互称"院友"</h3>
              <p className="text-sm text-muted-foreground">
                在 AI 疯人院，没有"老师"和"学生"之分，大家都是院友。我们一起探索、一起成长，平等交流。
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent/30 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-warm flex items-center justify-center mx-auto mb-6 shadow-soft">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">疯狂实验日</h3>
              <p className="text-sm text-muted-foreground">
                每月定期举办院友分享会，展示最新的 AI 实验成果和创意想法。在这里，没有"对错"，只有"敢不敢试"。
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/30 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-6 shadow-soft">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">共享共创</h3>
              <p className="text-sm text-muted-foreground">
                分享作品、策略、AI 工具配置，一起做项目、打造 IP
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="p-8 md:p-12 rounded-2xl bg-card border border-accent/20 text-center">
            <Sparkles className="w-12 h-12 text-accent mx-auto mb-6" />
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              社群平台
            </h3>
            <p className="text-base text-muted-foreground mb-8">
              我们在多个平台建立了活跃的院友社群，
              你可以选择最适合自己的方式参与：
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-6 py-3 rounded-full bg-primary/10 border border-primary/30">
                <span className="text-primary font-semibold">Discord 社群</span>
              </div>
              <div className="px-6 py-3 rounded-full bg-accent/10 border border-accent/30">
                <span className="text-accent font-semibold">Telegram 频道</span>
              </div>
              <div className="px-6 py-3 rounded-full bg-primary/10 border border-primary/30">
                <span className="text-primary font-semibold">微信社群</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-8">
              * 具体链接将在加入后提供
            </p>
          </div>

          <div className="mt-12 p-8 rounded-2xl bg-gradient-card border border-primary/20">
            <p className="text-center text-base md:text-lg text-foreground/90">
              <span className="text-primary font-bold">"一个人可以走得很快，</span>
              <br className="hidden md:block" />
              <span className="text-accent font-bold">一群人可以走得很远。"</span>
            </p>
            <p className="text-center text-sm text-muted-foreground mt-4">
              在 AI 疯人院，你不是一个人在战斗
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityC;
