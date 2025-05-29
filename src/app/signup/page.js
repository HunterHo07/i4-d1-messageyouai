import Layout from '@/components/layout/Layout';
import SignupHero from '@/components/sections/SignupHero';
import SignupForm from '@/components/sections/SignupForm';
import EarlyAdopterBenefits from '@/components/sections/EarlyAdopterBenefits';

export const metadata = {
  title: "Join MessageYou - Early Access Signup",
  description: "Get early access to MessageYou, the visual-first civic platform. Join thousands building the future of community engagement.",
};

export default function SignupPage() {
  return (
    <Layout>
      <SignupHero />
      <SignupForm />
      <EarlyAdopterBenefits />
    </Layout>
  );
}
