import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import asylumHero from "@/assets/asylum-hero.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const AsylumHero = () => {
  const { t } = useLanguage();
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
          <span className="inline-block px-4 py-2 text-sm font-bold tracking-wider uppercase rounded-full bg-primary/10 text-primary border border-primary/30 shadow-soft animate-pulse">
            {t("Welcome to 2049", "Welcome to 2049")}
          </span>
        </div>
        
        <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
          <span className="block text-foreground">{t("AI 疯人院", "AI Madness Lab")}</span>
          <span className="block mt-2 text-2xl md:text-4xl lg:text-5xl bg-gradient-primary bg-clip-text text-transparent">
            AI Madness Lab
          </span>
        </h1>

        <p className="mb-2 text-xl md:text-3xl font-bold text-primary">
          {t("2049 未来人类训练营", "2049 Future Human Training Camp")}
        </p>
        
        <p className="max-w-3xl mx-auto mb-10 text-base md:text-lg text-muted-foreground leading-relaxed">
          {t(
            "我们不是教你 AI 工具，我们训练你成为 2049 年仍然有优势的增强型人类。",
            "We don't teach you AI tools, we train you to become enhanced humans who thrive in 2049."
          )}
        </p>
        
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row mb-16">
          <Button size="lg" className="group shadow-medium text-base font-semibold">
            {t("申请入院", "Apply Now")}
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
            <Download className="w-4 h-4 mr-2" />
            {t("下载白皮书", "Download Whitepaper")}
          </Button>
        </div>

        {/* Slogan */}
        <div className="max-w-2xl mx-auto mb-16">
          <p className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            {t("疯狂，是未来的资格。", "Madness is the qualification for the future.")}
          </p>
          <div className="space-y-2 text-sm md:text-base text-muted-foreground">
            <p>{t("欢迎来到 2049 的发射台", "Welcome to the 2049 Launchpad")}</p>
            <p>{t("你不是疯，你只是比世界早五年", "You're not crazy, you're just 5 years ahead")}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="p-4 rounded-lg bg-card/50 border border-primary/20 backdrop-blur-sm">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">1000+</div>
            <div className="text-xs md:text-sm text-muted-foreground">{t("院友成员", "Members")}</div>
          </div>
          <div className="p-4 rounded-lg bg-card/50 border border-accent/20 backdrop-blur-sm">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">2049</div>
            <div className="text-xs md:text-sm text-muted-foreground">{t("目标年份", "Target Year")}</div>
          </div>
          <div className="p-4 rounded-lg bg-card/50 border border-primary/20 backdrop-blur-sm">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">5{t("大", "")}</div>
            <div className="text-xs md:text-sm text-muted-foreground">{t("疯学课程", "Programs")}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AsylumHero;
