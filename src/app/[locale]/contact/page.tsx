"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import SectionWrapper from "@/components/common/section-wrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const translate = useTranslations("ContactPage");

  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Message sent! We'll get back to you soon.");
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <SectionWrapper>
      <h1 className="text-4xl md:text-6xl font-semibold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
        {translate("title")}
      </h1>
      <p className="mt-6 text-lg text-muted-foreground max-w-xl">{translate("subtitle")}</p>

      <form onSubmit={handleSubmit} className="mt-12 max-w-lg space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-medium">
            {translate("name")}
          </Label>
          <Input id="name" name="name" required placeholder={translate("placeholders.name")} className="bg-card" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium">
            {translate("email")}
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder={translate("placeholders.email")}
            className="bg-card"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="message" className="text-sm font-medium">
            {translate("message")}
          </Label>
          <Textarea
            id="message"
            name="message"
            required
            rows={6}
            placeholder={translate("placeholders.message")}
            className="bg-card resize-none"
          />
        </div>
        <Button type="submit" disabled={loading} className="tracking-wide">
          {loading ? "..." : translate("send")}
        </Button>
      </form>
    </SectionWrapper>
  );
}
