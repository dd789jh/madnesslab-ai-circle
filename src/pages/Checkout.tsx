import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSEO } from "@/hooks/useSEO";
import { StructuredData } from "@/components/StructuredData";
import { generateCheckoutStructuredData, generateBreadcrumbStructuredData } from "@/utils/structuredData";
import { Class, BookingFormData } from "@/types/booking";
import { format } from "date-fns";
import { Calendar, Clock, CreditCard, Mail, MapPin, Phone, User, Video, Wallet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Checkout = () => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [paymentMethod, setPaymentMethod] = useState<string>('fpx');
  const [isProcessing, setIsProcessing] = useState(false);

  const { classData, bookingData } = location.state as {
    classData: Class;
    bookingData: BookingFormData;
  } || {};

  if (!classData || !bookingData) {
    navigate('/courses');
    return null;
  }

  useSEO({
    title: {
      zh: `确认订单 - ${classData.title} | AI Madness Lab`,
      en: `Confirm Order - ${classData.titleEn} | AI Madness Lab`
    },
    description: {
      zh: `确认您的课程预约信息并完成付款。课程：${classData.title}，价格：¥${classData.price}`,
      en: `Confirm your course booking and complete payment. Course: ${classData.titleEn}, Price: ¥${classData.price}`
    }
  });

  const checkoutStructuredData = generateCheckoutStructuredData(classData, bookingData, language);
  const breadcrumbStructuredData = generateBreadcrumbStructuredData(
    [
      { name: t('首页', 'Home'), url: 'https://ai-madness-lab.com/' },
      { name: t('课程', 'Courses'), url: 'https://ai-madness-lab.com/courses' },
      { name: t('确认订单', 'Checkout'), url: 'https://ai-madness-lab.com/checkout' }
    ],
    language
  );

  const formatDate = (date: Date) => {
    return format(date, language === 'zh' ? 'yyyy年MM月dd日 HH:mm' : 'MMM dd, yyyy HH:mm');
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // TODO: integrate real payment gateway (FPX, PayPal, Stripe, etc.)
    // This is a mock payment process
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    toast({
      title: t('付款成功！', 'Payment Successful!'),
      description: t('您的预约已确认', 'Your booking has been confirmed'),
    });
    
    setIsProcessing(false);
    navigate('/booking-success', {
      state: {
        classData,
        bookingData,
        bookingId: `BK${Date.now()}`,
      },
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <StructuredData data={checkoutStructuredData} />
      <StructuredData data={breadcrumbStructuredData} />
      <Navigation />
      
      <main className="container px-4 mx-auto py-12 md:py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-8">
            {t('确认订单', 'Confirm Order')}
          </h1>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Booking Details */}
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-4">{t('预约信息', 'Booking Details')}</h2>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">{t('姓名', 'Name')}</p>
                      <p className="font-medium">{bookingData.name}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">{bookingData.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">{t('联系电话', 'Phone')}</p>
                      <p className="font-medium">{bookingData.phone}</p>
                    </div>
                  </div>
                  {bookingData.notes && (
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5" />
                      <div>
                        <p className="text-sm text-muted-foreground">{t('备注', 'Notes')}</p>
                        <p className="font-medium">{bookingData.notes}</p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              {/* Payment Method */}
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-4">{t('支付方式', 'Payment Method')}</h2>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-accent cursor-pointer">
                      <RadioGroupItem value="fpx" id="fpx" />
                      <Label htmlFor="fpx" className="flex items-center gap-2 cursor-pointer flex-1">
                        <Wallet className="w-5 h-5" />
                        <span>FPX (Malaysia)</span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-accent cursor-pointer">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                        <CreditCard className="w-5 h-5" />
                        <span>{t('信用卡 / 借记卡', 'Credit / Debit Card')}</span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-accent cursor-pointer">
                      <RadioGroupItem value="tng" id="tng" />
                      <Label htmlFor="tng" className="flex items-center gap-2 cursor-pointer flex-1">
                        <Wallet className="w-5 h-5" />
                        <span>Touch 'n Go eWallet</span>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
                <p className="text-xs text-muted-foreground mt-4 p-3 bg-muted/50 rounded">
                  {t(
                    '💡 提示：这是演示版本，实际付款接口将在正式上线时启用',
                    '💡 Note: This is a demo version. Actual payment integration will be enabled in production'
                  )}
                </p>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-24">
                <h2 className="text-xl font-bold mb-4">{t('订单摘要', 'Order Summary')}</h2>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">
                      {language === 'zh' ? classData.title : classData.titleEn}
                    </h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        {classData.mode === 'online' ? <Video className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
                        <span>{t(classData.mode === 'online' ? '线上课程' : '线下课程', classData.mode === 'online' ? 'Online' : 'Offline')}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(classData.dateTime)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{classData.duration} {t('分钟', 'minutes')}</span>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{t('课程费用', 'Course Fee')}</span>
                      <span>RM {classData.price}</span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{t('手续费', 'Processing Fee')}</span>
                      <span>RM 0</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between font-bold text-lg">
                    <span>{t('总计', 'Total')}</span>
                    <span className="text-primary">RM {classData.price}</span>
                  </div>

                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={handlePayment}
                    disabled={isProcessing}
                  >
                    {isProcessing 
                      ? t('处理中...', 'Processing...') 
                      : t('确认付款', 'Confirm Payment')}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    {t(
                      '点击"确认付款"即表示您同意我们的服务条款',
                      'By clicking "Confirm Payment" you agree to our terms of service'
                    )}
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;
