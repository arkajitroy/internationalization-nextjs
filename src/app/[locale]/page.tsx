import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import SectionWrapper from "@/components/common/section-wrapper";
import { FeaturedCarousel } from "@/components/home/featured-carousel";

export default function Home() {
  const translate = useTranslations("HomePage");

  const stats = [
    { num: translate("stat1.number"), label: translate("stat1.label") },
    { num: translate("stat2.number"), label: translate("stat2.label") },
    { num: translate("stat3.number"), label: translate("stat3.label") },
  ];

  console.log("debug-translate-const");

  return (
    <>
      <SectionWrapper className="py-28 md:py-40">
        <div className="max-w-3xl">
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] tracking-tight text-balance"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {translate("headline")}
            <br />
            <span className="text-primary">{translate("subheadline")}</span>
          </h1>
          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">{translate("intro")}</p>
          <Link href={"/campaign"}>
            <Button variant="default" className="mt-10 gap-2 text-sm tracking-wide p-4">
              {translate("cta")}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </SectionWrapper>

      <SectionWrapper className="border-t border-b bg-card">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <p className="text-5xl md:text-6xl font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>
                {stat.num}
              </p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{stat.label}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16 md:py-24 bg-muted/30">
        <FeaturedCarousel />
      </SectionWrapper>

      <SectionWrapper>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
          {translate("manifesto.title")}
        </h2>
        <div className="mt-8 space-y-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">
          <p>{translate("manifesto.p1")}</p>
          <p>{translate("manifesto.p2")}</p>
        </div>
      </SectionWrapper>
    </>
  );
}
