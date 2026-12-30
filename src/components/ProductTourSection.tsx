"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

interface TourTab {
  label: string;
  description: string;
  heading: string;
  rows: { title: string; detail: string; tag: string; urgent?: boolean }[];
}

// Sample data for the product illustrations.
const tabs: TourTab[] = [
  {
    label: "Leads about to go cold",
    description: "Leads with no follow-up, or a missed one, come to the top.",
    heading: "Needs attention",
    rows: [
      { title: "Mohammed Faisal", detail: "Was due yesterday", tag: "Overdue", urgent: true },
      { title: "Ananya Iyer", detail: "Added 3 days ago", tag: "No follow-up", urgent: true },
      { title: "Ravi Kumar", detail: "Last contacted 2 days ago", tag: "Due today" },
      { title: "Sneha Reddy", detail: "Last contacted today", tag: "Follow-up set" },
    ],
  },
  {
    label: "Live team activity",
    description: "Calls, remarks and status changes appear in one feed.",
    heading: "Activity today",
    rows: [
      { title: "Priya Sharma", detail: "Called Ravi Kumar", tag: "Interested" },
      { title: "Karthik Rao", detail: "Changed status of Ananya Iyer", tag: "Qualified" },
      { title: "Arjun Nair", detail: "Completed a site visit task", tag: "Done" },
      { title: "Priya Sharma", detail: "Added a remark on Sneha Reddy", tag: "Note" },
    ],
  },
  {
    label: "Staff performance",
    description: "Compare conversion, deals and revenue side by side.",
    heading: "Conversion by staff",
    rows: [
      { title: "Priya Sharma", detail: "14 deals won", tag: "31%" },
      { title: "Karthik Rao", detail: "11 deals won", tag: "26%" },
      { title: "Arjun Nair", detail: "8 deals won", tag: "19%" },
      { title: "Neha Menon", detail: "6 deals won", tag: "15%" },
    ],
  },
  {
    label: "Sources that convert",
    description: "See which channel brings won deals, not just enquiries.",
    heading: "Conversion by source",
    rows: [
      { title: "Referral", detail: "48 leads", tag: "52%" },
      { title: "Facebook", detail: "160 leads", tag: "34%" },
      { title: "Walk in", detail: "62 leads", tag: "28%" },
      { title: "Website", detail: "72 leads", tag: "21%" },
    ],
  },
  {
    label: "Full lead history",
    description: "Every note stays on the lead, with who added it and when.",
    heading: "Ravi Kumar",
    rows: [
      { title: "Site visit booked", detail: "Priya Sharma, today 11:20 am", tag: "Task" },
      { title: "Wants a visit next week", detail: "Priya Sharma, yesterday 4:05 pm", tag: "Remark" },
      { title: "Call, 4 min 12 sec", detail: "Priya Sharma, yesterday 4:00 pm", tag: "Interested" },
      { title: "Lead created", detail: "Facebook, 2 days ago", tag: "New" },
    ],
  },
  {
    label: "Leads and field staff by location",
    description: "See where leads are and where your team checked in.",
    heading: "Today by location",
    rows: [
      { title: "Kochi", detail: "42 leads", tag: "3 staff checked in" },
      { title: "Kozhikode", detail: "31 leads", tag: "2 staff checked in" },
      { title: "Thrissur", detail: "18 leads", tag: "1 staff checked in" },
      { title: "Bengaluru", detail: "12 leads", tag: "No check-in" },
    ],
  },
];

const STEP: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

function initials(text: string) {
  return text.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase();
}

export function ProductTourSection() {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const current = tabs[active];

  const handleKeyDown = (event: KeyboardEvent) => {
    const step = STEP[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    buttons.current[next]?.focus();
  };

  return (
    <section id="tour" className="scroll-mt-[77px] bg-sand px-5 py-14 md:py-[100px]">
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading title="Know what is happening with every lead" />
        <div className="mt-10 grid items-center gap-7 lg:grid-cols-[5fr_7fr] lg:gap-11">
          <div role="tablist" aria-label="Product tour" aria-orientation="vertical" className="grid gap-1">
            {tabs.map((tab, index) => {
              const selected = index === active;
              return (
                <button
                  key={tab.label}
                  ref={(element) => {
                    buttons.current[index] = element;
                  }}
                  type="button"
                  role="tab"
                  id={`tour-tab-${index}`}
                  aria-controls="tour-panel"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={handleKeyDown}
                  className={cn(
                    "min-h-[52px] rounded-lg px-[18px] py-3.5 text-left font-heading text-[17px] font-semibold transition-colors",
                    selected ? "bg-cocoa text-white" : "text-cocoa hover:bg-[#f0e8e3]"
                  )}
                >
                  {tab.label}
                  {selected && (
                    <span className="mt-1 block text-[15px] leading-normal font-normal text-[#ecd8cc]">
                      {tab.description}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div
            role="tabpanel"
            id="tour-panel"
            aria-labelledby={`tour-tab-${active}`}
            className="min-h-[400px] min-w-0 rounded-xl border border-latte bg-white p-4 md:min-h-[430px] md:p-9"
          >
            <h3 className="mb-4 font-heading text-[17px] font-semibold text-cocoa">{current.heading}</h3>
            <div className="grid gap-2.5">
              {current.rows.map((row) => (
                <div key={row.title + row.detail} className="flex items-center gap-3 rounded-[10px] border border-latte px-3.5 py-3 text-[15px]">
                  <span className="hidden h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-blush text-sm font-semibold text-rust sm:flex">
                    {initials(row.title)}
                  </span>
                  <span className="min-w-0 flex-1 text-mocha">
                    <span className="block font-semibold text-cocoa">{row.title}</span>
                    {row.detail}
                  </span>
                  <span
                    className={cn(
                      "shrink-0 rounded-md px-2.5 py-1 text-[13px] font-semibold",
                      row.urgent ? "bg-rust text-white" : "bg-[#f3eeeb] text-mocha"
                    )}
                  >
                    {row.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-5 text-sm text-mocha">Names and figures in the product pictures are samples.</p>
      </div>
    </section>
  );
}
