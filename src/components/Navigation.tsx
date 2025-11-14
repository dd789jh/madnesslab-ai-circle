import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const navItems = {
  zh: [
    { label: "首页", href: "#hero", isExternal: false },
    { label: "关于我们", href: "#about", isExternal: false },
    { label: "2049 使命", href: "#mission", isExternal: false },
    { label: "疯度等级", href: "#levels", isExternal: false },
    { label: "疯学课程", href: "#programs", isExternal: false },
    { label: "课程时间", href: "/courses", isExternal: true },
    { label: "适合人群", href: "#who", isExternal: false },
    { label: "成员福利", href: "#benefits", isExternal: false },
    { label: "社群文化", href: "#culture", isExternal: false },
  ],
  en: [
    { label: "Home", href: "#hero", isExternal: false },
    { label: "About", href: "#about", isExternal: false },
    { label: "Mission 2049", href: "#mission", isExternal: false },
    { label: "Madness Levels", href: "#levels", isExternal: false },
    { label: "Programs", href: "#programs", isExternal: false },
    { label: "Schedule", href: "/courses", isExternal: true },
    { label: "Who's This For", href: "#who", isExternal: false },
    { label: "Benefits", href: "#benefits", isExternal: false },
    { label: "Community", href: "#culture", isExternal: false },
  ],
};

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const currentNavItems = navItems[language];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string, isExternal: boolean) => {
    if (isExternal) {
      window.location.href = href;
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        setIsMobileMenuOpen(false);
      }
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-medium border-b border-border/50"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => handleNavClick("#hero", false)}
              className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent hover:opacity-80 transition-opacity"
            >
              {t("AI 疯人院", "AI Madness Lab")}
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {currentNavItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href, item.isExternal)}
                  className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-lg transition-all"
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => setLanguage(language === "zh" ? "en" : "zh")}
                className="ml-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-lg transition-all flex items-center gap-2"
              >
                <Globe className="w-4 h-4" />
                <span className="uppercase">{language === "zh" ? "EN" : "中"}</span>
              </button>
              <Button
                size="sm"
                className="ml-4"
                onClick={() => handleNavClick("#cta", false)}
              >
                {t("加入疯人院", "Join the Lab")}
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 hover:bg-primary/10 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="absolute top-16 left-0 right-0 bg-background border-b border-border shadow-large animate-fade-in">
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col gap-2">
                {currentNavItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => handleNavClick(item.href, item.isExternal)}
                    className="px-4 py-3 text-left text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-lg transition-all"
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => setLanguage(language === "zh" ? "en" : "zh")}
                  className="px-4 py-3 text-left text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-lg transition-all flex items-center gap-2"
                >
                  <Globe className="w-4 h-4" />
                  {t("切换到英文", "Switch to Chinese")}
                </button>
                <Button
                  className="mt-4"
                  onClick={() => handleNavClick("#cta", false)}
                >
                  {t("加入疯人院", "Join the Lab")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
