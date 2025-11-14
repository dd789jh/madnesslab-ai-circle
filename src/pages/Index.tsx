import AsylumHero from "@/components/asylum/AsylumHero";
import AboutAsylum from "@/components/asylum/AboutAsylum";
import Mission2049 from "@/components/asylum/Mission2049";
import MadnessLevels from "@/components/asylum/MadnessLevels";
import CrazyPrograms from "@/components/asylum/CrazyPrograms";
import WhoIsThisFor from "@/components/asylum/WhoIsThisFor";
import MemberBenefits from "@/components/asylum/MemberBenefits";
import CommunityCulture from "@/components/asylum/CommunityCulture";
import AsylumCTA from "@/components/asylum/AsylumCTA";
import AsylumFooter from "@/components/asylum/AsylumFooter";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <AsylumHero />
      <AboutAsylum />
      <Mission2049 />
      <MadnessLevels />
      <CrazyPrograms />
      <WhoIsThisFor />
      <MemberBenefits />
      <CommunityCulture />
      <AsylumCTA />
      <AsylumFooter />
    </div>
  );
};

export default Index;
