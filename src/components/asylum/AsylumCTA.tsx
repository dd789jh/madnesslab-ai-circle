import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Calendar, Mail, User } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import whatsappLogo from "@/assets/logos/whatsapp-logo.png";
import telegramLogo from "@/assets/logos/telegram-logo.png";

const applicationSchema = z.object({
  name: z.string().trim().min(1, { message: "Name is required" }).max(100),
  email: z.string().trim().email({ message: "Invalid email address" }).max(255),
  whatsapp: z.string().trim().min(1, { message: "WhatsApp is required" }).max(50),
  telegram: z.string().trim().max(50).optional(),
});

type ApplicationForm = z.infer<typeof applicationSchema>;

const AsylumCTA = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState<ApplicationForm>({
    name: "",
    email: "",
    whatsapp: "",
    telegram: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      applicationSchema.parse(formData);
      
      // TODO: Integrate with backend API
      toast({
        title: t("申请已提交", "Application Submitted"),
        description: t("我们会尽快与您联系", "We will contact you soon"),
      });
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        whatsapp: "",
        telegram: "",
      });
      setErrors({});
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(newErrors);
      }
    }
  };

  const handleChange = (field: keyof ApplicationForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user types
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            {t("准备好加入", "Ready to Join")} <span className="text-primary">{t("AI 疯人院", "AI Madness Lab")}</span> {t("了吗？", "?")}
          </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              {t(
                "不要等到 2049 才开始行动，现在就加入我们，提前建立未来优势",
                "Don't wait until 2049 to take action — join us today and establish your competitive edge for the future"
              )}
            </p>
          </div>

          <div className="p-6 md:p-10 rounded-2xl bg-gradient-card border border-primary/20 shadow-medium mb-10">
            <div className="max-w-xl mx-auto">
              <h3 className="text-xl md:text-2xl font-bold text-center mb-8">
                <span className="text-primary">{t("立即申请", "Apply Now")}</span> {t("加入 AI 疯人院", "to Join AI Madness Lab")}
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4 mb-8">
                <div>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input 
                      type="text" 
                      placeholder={t("你的名字", "Your Name")}
                      className="h-12 text-base pl-11"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      aria-invalid={!!errors.name}
                    />
                  </div>
                  {errors.name && (
                    <p className="text-sm text-destructive mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input 
                      type="email" 
                      placeholder={t("你的邮箱", "Your Email")}
                      className="h-12 text-base pl-11"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      aria-invalid={!!errors.email}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-sm text-destructive mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <div className="relative">
                    <img 
                      src={whatsappLogo} 
                      alt="WhatsApp" 
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5"
                    />
                    <Input 
                      type="tel" 
                      placeholder={t("你的 WhatsApp", "Your WhatsApp")}
                      className="h-12 text-base pl-11"
                      value={formData.whatsapp}
                      onChange={(e) => handleChange("whatsapp", e.target.value)}
                      aria-invalid={!!errors.whatsapp}
                    />
                  </div>
                  {errors.whatsapp && (
                    <p className="text-sm text-destructive mt-1">{errors.whatsapp}</p>
                  )}
                </div>

                <div>
                  <div className="relative">
                    <img 
                      src={telegramLogo} 
                      alt="Telegram" 
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5"
                    />
                    <Input 
                      type="text" 
                      placeholder={t("你的 Telegram（可选）", "Your Telegram (Optional)")}
                      className="h-12 text-base pl-11"
                      value={formData.telegram}
                      onChange={(e) => handleChange("telegram", e.target.value)}
                    />
                  </div>
                </div>

                <Button 
                  type="submit"
                  size="lg" 
                  className="w-full group shadow-medium text-base font-semibold h-12"
                >
                  {t("申请入院", "Apply to Join")}
                  <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>

              <div className="text-center">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  {t("预约免费说明会", "Schedule Free Info Session")}
                </Button>
              </div>
            </div>
          </div>

          {/* Process explanation */}
          <div className="grid md:grid-cols-3 gap-4 md:gap-6 mb-10">
            <div className="text-center p-6 rounded-xl bg-card border border-border">
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4 text-white font-bold">
                1
              </div>
              <h4 className="font-semibold mb-2">{t("提交申请", "Submit Application")}</h4>
              <p className="text-sm text-muted-foreground">
                {t("填写基本信息，告诉我们你的需求", "Fill in basic information and tell us your needs")}
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card border border-border">
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4 text-white font-bold">
                2
              </div>
              <h4 className="font-semibold mb-2">{t("初步沟通", "Initial Communication")}</h4>
              <p className="text-sm text-muted-foreground">
                {t("我们会通过 WhatsApp/Telegram 与你联系，了解你的目标", "We will contact you via WhatsApp/Telegram to understand your goals")}
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card border border-border">
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4 text-white font-bold">
                3
              </div>
              <h4 className="font-semibold mb-2">{t("正式入院", "Formal Admission")}</h4>
              <p className="text-sm text-muted-foreground">
                {t("成为院友，开启你的 AI 增强之旅", "Become a fellow member and start your AI-enhanced journey")}
              </p>
            </div>
          </div>

          {/* Reassurance */}
          <div className="p-8 rounded-2xl bg-card/50 border border-accent/20 text-center backdrop-blur-sm">
            <p className="text-base md:text-lg text-foreground mb-4">
              <span className="text-accent font-bold">{t("这是一个成长型社群，不是收割型课程", "This is a growth-oriented community, not an exploitative course")}</span>
            </p>
            <p className="text-sm text-muted-foreground">
              {t(
                "我们相信长期主义，致力于帮助每个院友建立持续进化的能力。",
                "We believe in long-termism and are committed to helping every member build the ability to continuously evolve."
              )}
              <br className="hidden md:block" />
              {t(
                "在这里，你不只是消费者，更是共创者和受益者。",
                "Here, you are not just a consumer, but also a co-creator and beneficiary."
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AsylumCTA;
