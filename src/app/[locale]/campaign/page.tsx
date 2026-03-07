import SectionWrapper from "@/components/common/section-wrapper";
import { useTranslations } from "next-intl";

export default function CampaignPage() {
  const translate = useTranslations("CampaignPage");

  const pillars = [
    { num: "01", title: translate("pillar1.title"), desc: translate("pillar1.desc") },
    { num: "02", title: translate("pillar2.title"), desc: translate("pillar2.desc") },
    { num: "03", title: translate("pillar3.title"), desc: translate("pillar3.desc") },
  ];
  return (
    <>
      <SectionWrapper>
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
          {translate("title")}
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-xl">{translate("subtitle")}</p>
      </SectionWrapper>

      <SectionWrapper className="border-t">
        <div className="space-y-16">
          {pillars.map((p) => (
            <div key={p.num} className="flex gap-6 md:gap-10">
              <span
                className="text-5xl md:text-6xl font-bold text-primary/20"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {p.num}
              </span>
              <div>
                <h2
                  className="text-2xl md:text-3xl font-semibold tracking-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {p.title}
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed max-w-lg">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Quote */}
      <SectionWrapper className="border-t bg-card">
        <blockquote className="text-center">
          <p
            className="text-2xl md:text-3xl italic leading-relaxed text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {translate("quote.text")}
          </p>
          <cite className="mt-4 block text-sm text-muted-foreground not-italic">{translate("quote.author")}</cite>
        </blockquote>
      </SectionWrapper>

      {/* Action */}
      <SectionWrapper>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
          {translate("action.title")}
        </h2>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">{translate("action.desc")}</p>
      </SectionWrapper>
    </>
  );
}
