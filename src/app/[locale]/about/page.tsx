import React from "react";
import { useTranslations } from "next-intl";
import SectionWrapper from "@/components/common/section-wrapper";

export default function AboutPage() {
  const translate = useTranslations("AboutPage");

  const values = [
    { title: translate("values.value1.title"), desc: translate("values.value1.desc") },
    { title: translate("values.value2.title"), desc: translate("values.value2.desc") },
    { title: translate("values.value3.title"), desc: translate("values.value3.desc") },
  ];

  return (
    <>
      <SectionWrapper>
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
          {translate("title")}
        </h1>
        <div className="mt-10 space-y-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">
          <p>{translate("p1")}</p>
          <p>{translate("p2")}</p>
          <p>{translate("p3")}</p>
        </div>
      </SectionWrapper>

      <SectionWrapper className="border-t">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
          {translate("values.title")}
        </h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-12">
          {values.map((v, i) => (
            <div key={i}>
              <h3 className="text-xl font-semibold" style={{ fontFamily: "var(--font-display)" }}>
                {v.title}
              </h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
