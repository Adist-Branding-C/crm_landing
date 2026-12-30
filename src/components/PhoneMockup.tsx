import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface PhoneMockupProps {
  children: ReactNode;
  /** Icons of the app's bottom bar, in order. */
  tabs: LucideIcon[];
  activeTab: number;
  /** Screens with a brown app bar need light status bar text. */
  darkStatusBar?: boolean;
  className?: string;
}

/** Phone frame around a recreated Leadist app screen. All data shown is sample data. */
export function PhoneMockup({
  children,
  tabs,
  activeTab,
  darkStatusBar = false,
  className,
}: PhoneMockupProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-[38px] bg-[#120502] p-2 text-left shadow-[0_20px_44px_#210a0338] ring-1 ring-white/20",
        className
      )}
    >
      <div className="relative flex h-[508px] flex-col overflow-hidden rounded-[30px] bg-[#f8f6f4] font-heading text-[10px] leading-snug text-cocoa">
        <div
          className={cn(
            "flex shrink-0 items-center justify-between px-5 pt-2.5 pb-1.5 text-[11px] font-semibold",
            darkStatusBar && "bg-cocoa text-white"
          )}
        >
          <span>9:41</span>
          <span className="absolute left-1/2 h-[18px] w-[66px] -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-1 text-[9px]">
            5G
            <span className="rounded-[3px] bg-current px-1">
              <span className={darkStatusBar ? "text-cocoa" : "text-white"}>94</span>
            </span>
          </span>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
        <div className="absolute inset-x-2.5 bottom-2.5 flex justify-around rounded-[14px] bg-linear-to-r from-cocoa to-[#5a3222] px-1 py-1.5">
          {tabs.map((Icon, index) => (
            <span
              key={index}
              className={cn(
                "grid h-7 w-8 place-items-center rounded-lg text-white/75",
                index === activeTab && "bg-white/15 text-[#f3cf8e]"
              )}
            >
              <Icon className="h-[15px] w-[15px]" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
