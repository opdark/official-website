import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { HeroSection } from "@/components/home/hero-section";
import { ServiceCards } from "@/components/home/service-cards";
import { ProofPoints } from "@/components/home/proof-points";
import { BuildLogs } from "@/components/home/build-logs";
import { TalentFlywheel } from "@/components/home/talent-flywheel";
import { CultureSnapshot } from "@/components/home/culture-snapshot";
import { TeamPreview } from "@/components/home/team-preview";
import { CtaBanner } from "@/components/home/cta-banner";

type Props = {
  params: Promise<{ locale: string }>;
};

export default function HomePage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <ServiceCards />
      <ProofPoints />
      <BuildLogs />
      <TalentFlywheel />
      <CultureSnapshot />
      <TeamPreview />
      <CtaBanner />
    </>
  );
}
