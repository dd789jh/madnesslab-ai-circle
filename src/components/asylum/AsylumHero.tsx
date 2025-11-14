import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import asylumHero from "@/assets/asylum-hero.jpg";

const AsylumHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${asylumHero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/85 to-background" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-20 mx-auto text-center">
        <div className="mb-6">
          <span className="inline-block px-4 py-2 text-sm font-bold tracking-wider uppercase rounded-full bg-primary/10 text-primary border border-primary/30 shadow-glow-blue animate-pulse">
            Welcome to 2049
          </span>
        </div>
        
        <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
          <span className="block text-foreground">AI 疯人院</span>
          <span className="block mt-2 text-2xl md:text-4xl lg:text-5xl bg-gradient-cyber bg-clip-text text-transparent">
            AI Asylum
          </span>
        </h1>

        <p className="mb-2 text-xl md:text-3xl font-bold text-primary">
          2049 未来人类训练营
        </p>
        
        <p className="max-w-3xl mx-auto mb-10 text-base md:text-lg text-muted-foreground leading-relaxed">
          我们不是教你 AI 工具，我们训练你成为 2049 年仍然有优势的增强型人类。
        </p>
        
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row mb-16">
          <Button size="lg" className="group shadow-glow-blue text-base font-semibold">
            申请入院 / Join the Asylum
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
            <Download className="w-4 h-4 mr-2" />
            下载白皮书
          </Button>
        </div>

        {/* Slogan */}
        <div className="max-w-2xl mx-auto mb-16">
          <p className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            疯狂，是未来的资格。
          </p>
          <div className="space-y-2 text-sm md:text-base text-muted-foreground">
            <p>欢迎来到 2049 的发射台</p>
            <p>你不是疯，你只是比世界早五年</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="p-4 rounded-lg bg-card/50 border border-primary/20 backdrop-blur-sm">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">1000+</div>
            <div className="text-xs md:text-sm text-muted-foreground">院友成员</div>
          </div>
          <div className="p-4 rounded-lg bg-card/50 border border-accent/20 backdrop-blur-sm">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">2049</div>
            <div className="text-xs md:text-sm text-muted-foreground">目标年份</div>
          </div>
          <div className="p-4 rounded-lg bg-card/50 border border-primary/20 backdrop-blur-sm">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">5大</div>
            <div className="text-xs md:text-sm text-muted-foreground">疯学课程</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AsylumHero;
