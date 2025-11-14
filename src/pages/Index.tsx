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
import AsylumFooter from "@/components/asylum/AsylumFooter";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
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
      <AsylumFooter />
    </div>
  );
};

export default Index;
