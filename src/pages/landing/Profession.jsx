import ProfessionGrid from "../../components/ProfessionGrid";
import ParadigmSection from "../../components/ParadigmSection";
import TimelineSection from "../../components/TimelineSection";
import BenefitsSection from "../../components/BenefitsSection";

const Profession = () => (
  <main className="min-h-screen bg-background">
    <ProfessionGrid />
    <BenefitsSection />
    <ParadigmSection />
    <TimelineSection />
  </main>
);

export default Profession;
