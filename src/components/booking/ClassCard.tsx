import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Users, Video } from "lucide-react";
import { Class } from "@/types/booking";
import { useLanguage } from "@/contexts/LanguageContext";
import { format } from "date-fns";

interface ClassCardProps {
  classData: Class;
  onBook: (classData: Class) => void;
}

const ClassCard = ({ classData, onBook }: ClassCardProps) => {
  const { language, t } = useLanguage();
  
  const formatDate = (date: Date) => {
    return format(date, language === 'zh' ? 'yyyy年MM月dd日' : 'MMM dd, yyyy');
  };
  
  const formatTime = (date: Date) => {
    return format(date, 'HH:mm');
  };
  
  const isAlmostFull = classData.remainingSlots <= 5;
  
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      {classData.image && (
        <div className="aspect-video w-full overflow-hidden relative">
          <img 
            src={classData.image} 
            alt={language === 'zh' ? classData.title : classData.titleEn}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
          {classData.tags && classData.tags.length > 0 && (
            <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
              {classData.tags.map((tag, index) => (
                <Badge key={index} variant={tag.variant || 'default'} className="shadow-md">
                  {language === 'zh' ? tag.label : tag.labelEn}
                </Badge>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <h3 className="text-xl font-bold">
                {language === 'zh' ? classData.title : classData.titleEn}
              </h3>
              {classData.logos && classData.logos.length > 0 && (
                <div className="flex items-center gap-2.5 px-3 py-1.5 bg-background/50 rounded-md border">
                  {classData.logos.map((logo, index) => (
                    <img 
                      key={index}
                      src={logo} 
                      alt="Tool logo" 
                      className="h-10 w-auto object-contain" 
                    />
                  ))}
                </div>
              )}
            </div>
            <p className="text-muted-foreground text-sm">
              {language === 'zh' ? classData.description : classData.descriptionEn}
            </p>
          </div>
          <Badge variant={classData.mode === 'online' ? 'secondary' : 'default'}>
            {classData.mode === 'online' ? (
              <><Video className="w-3 h-3 mr-1" />{t('线上', 'Online')}</>
            ) : (
              <><MapPin className="w-3 h-3 mr-1" />{t('线下', 'Offline')}</>
            )}
          </Badge>
        </div>
        
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(classData.dateTime)}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{formatTime(classData.dateTime)} ({classData.duration}{t('分钟', 'min')})</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-bold text-primary">
              RM {classData.price}
            </div>
            <div className="flex items-center gap-1 text-sm">
              <Users className="w-4 h-4" />
              <span className={isAlmostFull ? 'text-destructive font-semibold' : 'text-muted-foreground'}>
                {t('剩', 'Only')} {classData.remainingSlots} {t('个名额', 'slots left')}
              </span>
            </div>
          </div>
          
          <Button 
            onClick={() => onBook(classData)}
            disabled={classData.remainingSlots === 0}
            size="lg"
          >
            {classData.remainingSlots === 0 
              ? t('已满额', 'Full') 
              : t('立即预约', 'Book Now')}
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ClassCard;
