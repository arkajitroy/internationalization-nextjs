import { HTMLAttributes, PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends PropsWithChildren {
  id?: string;
  className?: HTMLAttributes<HTMLDivElement>["className"];
}

export default function SectionWrapper({ id, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("py-20 md:py-28 px-6", className)}>
      <div className="container mx-auto max-w-4xl">{children}</div>
    </section>
  );
}
