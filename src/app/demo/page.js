import Layout from '@/components/layout/Layout';
import DemoHero from '@/components/demo/DemoHero';
import PhotoUploadDemo from '@/components/demo/PhotoUploadDemo';
import AIProcessingDemo from '@/components/demo/AIProcessingDemo';
import DiscussionDemo from '@/components/demo/DiscussionDemo';
import SearchDemo from '@/components/demo/SearchDemo';

export const metadata = {
  title: "Live Demo - MessageYou",
  description: "Experience the MessageYou platform with our interactive demo. Upload photos, see AI entity mapping, and explore community discussions.",
};

export default function DemoPage() {
  return (
    <Layout>
      <DemoHero />
      <PhotoUploadDemo />
      <AIProcessingDemo />
      <DiscussionDemo />
      <SearchDemo />
    </Layout>
  );
}
