import { Card, CardContent } from "@/components/ui/card";
import { Brain, Zap } from "lucide-react";

const AboutAsylum = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-hero">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            为什么叫 <span className="text-primary">"AI 疯人院"</span>？
          </h2>
          <div className="max-w-3xl mx-auto space-y-4 text-base md:text-lg text-muted-foreground">
            <p>
              外面的人觉得玩 AI 玩到疯，这里的人叫 <span className="text-accent font-semibold">"院友"</span>
            </p>
            <p>
              <span className="text-primary font-bold">AI 疯人院</span>
              不仅仅是一个 AI 课程，而是一个面向未来的"人类增强计划"。
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="border-primary/30 bg-card/50 backdrop-blur-sm shadow-medium">
            <CardContent className="p-8">
              <div className="w-14 h-14 rounded-lg bg-gradient-primary flex items-center justify-center mb-6 shadow-soft">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4">从 AI 课程到未来学院</h3>
              <p className="text-muted-foreground leading-relaxed">
                我们不再是传统的 AI 工具培训班。我们升级成为一个面向未来的人类增强计划，
                帮助每个成员建立起在 AI 时代的长期竞争力，成为真正的增强型人类。
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent/30 bg-card/50 backdrop-blur-sm shadow-medium">
            <CardContent className="p-8">
              <div className="w-14 h-14 rounded-lg bg-gradient-warm flex items-center justify-center mb-6 shadow-soft">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4">不是学生，是院友</h3>
              <p className="text-muted-foreground leading-relaxed">
                在这里，每个人不叫学员，叫<span className="text-primary font-semibold">院友</span>。
                因为我们相信，未来属于那些敢于探索、乐于分享、持续迭代的人。
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Brand Story */}
        <div className="mt-16 max-w-4xl mx-auto text-center">
          <div className="inline-block px-6 py-3 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Brand Story</span>
          </div>
          <div className="space-y-4 text-base md:text-lg text-foreground/90 leading-relaxed">
            <p>
              AI 疯人院诞生于 2025 年，创始人在探索 AI 的过程中发现：
              真正能驾驭 AI 的人，往往是那些"不正常"的人 —— 
              他们敢于打破常规，勇于尝试新事物，拥抱不确定性。
            </p>
            <p>
              于是，AI 疯人院应运而生。这里不是一个传统的培训机构，
              而是一个聚集了"疯子"们的精神家园，大家一起探索 AI 的边界，
              用疯狂的想法和行动，创造属于未来的可能性。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutAsylum;
