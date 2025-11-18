import { Mail, MessageSquare, Youtube, Twitter } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const AsylumFooter = () => {
  const { t } = useLanguage();
  return (
    <footer className="py-16 bg-gradient-hero border-t border-border">
      <div className="container px-4 mx-auto">
        <div className="max-w-5xl mx-auto">
          {/* Main content */}
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                AI 疯人院
              </span>
            </h3>
            <p className="text-sm md:text-base text-accent font-semibold mb-2">
              AI Madness Lab · 2049
            </p>
            <p className="text-base md:text-lg text-muted-foreground italic max-w-2xl mx-auto">
              {t('"我们不是为了适应世界，而是为了升级世界。"', '"We are not here to adapt to the world, but to upgrade the world."')}
            </p>
          </div>

          {/* Links */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center md:text-left">
              <h4 className="font-semibold mb-4 text-primary">{t("关于我们", "About Us")}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#about" className="hover:text-primary transition-colors">
                    {t("品牌故事", "Brand Story")}
                  </a>
                </li>
                <li>
                  <a href="#mission" className="hover:text-primary transition-colors">
                    {t("使命愿景", "Mission & Vision")}
                  </a>
                </li>
                <li>
                  <a href="#community" className="hover:text-primary transition-colors">
                    {t("社群文化", "Community Culture")}
                  </a>
                </li>
              </ul>
            </div>

            <div className="text-center md:text-left">
              <h4 className="font-semibold mb-4 text-accent">{t("学习资源", "Learning Resources")}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#programs" className="hover:text-accent transition-colors">
                    {t("五大疯学", "Five Madness Programs")}
                  </a>
                </li>
                <li>
                  <a href="#levels" className="hover:text-accent transition-colors">
                    {t("疯度等级", "Madness Levels")}
                  </a>
                </li>
                <li>
                  <a href="#benefits" className="hover:text-accent transition-colors">
                    {t("会员福利", "Member Benefits")}
                  </a>
                </li>
              </ul>
            </div>

            <div className="text-center md:text-left">
              <h4 className="font-semibold mb-4 text-primary">{t("联系方式", "Contact")}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center justify-center md:justify-start gap-2">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:hello@aimadnesslab.com" className="hover:text-primary transition-colors">
                    hello@aimadnesslab.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Social media */}
          <div className="flex justify-center gap-6 mb-12">
            <a 
              href="#" 
              className="w-10 h-10 rounded-full bg-card border border-primary/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-all hover:shadow-soft"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a 
              href="https://www.youtube.com/@derrickd4169" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-card border border-accent/30 flex items-center justify-center hover:bg-accent hover:border-accent transition-all hover:shadow-soft"
              aria-label="YouTube"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              className="w-10 h-10 rounded-full bg-card border border-primary/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-all hover:shadow-soft"
              aria-label="WeChat"
            >
              <MessageSquare className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-border/50 text-center">
            <p className="text-sm text-muted-foreground">
              © 2025 AI 疯人院 AI Madness Lab 2049. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground/70 mt-2">
              {t("疯狂，是未来的资格。", "Madness is the qualification for the future.")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default AsylumFooter;
