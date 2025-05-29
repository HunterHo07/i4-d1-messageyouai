import Layout from '@/components/layout/Layout';
import PitchHero from '@/components/sections/PitchHero';
import MarketOpportunity from '@/components/sections/MarketOpportunity';
import BusinessModel from '@/components/sections/BusinessModel';
import InvestmentAsk from '@/components/sections/InvestmentAsk';

export const metadata = {
  title: "Investor Pitch Deck - MessageYou",
  description: "MessageYou investor pitch deck. Visual-first civic platform transforming community engagement with $50B+ market opportunity.",
};

export default function PitchPage() {
  return (
    <Layout>
      <PitchHero />
      <MarketOpportunity />
      <BusinessModel />
      <InvestmentAsk />
    </Layout>
  );
}
