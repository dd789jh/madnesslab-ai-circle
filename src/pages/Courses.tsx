import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ScheduleList from "@/components/booking/ScheduleList";
import CalendarView from "@/components/booking/CalendarView";
import ReviewsSection from "@/components/booking/ReviewsSection";
import { useLanguage } from "@/contexts/LanguageContext";
import { Calendar, List } from "lucide-react";

const Courses = () => {
  const { t } = useLanguage();
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container px-4 mx-auto py-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t('课程时间表', 'Course Schedule')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t(
                '选择您感兴趣的课程时段，立即预约开启您的 AI 学习之旅',
                'Choose your preferred time slot and start your AI learning journey'
              )}
            </p>
          </div>

          {/* View Toggle */}
          <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as 'list' | 'calendar')} className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-[280px] grid-cols-2">
                <TabsTrigger value="list" className="flex items-center gap-2">
                  <List className="w-4 h-4" />
                  {t('列表视图', 'List View')}
                </TabsTrigger>
                <TabsTrigger value="calendar" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {t('日历视图', 'Calendar View')}
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="list">
              <ScheduleList />
            </TabsContent>

            <TabsContent value="calendar">
              <CalendarView />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Reviews Section */}
      <ReviewsSection />
    </div>
  );
};

export default Courses;
