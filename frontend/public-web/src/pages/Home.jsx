import HeroSection from "../components/home/HeroSection";
import AboutSection from "../components/home/AboutSection";
import FirmStatisticsSection from "../components/home/FirmStatisticsSection";
import PracticeAreasSection from "../components/home/PracticeAreasSection";
import WhyChooseUsSection from "../components/home/WhyChooseUsSection";
import AchievementsSection from "../components/home/AchievementsSection";
import TeamSection from "../components/home/TeamSection";
import PanelAdvocatesSection from "../components/home/PanelAdvocatesSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import OfficeSection from "../components/home/OfficeSection";
import InsightsSection from "../components/home/InsightsSection";
import ContactSection from "../components/home/ContactSection";
import CaseStatsSection from "../components/home/CaseStatsSection";
import WhatsAppButton from "../components/common/WhatsAppButton";

export default function Home() {
  return (
    <>
    <main>
      <HeroSection />
      <AboutSection />
      <FirmStatisticsSection/>
      <PracticeAreasSection />
      <WhyChooseUsSection />
      <CaseStatsSection/>
      <AchievementsSection/>
      <TeamSection />
      <PanelAdvocatesSection/>
      <TestimonialsSection/>
      <OfficeSection/>
      <InsightsSection />
      <ContactSection />
    </main>
    <WhatsAppButton/>
      </>
  );
}