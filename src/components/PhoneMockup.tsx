import { cn } from "@/lib/utils";

export interface PhoneRow {
  name: string;
  detail: string;
  meta: string;
}

interface PhoneMockupProps {
  title: string;
  subtitle: string;
  rows: PhoneRow[];
  className?: string;
}

/** Illustrated app screen with sample data. Swap for a real app screenshot. */
export function PhoneMockup({ title, subtitle, rows, className }: PhoneMockupProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-[34px] bg-[#120502] p-[9px] text-left shadow-[0_20px_44px_#210a0338] ring-1 ring-white/20",
        className
      )}
    >
      <div className="overflow-hidden rounded-[26px] bg-white text-[13px] leading-snug">
        <div className="bg-cocoa px-3.5 pt-4 pb-3 text-[15px] font-semibold text-white">
          {title}
          <span className="block text-[13px] font-normal text-[#ecd8cc]">{subtitle}</span>
        </div>
        {rows.map((row) => (
          <div key={row.name} className="border-b border-latte px-3.5 py-[11px]">
            <span className="block text-sm font-semibold text-cocoa">{row.name}</span>
            <span className="text-mocha">{row.detail}</span>
            <span className="block font-semibold text-rust">{row.meta}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
