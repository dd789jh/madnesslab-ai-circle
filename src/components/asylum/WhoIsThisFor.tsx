import { Check } from "lucide-react";

const targetAudience = [
  "想用 AI 提升收入的创业者和自由职业者",
  "想用 AI 做自动化、减少重复劳动的职场人",
  "想打造个人 IP / 自媒体的内容创作者",
  "对未来有点焦虑，但愿意主动改变的行动派",
  '身边的人觉得你对 AI 有点太上头的"疯子"'
];

const WhoIsThisFor = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-dark">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              谁适合加入 <span className="text-primary">AI 疯人院</span>？
            </h2>
            <p className="text-base md:text-lg text-muted-foreground">
              如果你符合以下任何一条，这里就是为你准备的
            </p>
          </div>

          <div className="space-y-4 mb-12">
            {targetAudience.map((item, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 p-6 rounded-xl bg-card/50 border border-border hover:border-primary/50 transition-all hover:shadow-cyber backdrop-blur-sm"
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-cyber flex items-center justify-center shadow-glow-blue">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <p className="text-base md:text-lg text-foreground flex-1">
                  {item}
                </p>
              </div>
            ))}
          </div>

          <div className="p-8 md:p-12 rounded-2xl bg-card border border-accent/30 text-center">
            <p className="text-xl md:text-2xl font-bold mb-4 text-accent">
              "如果你感觉自己和周围的世界格格不入..."
            </p>
            <p className="text-base md:text-lg text-muted-foreground mb-6">
              恭喜你，你可能已经是一个"未来人类"了。
            </p>
            <p className="text-foreground/90">
              AI 疯人院就是你的<span className="text-primary font-semibold">精神家园</span>，
              在这里，没有人会觉得你疯，因为大家都在用行动塑造未来。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoIsThisFor;
