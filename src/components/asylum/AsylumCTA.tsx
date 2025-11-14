import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Calendar } from "lucide-react";

const AsylumCTA = () => {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              如果你已经<span className="text-accent">轻度发病</span>，
              <br />
              这里就是为你准备的地方。
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              不要等到 2049 才开始行动，现在就加入我们，提前建立未来优势
            </p>
          </div>

          <div className="p-8 md:p-12 rounded-2xl bg-gradient-card border border-primary/20 shadow-medium mb-12">
            <div className="max-w-xl mx-auto">
              <h3 className="text-xl md:text-2xl font-bold text-center mb-8">
                <span className="text-primary">立即申请</span> 加入 AI 疯实验室
              </h3>
              
              <div className="space-y-4 mb-8">
                <Input 
                  type="text" 
                  placeholder="你的名字"
                  className="h-12 text-base"
                />
                <Input 
                  type="email" 
                  placeholder="你的邮箱"
                  className="h-12 text-base"
                />
                <Input 
                  type="tel" 
                  placeholder="你的微信号（可选）"
                  className="h-12 text-base"
                />
              </div>

              <Button 
                size="lg" 
                className="w-full group shadow-medium text-base font-semibold h-12"
              >
                申请加入 AI 疯实验室
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>

              <div className="mt-6 text-center">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  预约免费说明会
                </Button>
              </div>
            </div>
          </div>

          {/* Process explanation */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="text-center p-6 rounded-xl bg-card border border-border">
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4 text-white font-bold">
                1
              </div>
              <h4 className="font-semibold mb-2">提交申请</h4>
              <p className="text-sm text-muted-foreground">
                填写基本信息，告诉我们你的需求
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card border border-border">
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4 text-white font-bold">
                2
              </div>
              <h4 className="font-semibold mb-2">初步沟通</h4>
              <p className="text-sm text-muted-foreground">
                我们会联系你，了解你的目标和期待
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card border border-border">
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4 text-white font-bold">
                3
              </div>
              <h4 className="font-semibold mb-2">正式加入</h4>
              <p className="text-sm text-muted-foreground">
                加入社群，开始你的 2049 进化之旅
              </p>
            </div>
          </div>

          {/* Reassurance */}
          <div className="p-8 rounded-2xl bg-card/50 border border-accent/20 text-center backdrop-blur-sm">
            <p className="text-base md:text-lg text-foreground mb-4">
              <span className="text-accent font-bold">这是一个成长型社群，不是收割型课程</span>
            </p>
            <p className="text-sm text-muted-foreground">
              我们相信长期主义，致力于帮助每个研究员建立持续进化的能力。
              <br className="hidden md:block" />
              在这里，你不只是消费者，更是共创者和受益者。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AsylumCTA;
