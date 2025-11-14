import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ReviewCard from "./ReviewCard";
import { mockReviews } from "@/data/mockReviews";
import { useLanguage } from "@/contexts/LanguageContext";
import { Star, TrendingUp, Users } from "lucide-react";

const ReviewsSection = () => {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);

  const featuredReviews = mockReviews.filter((r) => r.featured);
  const allReviews = mockReviews;
  const displayedReviews = showAll ? allReviews : featuredReviews;

  // Calculate stats
  const averageRating = (
    allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
  ).toFixed(1);
  const totalReviews = allReviews.length;

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('学员评价与成功案例', 'Student Reviews & Success Stories')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t(
                '看看其他院友如何通过我们的课程实现突破和成长',
                'See how other members achieved breakthroughs and growth through our courses'
              )}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-6 mb-12 max-w-3xl mx-auto">
            <div className="text-center p-4 md:p-6 rounded-xl bg-card border border-border">
              <div className="flex items-center justify-center gap-1 mb-2">
                <Star className="w-5 h-5 fill-primary text-primary" />
                <span className="text-2xl md:text-3xl font-bold text-primary">
                  {averageRating}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {t('平均评分', 'Average Rating')}
              </p>
            </div>

            <div className="text-center p-4 md:p-6 rounded-xl bg-card border border-border">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Users className="w-5 h-5 text-accent" />
                <span className="text-2xl md:text-3xl font-bold text-accent">
                  {totalReviews}+
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {t('学员评价', 'Reviews')}
              </p>
            </div>

            <div className="text-center p-4 md:p-6 rounded-xl bg-card border border-border">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-secondary" />
                <span className="text-2xl md:text-3xl font-bold text-secondary">
                  98%
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {t('推荐率', 'Recommend')}
              </p>
            </div>
          </div>

          {/* Filter Tabs */}
          <Tabs defaultValue="featured" className="mb-8">
            <div className="flex justify-center mb-8">
              <TabsList>
                <TabsTrigger value="featured">
                  {t('精选评价', 'Featured')}
                </TabsTrigger>
                <TabsTrigger value="all">
                  {t('全部评价', 'All Reviews')}
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="featured" className="mt-0">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredReviews.map((review) => (
                  <ReviewCard key={review.id} review={review} featured />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="all" className="mt-0">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {displayedReviews.map((review) => (
                  <ReviewCard
                    key={review.id}
                    review={review}
                    featured={review.featured}
                  />
                ))}
              </div>

              {!showAll && allReviews.length > featuredReviews.length && (
                <div className="text-center mt-8">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setShowAll(true)}
                  >
                    {t('查看更多评价', 'View More Reviews')} ({allReviews.length - featuredReviews.length})
                  </Button>
                </div>
              )}
            </TabsContent>
          </Tabs>

          {/* CTA */}
          <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border border-primary/20 text-center">
            <h3 className="text-xl md:text-2xl font-bold mb-4">
              {t('准备开始你的 AI 学习之旅？', 'Ready to Start Your AI Learning Journey?')}
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              {t(
                '加入我们，像他们一样实现突破和成长',
                'Join us and achieve breakthroughs and growth like they did'
              )}
            </p>
            <Button size="lg" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              {t('查看课程时间表', 'View Course Schedule')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
