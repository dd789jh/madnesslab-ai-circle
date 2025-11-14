import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Thermometer } from "lucide-react";

const levels = [
  {
    level: "轻度疯",
    badge: "Level 1",
    color: "text-accent",
    description: "刚开始接触 AI，想系统入门",
    details: "你感受到了 AI 的强大，但还不知道如何系统化地应用。你需要的是一套完整的入门路径，帮你快速建立 AI 思维。"
  },
  {
    level: "中度疯",
    badge: "Level 2", 
    color: "text-primary",
    description: "已经用 AI 产出内容或赚钱，想放大效应",
    details: "你已经尝到了 AI 的甜头，做出了一些成果。但你知道这只是冰山一角，你想要把这种效应放大 10 倍、100 倍。"
  },
  {
    level: "重度疯",
    badge: "Level 3",
    color: "text-accent",
    description: "希望用 AI 重构人生与事业的人",
    details: "你不满足于小打小闹，你想要彻底用 AI 重构自己的事业模式、收入结构、甚至人生轨迹。你准备好全力以赴了。"
  }
];

const MadnessLevels = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-hero">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <Thermometer className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Madness Levels</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            疯度等级：从轻度到<span className="text-accent">重度疯</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            不同的疯度，对应不同的成长阶段。找到你的位置，开始你的进化之旅。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {levels.map((level, index) => (
            <Card 
              key={index}
              className="border-border bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all hover:shadow-medium hover:-translate-y-2"
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="border-primary/30 text-primary">
                    {level.badge}
                  </Badge>
                  <div className="flex gap-1">
                    {Array.from({ length: index + 1 }).map((_, i) => (
                      <div key={i} className={`w-2 h-8 rounded-full ${index === 0 ? 'bg-accent' : index === 1 ? 'bg-primary' : 'bg-accent'}`} />
                    ))}
                  </div>
                </div>
                <CardTitle className={`text-2xl ${level.color}`}>
                  {level.level}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="font-semibold text-foreground">
                  {level.description}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {level.details}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-lg text-muted-foreground">
            无论你在哪个阶段，AI 疯实验室都有<span className="text-primary font-semibold">适合你的训练计划</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default MadnessLevels;
