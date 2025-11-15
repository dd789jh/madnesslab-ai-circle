import { useNavigate, useLocation } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSEO } from "@/hooks/useSEO";
import { StructuredData } from "@/components/StructuredData";
import { generateOrderConfirmationStructuredData, generateBreadcrumbStructuredData } from "@/utils/structuredData";
import { Class, BookingFormData } from "@/types/booking";
import { format } from "date-fns";
import { CheckCircle, Calendar, Mail, MessageCircle, ArrowRight } from "lucide-react";

const BookingSuccess = () => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const { classData, bookingData, bookingId } = location.state as {
    classData: Class;
    bookingData: BookingFormData;
    bookingId: string;
  } || {};

  if (!classData || !bookingData) {
    navigate('/courses');
    return null;
  }

  useSEO({
    title: {
      zh: `预约成功 - ${classData.title} | AI Madness Lab`,
      en: `Booking Successful - ${classData.titleEn} | AI Madness Lab`
    },
    description: {
      zh: `您已成功预约 ${classData.title}。预约编号：${bookingId}`,
      en: `You have successfully booked ${classData.titleEn}. Booking ID: ${bookingId}`
    }
  });

  const orderConfirmationStructuredData = generateOrderConfirmationStructuredData(
    classData,
    bookingData,
    bookingId,
    language
  );
  const breadcrumbStructuredData = generateBreadcrumbStructuredData(
    [
      { name: t('首页', 'Home'), url: 'https://ai-madness-lab.com/' },
      { name: t('课程', 'Courses'), url: 'https://ai-madness-lab.com/courses' },
      { name: t('预约成功', 'Booking Success'), url: 'https://ai-madness-lab.com/booking-success' }
    ],
    language
  );

  const formatDate = (date: Date) => {
    return format(date, language === 'zh' ? 'yyyy年MM月dd日 HH:mm' : 'MMM dd, yyyy HH:mm');
  };

  return (
    <div className="min-h-screen bg-background">
      <StructuredData data={orderConfirmationStructuredData} />
      <StructuredData data={breadcrumbStructuredData} />
      <Navigation />
      
      <main className="container px-4 mx-auto py-12 md:py-20">
        <div className="max-w-2xl mx-auto">
          {/* Success Icon */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
              <CheckCircle className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {t('预约成功！', 'Booking Successful!')}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t('欢迎加入 AI 疯人院', 'Welcome to AI Madness Lab')}
            </p>
          </div>

          {/* Booking Details */}
          <Card className="p-6 md:p-8 mb-6">
            <div className="space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {t('预约编号', 'Booking ID')}
                </p>
                <p className="font-mono font-bold text-lg">{bookingId}</p>
              </div>

              <div className="p-4 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10">
                <h3 className="font-bold text-lg mb-3">
                  {language === 'zh' ? classData.title : classData.titleEn}
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span>{formatDate(classData.dateTime)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 text-muted-foreground">⏱️</span>
                    <span>{classData.duration} {t('分钟', 'minutes')}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-muted/50">
                <h4 className="font-semibold mb-3">{t('下一步', 'Next Steps')}</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>
                      {t(
                        '我们已发送确认邮件到',
                        'We have sent a confirmation email to'
                      )}{' '}
                      <span className="font-semibold">{bookingData.email}</span>
                    </span>
                  </li>
                  {classData.mode === 'online' && (
                    <li className="flex items-start gap-2">
                      <MessageCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>
                        {t(
                          '课程开始前 24 小时，我们会通过 WhatsApp 发送上课链接',
                          'We will send the class link via WhatsApp 24 hours before the class starts'
                        )}
                      </span>
                    </li>
                  )}
                  {classData.mode === 'offline' && (
                    <li className="flex items-start gap-2">
                      <MessageCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>
                        {t(
                          '我们会在课程前发送地址和入场指引',
                          'We will send you the venue address and entry instructions before the class'
                        )}
                      </span>
                    </li>
                  )}
                  <li className="flex items-start gap-2">
                    <Calendar className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>
                      {t(
                        '建议提前 10 分钟到达/登录',
                        'Please arrive/login 10 minutes before the class starts'
                      )}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              variant="outline"
              size="lg"
              className="flex-1"
              onClick={() => navigate('/courses')}
            >
              {t('查看更多课程', 'View More Courses')}
            </Button>
            <Button
              size="lg"
              className="flex-1 group"
              onClick={() => navigate('/')}
            >
              {t('返回首页', 'Back to Home')}
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Contact Info */}
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>
              {t('有任何问题？', 'Any questions?')}{' '}
              <a href="mailto:support@example.com" className="text-primary hover:underline">
                {t('联系我们', 'Contact us')}
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookingSuccess;
