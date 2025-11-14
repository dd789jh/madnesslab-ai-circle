import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Class, BookingFormData } from "@/types/booking";
import { useLanguage } from "@/contexts/LanguageContext";
import { format } from "date-fns";
import { Calendar, Clock, MapPin, Video } from "lucide-react";

interface BookingFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  classData: Class | null;
}

const BookingForm = ({ open, onOpenChange, classData }: BookingFormProps) => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    email: '',
    phone: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!classData) return;

    // Navigate to checkout with booking data
    navigate('/checkout', { 
      state: { 
        classData, 
        bookingData: formData 
      } 
    });
    onOpenChange(false);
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
            <Input
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder={t('请输入您的姓名', 'Enter your name')}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder={t('请输入您的邮箱', 'Enter your email')}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">{t('WhatsApp / 手机号码', 'WhatsApp / Phone')} *</Label>
            <Input
              id="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder={t('请输入您的联系号码', 'Enter your contact number')}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">{t('备注', 'Notes')} ({t('选填', 'Optional')})</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder={t('有什么想告诉我们的吗？', 'Any notes for us?')}
              rows={3}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              {t('取消', 'Cancel')}
            </Button>
            <Button type="submit" className="flex-1">
              {t('继续付款', 'Continue to Payment')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BookingForm;
