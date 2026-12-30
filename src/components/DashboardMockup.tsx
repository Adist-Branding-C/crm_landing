import Image from "next/image";
import { cn } from "@/lib/utils";

const nav = ["Dashboard", "Leads", "Deals", "Tasks", "Campaigns", "Pipeline", "Reports", "Staff", "Settings"];

const stats = [
  { label: "New today", value: "24" },
  { label: "Follow-ups due", value: "19" },
  { label: "Calls today", value: "45" },
  { label: "Won deals", value: "9" },
];

const statuses = [
  { label: "New", value: "38%", bar: "w-[38%] bg-cocoa" },
  { label: "Follow up", value: "27%", bar: "w-[27%] bg-rust" },
  { label: "Qualified", value: "21%", bar: "w-[21%] bg-amber-brand" },
  { label: "Won", value: "14%", bar: "w-[14%] bg-[#a88c7e]" },
];

const followUps = [
  ["Ravi Kumar", "Site visit", "Today, 3:00 pm"],
  ["Ananya Iyer", "Pricing", "Today, 4:30 pm"],
  ["Mohammed Faisal", "Demo", "Today, 5:00 pm"],
];

const box = "rounded-[10px] border border-latte bg-white px-[15px] py-[13px] text-mocha";

/** Illustrated dashboard with sample data. Swap for a real CRM screenshot. */
export function DashboardMockup() {
  return (
    <div
      role="img"
      aria-label="Leadist dashboard with leads this month, lead status and today's follow-ups"
      className="hidden h-[440px] overflow-hidden rounded-t-[14px] border border-b-0 border-latte bg-white text-left text-sm shadow-[0_-2px_60px_#210a031f] sm:grid lg:h-[540px] lg:grid-cols-[190px_minmax(0,1fr)]"
    >
      <div className="hidden bg-cocoa px-3 py-5 text-[#e6d3c8] lg:block">
        <div className="flex items-center gap-2 px-2.5 pb-4 text-[17px] font-semibold text-white">
          <Image src="/images/leadistcrm/logo.png" alt="" width={28} height={28} className="rounded-md" />
          Leadist
        </div>
        {nav.map((item, index) => (
          <div key={item} className={cn("rounded-md px-3 py-[9px]", index === 0 && "bg-white/10 text-white")}>
            {item}
          </div>
        ))}
      </div>
      <div className="min-w-0 bg-[#fbf9f8] px-6 py-[22px]">
        <div className="text-[19px] font-semibold text-cocoa">Dashboard</div>
        <div className="mt-4 mb-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className={box}>
              {stat.label}
              <div className="text-[22px] font-semibold text-cocoa">{stat.value}</div>
            </div>
          ))}
        </div>
        <div className="mb-3 grid grid-cols-[3fr_2fr] gap-3">
          <div className={box}>
            Leads this month
            <div className="text-[22px] font-semibold text-cocoa">342</div>
            <svg viewBox="0 0 400 112" preserveAspectRatio="none" className="mt-2 block h-28 w-full">
              <path d="M0 92L50 78 100 82 150 58 200 50 250 38 300 43 350 20 400 14V112H0z" className="fill-blush" />
              <path
                d="M0 92L50 78 100 82 150 58 200 50 250 38 300 43 350 20 400 14"
                className="fill-none stroke-rust stroke-[2.5]"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
          <div className={box}>
            Lead status
            {statuses.map((status) => (
              <div key={status.label} className="mt-2.5 grid grid-cols-[70px_minmax(0,1fr)_34px] items-center gap-2">
                {status.label}
                <div className="h-2 overflow-hidden rounded bg-[#f0e8e3]">
                  <div className={cn("h-full", status.bar)} />
                </div>
                {status.value}
              </div>
            ))}
          </div>
        </div>
        <div className={box}>
          <div className="pb-2">Today&apos;s follow-ups</div>
          {followUps.map(([name, purpose, time]) => (
            <div key={name} className="grid grid-cols-3 gap-2 border-t border-latte py-[9px]">
              <span className="font-medium text-cocoa">{name}</span>
              <span>{purpose}</span>
              <span>{time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
