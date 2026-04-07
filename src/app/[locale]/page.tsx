import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";

type Props = {
  params: Promise<{ locale: string }>;
};

export default function HomePage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations();

  return (
    <main>
      <h1 className="font-heading text-h1 font-bold text-opdark-navy">
        {t("common.siteName")}
      </h1>
      <p className="text-body text-warm-grey">{t("pages.home")}</p>
    </main>
  );
}
