import Layout from '@/components/layout/Layout';
import RoadmapHero from '@/components/sections/RoadmapHero';
import DevelopmentPhases from '@/components/sections/DevelopmentPhases';
import TechnicalMilestones from '@/components/sections/TechnicalMilestones';
import FutureVision from '@/components/sections/FutureVision';

export const metadata = {
  title: "Development Roadmap - MessageYou",
  description: "Explore MessageYou's development roadmap, technical milestones, and future vision for the visual-first civic platform.",
};

export default function RoadmapPage() {
  return (
    <Layout>
      <RoadmapHero />
      <DevelopmentPhases />
      <TechnicalMilestones />
      <FutureVision />
    </Layout>
  );
}
