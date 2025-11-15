import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ScheduleList from "@/components/booking/ScheduleList";
import CalendarView from "@/components/booking/CalendarView";
import ReviewsSection from "@/components/booking/ReviewsSection";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSEO } from "@/hooks/useSEO";
import { StructuredData } from "@/components/StructuredData";
import { generateCourseStructuredData, generateOrganizationStructuredData } from "@/utils/structuredData";
import { mockClasses } from "@/data/mockClasses";
import { mockReviews } from "@/data/mockReviews";
import { Calendar, List } from "lucide-react";

const Courses = () => {
  const { t, language } = useLanguage();
  
  useSEO({
    title: {
      zh: "AI课程时间表 | AI Madness Lab - 预约专业AI培训课程",
      en: "AI Course Schedule | AI Madness Lab - Book Professional AI Training"
    },
    description: {
      zh: "查看AI疯人院完整课程时间表，涵盖ChatGPT、Midjourney、AI自动化等热门课程。支持在线预约，专业导师指导，助您快速掌握AI技能。",
      en: "View the complete AI Madness Lab course schedule, featuring ChatGPT, Midjourney, AI automation, and more. Book online with professional instructors to master AI skills quickly."
    },
    keywords: {
      zh: "AI课程,课程预约,AI培训时间表,ChatGPT课程,Midjourney课程,人工智能培训,在线AI学习,AI技能培训",
      en: "AI courses, course booking, AI training schedule, ChatGPT courses, Midjourney courses, artificial intelligence training, online AI learning, AI skills training"
    }
  });

  const courseStructuredData = generateCourseStructuredData(mockClasses, mockReviews, language);
  const organizationStructuredData = generateOrganizationStructuredData(language);

  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');

  return (
    <div className="min-h-screen bg-background">
      <StructuredData data={courseStructuredData} />
      <StructuredData data={organizationStructuredData} />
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
