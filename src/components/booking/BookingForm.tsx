import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Class, BookingFormData } from "@/types/booking";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { Calendar, Clock, MapPin, Video, Mail, Phone, User } from "lucide-react";
import { z } from "zod";

interface BookingFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  classData: Class | null;
}

const BookingForm = ({ open, onOpenChange, classData }: BookingFormProps) => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    email: '',
    phone: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<BookingFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation schema
  const bookingSchema = z.object({
    name: z.string()
      .trim()
      .min(2, t('姓名至少需要2个字符', 'Name must be at least 2 characters'))
      .max(50, t('姓名不能超过50个字符', 'Name must be less than 50 characters')),
    email: z.string()
      .trim()
      .email(t('请输入有效的邮箱地址', 'Please enter a valid email address'))
      .max(100, t('邮箱地址过长', 'Email address is too long')),
    phone: z.string()
      .trim()
      .min(8, t('请输入有效的电话号码', 'Please enter a valid phone number'))
      .max(20, t('电话号码过长', 'Phone number is too long'))
      .regex(/^[0-9+\-\s()]+$/, t('电话号码格式不正确', 'Invalid phone number format')),
    notes: z.string().max(500, t('备注不能超过500个字符', 'Notes must be less than 500 characters')).optional(),
  });

  const handleChange = (field: keyof BookingFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!classData) return;

    setIsSubmitting(true);
    setErrors({});

    try {
      // Validate form data
      const validatedData = bookingSchema.parse(formData);

      // Show success message
      toast({
        title: t('预约信息已确认', 'Booking Information Confirmed'),
        description: t('正在跳转到支付页面...', 'Redirecting to payment page...'),
      });

      // Navigate to checkout with booking data
      setTimeout(() => {
        navigate('/checkout', { 
          state: { 
            classData, 
            bookingData: validatedData 
          } 
        });
        onOpenChange(false);
        // Reset form
        setFormData({ name: '', email: '', phone: '', notes: '' });
      }, 500);

    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Partial<BookingFormData> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as keyof BookingFormData] = err.message;
          }
        });
        setErrors(fieldErrors);
        
        toast({
          title: t('表单验证失败', 'Form Validation Failed'),
          description: t('请检查并修正表单中的错误', 'Please check and correct the errors in the form'),
          variant: 'destructive',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (date: Date) => {
    return format(date, language === 'zh' ? 'yyyy年MM月dd日 HH:mm' : 'MMM dd, yyyy HH:mm');
  };

  if (!classData) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{t('预约课程', 'Book Class')}</DialogTitle>
          <DialogDescription>
            {t('请填写以下信息完成预约', 'Please fill in the following information to complete your booking')}
          </DialogDescription>
        </DialogHeader>

        <div className="my-4 p-4 rounded-lg bg-muted/50">
          <h4 className="font-semibold mb-2">
            {language === 'zh' ? classData.title : classData.titleEn}
          </h4>
          <div className="space-y-1 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              {classData.mode === 'online' ? <Video className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
              <span>{t(classData.mode === 'online' ? '线上课程' : '线下课程', classData.mode === 'online' ? 'Online Class' : 'Offline Class')}</span>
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
          <div className="mt-3 text-lg font-bold text-primary">
            RM {classData.price}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">{t('姓名', 'Name')} *</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder={t('请输入您的姓名', 'Enter your name')}
                className={`pl-10 ${errors.name ? 'border-destructive' : ''}`}
                disabled={isSubmitting}
              />
            </div>
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder={t('请输入您的邮箱', 'Enter your email')}
                className={`pl-10 ${errors.email ? 'border-destructive' : ''}`}
                disabled={isSubmitting}
              />
            </div>
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">{t('WhatsApp / 手机号码', 'WhatsApp / Phone')} *</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder={t('请输入您的联系号码', 'Enter your contact number')}
                className={`pl-10 ${errors.phone ? 'border-destructive' : ''}`}
                disabled={isSubmitting}
              />
            </div>
            {errors.phone && (
              <p className="text-sm text-destructive">{errors.phone}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">{t('备注', 'Notes')} ({t('选填', 'Optional')})</Label>
            <Textarea
              id="notes"
              value={formData.notes || ''}
              onChange={(e) => handleChange('notes', e.target.value)}
              placeholder={t('有什么想告诉我们的吗？', 'Any notes for us?')}
              rows={3}
              className={errors.notes ? 'border-destructive' : ''}
              disabled={isSubmitting}
            />
            {errors.notes && (
              <p className="text-sm text-destructive">{errors.notes}</p>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onOpenChange(false);
                setFormData({ name: '', email: '', phone: '', notes: '' });
                setErrors({});
              }}
              className="flex-1"
              disabled={isSubmitting}
            >
              {t('取消', 'Cancel')}
            </Button>
            <Button 
              type="submit" 
              className="flex-1"
              disabled={isSubmitting}
            >
              {isSubmitting ? t('处理中...', 'Processing...') : t('继续付款', 'Continue to Payment')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BookingForm;
