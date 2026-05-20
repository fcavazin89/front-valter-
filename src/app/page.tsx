import { Hero } from "@/components/home/Hero";
import { MetricsDashboard } from "@/components/home/MetricsDashboard";
import { FeaturedCampaigns } from "@/components/home/FeaturedCampaigns";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MetricsDashboard />
      <FeaturedCampaigns />
    </>
  );
}
