import { Mail, MessageSquare, Youtube, Twitter } from "lucide-react";

const AsylumFooter = () => {
  return (
    <footer className="py-16 bg-gradient-hero border-t border-border">
      <div className="container px-4 mx-auto">
        <div className="max-w-5xl mx-auto">
          {/* Main content */}
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                AI 疯实验室
              </span>
            </h3>
            <p className="text-sm md:text-base text-accent font-semibold mb-2">
              AI Madness Lab · 2049
            </p>
            <p className="text-base md:text-lg text-muted-foreground italic max-w-2xl mx-auto">
              "我们不是为了适应世界，而是为了升级世界。"
            </p>
          </div>

          {/* Links */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center md:text-left">
              <h4 className="font-semibold mb-4 text-primary">关于我们</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#about" className="hover:text-primary transition-colors">
                    品牌故事
                  </a>
                </li>
                <li>
                  <a href="#mission" className="hover:text-primary transition-colors">
                    使命愿景
                  </a>
                </li>
                <li>
                  <a href="#community" className="hover:text-primary transition-colors">
                    社群文化
                  </a>
                </li>
              </ul>
            </div>

            <div className="text-center md:text-left">
              <h4 className="font-semibold mb-4 text-accent">学习资源</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#programs" className="hover:text-accent transition-colors">
                    五大疯学
                  </a>
                </li>
                <li>
                  <a href="#levels" className="hover:text-accent transition-colors">
                    疯度等级
                  </a>
                </li>
                <li>
                  <a href="#benefits" className="hover:text-accent transition-colors">
                    会员福利
                  </a>
                </li>
              </ul>
            </div>

            <div className="text-center md:text-left">
              <h4 className="font-semibold mb-4 text-primary">联系方式</h4>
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
              href="#" 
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
              © 2024 AI 疯实验室 AI Madness Lab 2049. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground/70 mt-2">
              疯狂，是未来的资格。
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default AsylumFooter;
