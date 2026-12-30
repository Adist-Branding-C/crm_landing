import { Check } from "lucide-react";
import { DashboardMockup } from "@/components/DashboardMockup";
import { DemoButton } from "@/components/DemoButton";
import { PhoneMockup, type PhoneRow } from "@/components/PhoneMockup";

const promises = ["7 days free trial", "Cancel anytime", "Android and iPhone apps"];
const included = ["Unlimited leads", "Follow-up reminders", "30+ ready-made reports", "Excel export"];

const followUps: PhoneRow[] = [
  { name: "Ravi Kumar", detail: "Site visit", meta: "Today, 3:00 pm" },
  { name: "Ananya Iyer", detail: "Pricing", meta: "Today, 4:30 pm" },
  { name: "Mohammed Faisal", detail: "Demo", meta: "Today, 5:00 pm" },
  { name: "Sneha Reddy", detail: "Documents", meta: "Today, 6:15 pm" },
];

export function HeroSection() {
  return (
    <>
      <section className="overflow-hidden bg-linear-to-b from-white to-[#f6f0ec] px-5 pt-10 md:pt-[72px]">
        <div className="mx-auto max-w-[760px] sm:text-center">
          <h1 className="font-heading text-[34px] leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-cocoa md:text-[54px]">
            Capture, follow up, and close every lead in one CRM
          </h1>
          <p className="mx-auto mt-5 mb-7 max-w-[56ch] text-[17px] leading-relaxed text-mocha md:text-[19px]">
            Leadist gives your sales team one place for leads, calls, follow-ups
            and deals, so nothing gets lost in spreadsheets or forgotten chats.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <DemoButton />
            <a
              href="#tour"
              className="inline-flex h-[50px] items-center justify-center rounded-lg border border-[#cbbdb5] px-6 font-heading font-semibold text-cocoa transition-colors hover:bg-sand"
            >
              See how it works
            </a>
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-mocha sm:justify-center">
            {promises.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-rust" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto mt-9 h-[330px] max-w-[1180px] sm:mt-12 sm:h-auto sm:pr-[60px] lg:pr-[130px]">
          <DashboardMockup />
          <PhoneMockup
            title="Follow-ups"
            subtitle="4 due today"
            rows={followUps}
            className="absolute bottom-[-90px] left-1/2 w-[256px] -translate-x-1/2 sm:right-0 sm:bottom-[-50px] sm:left-auto sm:w-[236px] sm:translate-x-0"
          />
        </div>
      </section>
      <section className="relative border-y border-latte bg-white px-5 py-[26px]">
        <ul className="mx-auto grid max-w-[1180px] grid-cols-2 gap-x-7 gap-y-3.5 text-[15px] font-medium text-cocoa md:grid-cols-4 md:text-[17px]">
          {included.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check className="mt-1 h-4 w-4 shrink-0 text-rust" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
