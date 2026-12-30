import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  description?: string;
  inverted?: boolean;
}

export function SectionHeading({ title, description, inverted }: SectionHeadingProps) {
  return (
    <div>
      <h2
        className={cn(
          "font-heading text-[28px] leading-[1.1] font-semibold tracking-[-0.03em] text-balance md:text-[38px]",
          inverted ? "text-white" : "text-cocoa"
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-3.5 max-w-[60ch] text-[17px] leading-relaxed", inverted ? "text-[#ecd8cc]" : "text-mocha")}>
          {description}
        </p>
      )}
    </div>
  );
}
