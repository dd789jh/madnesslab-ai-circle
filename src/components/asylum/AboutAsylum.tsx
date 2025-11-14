import { Card, CardContent } from "@/components/ui/card";
import { Brain, Zap } from "lucide-react";

const AboutAsylum = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-dark">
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
              AI 疯人院是来自未来的训练机构，让你提前适应 2049
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="border-primary/30 bg-card/50 backdrop-blur-sm shadow-cyber">
            <CardContent className="p-8">
              <div className="w-14 h-14 rounded-lg bg-gradient-cyber flex items-center justify-center mb-6 shadow-glow-blue">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4">从 AI 课程到未来学院</h3>
              <p className="text-muted-foreground leading-relaxed">
                我们不再是传统的 AI 工具培训班。我们升级成为一个面向未来的人类增强计划，
                帮助每个成员建立起在 AI 时代的长期竞争力，成为真正的增强型人类。
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent/30 bg-card/50 backdrop-blur-sm shadow-glow-green">
            <CardContent className="p-8">
              <div className="w-14 h-14 rounded-lg bg-accent flex items-center justify-center mb-6 shadow-glow-green">
                <Zap className="w-7 h-7 text-accent-foreground" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4">不是学生，是院友</h3>
              <p className="text-muted-foreground leading-relaxed">
                在这里，没有老师和学生的等级关系。每个人都是"院友"，
                我们一起探索 AI 的边界，共同创造，互相成就。
                这是一个共同成长的未来人类部落。
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Brand Story */}
        <div className="mt-16 max-w-4xl mx-auto text-center">
          <div className="inline-block px-6 py-3 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Brand Story</span>
          </div>
          <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
            AI 疯人院诞生于 2024 年，由一群对未来"过度清醒"的 AI 实践者创立。
            我们意识到，真正的 AI 教育不应该只是教工具使用，
            而是要帮助人们建立<span className="text-primary font-semibold">面向 2049 的思维方式和生存能力</span>。
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutAsylum;
