import Layout from '@/components/layout/Layout';
import WhyUsHero from '@/components/sections/WhyUsHero';
import CompetitiveAdvantages from '@/components/sections/CompetitiveAdvantages';
import TechnologyEdge from '@/components/sections/TechnologyEdge';
import TeamSection from '@/components/sections/TeamSection';

export const metadata = {
  title: "Why Choose MessageYou - Competitive Advantages",
  description: "Discover what makes MessageYou the leading visual-first civic platform. Our unique advantages, cutting-edge technology, and vision for the future.",
};

export default function WhyUsPage() {
  return (
    <Layout>
      <WhyUsHero />
      <CompetitiveAdvantages />
      <TechnologyEdge />
      <TeamSection />
    </Layout>
  );
}
