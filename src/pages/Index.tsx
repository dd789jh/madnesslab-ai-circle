import Navigation from "@/components/Navigation";
import AsylumHero from "@/components/asylum/AsylumHero";
import AboutAsylum from "@/components/asylum/AboutAsylum";
import Mission2049 from "@/components/asylum/Mission2049";
import MadnessLevels from "@/components/asylum/MadnessLevels";
import CrazyPrograms from "@/components/asylum/CrazyPrograms";
import WhoIsThisFor from "@/components/asylum/WhoIsThisFor";
import MemberBenefits from "@/components/asylum/MemberBenefits";
import CommunityCulture from "@/components/asylum/CommunityCulture";
import AsylumCTA from "@/components/asylum/AsylumCTA";
import { useSEO } from "@/hooks/useSEO";
import { StructuredData } from "@/components/StructuredData";
import { generateWebSiteStructuredData, generateOrganizationStructuredData, generateBreadcrumbStructuredData } from "@/utils/structuredData";
import { useLanguage } from "@/contexts/LanguageContext";

const Index = () => {
  const { language, t } = useLanguage();
  
  useSEO({
    title: {
      zh: "AI 疯人院 | AI Madness Lab - 面向未来的人类增强计划",
      en: "AI Madness Lab | 2049 Future Human Training Camp"
    },
    description: {
      zh: "AI 疯人院 - 一个面向未来的AI学习社群，培养能够驾驭AI的超级个体。加入我们，成为2049年的未来人类。",
      en: "AI Madness Lab - A future-oriented AI learning community that cultivates super individuals capable of mastering AI. Join us and become the future human of 2049."
    },
    keywords: {
      zh: "AI学习,人工智能培训,AI课程,未来技能,人类增强,AI社群,ChatGPT,Midjourney",
      en: "AI learning, artificial intelligence training, AI courses, future skills, human augmentation, AI community, ChatGPT, Midjourney"
    }
  });

  const websiteStructuredData = generateWebSiteStructuredData(language);
  const organizationStructuredData = generateOrganizationStructuredData(language);
  const breadcrumbStructuredData = generateBreadcrumbStructuredData(
    [
      { name: t('首页', 'Home'), url: 'https://ai-madness-lab.com/' }
    ],
    language
  );

  return (
    <div className="min-h-screen bg-background">
      <StructuredData data={websiteStructuredData} />
      <StructuredData data={organizationStructuredData} />
      <StructuredData data={breadcrumbStructuredData} />
      <Navigation />
      <div id="hero">
        <AsylumHero />
      </div>
      <div id="about">
        <AboutAsylum />
      </div>
      <div id="mission">
        <Mission2049 />
      </div>
      <div id="levels">
        <MadnessLevels />
      </div>
      <div id="programs">
        <CrazyPrograms />
      </div>
      <div id="who">
        <WhoIsThisFor />
      </div>
      <div id="benefits">
        <MemberBenefits />
      </div>
      <div id="culture">
        <CommunityCulture />
      </div>
      <div id="cta">
        <AsylumCTA />
      </div>
    </div>
  );
};

export default Index;
