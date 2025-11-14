import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Review } from "@/types/review";
import { useLanguage } from "@/contexts/LanguageContext";
import { Star, Award } from "lucide-react";
import { format } from "date-fns";

interface ReviewCardProps {
  review: Review;
  featured?: boolean;
}

const ReviewCard = ({ review, featured = false }: ReviewCardProps) => {
  const { language } = useLanguage();

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Card className={`p-6 hover:shadow-lg transition-all ${featured ? 'border-primary/50' : ''}`}>
      {featured && (
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-4 h-4 text-primary" />
          <Badge variant="default" className="text-xs">
            {language === 'zh' ? '精选评价' : 'Featured Review'}
          </Badge>
        </div>
      )}

      <div className="flex items-start gap-4 mb-4">
        <Avatar className="w-12 h-12">
          <AvatarFallback className="bg-gradient-primary text-white">
            {getInitials(language === 'zh' ? review.studentName : review.studentNameEn)}
          </AvatarFallback>
        </Avatar>
        
        <div className="flex-1">
          <h4 className="font-semibold">
            {language === 'zh' ? review.studentName : review.studentNameEn}
          </h4>
          <p className="text-sm text-muted-foreground">
            {language === 'zh' ? review.role : review.roleEn}
          </p>
        </div>

        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < review.rating
                  ? 'fill-primary text-primary'
                  : 'fill-muted text-muted'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm text-muted-foreground mb-2">
          {language === 'zh' ? review.className : review.classNameEn}
        </p>
        <p className="text-foreground leading-relaxed">
          "{language === 'zh' ? review.content : review.contentEn}"
        </p>
      </div>

      {review.achievement && (
        <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
          <div className="flex items-start gap-2">
            <Award className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
            <p className="text-sm font-semibold text-primary">
              {language === 'zh' ? review.achievement : review.achievementEn}
            </p>
          </div>
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground">
          {format(review.date, language === 'zh' ? 'yyyy年MM月' : 'MMM yyyy')}
        </p>
      </div>
    </Card>
  );
};

export default ReviewCard;
