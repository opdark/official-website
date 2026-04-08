import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { HeroSection } from "@/components/home/hero-section";

type Props = {
  params: Promise<{ locale: string }>;
};

export default function HomePage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return <HeroSection />;
}
