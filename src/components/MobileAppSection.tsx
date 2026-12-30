import { Check } from "lucide-react";
import { AdminDashboardScreen, LeadsScreen } from "@/components/AppScreens";
import { SectionHeading } from "@/components/SectionHeading";

const points = [
  "Call a lead and record the outcome straight after",
  "See today's follow-ups and which ones are overdue",
  "Lead score and lead age on every card",
  "Admin view of each staff member's activity",
];

export function MobileAppSection() {
  return (
    <section id="app" className="scroll-mt-[77px] overflow-hidden bg-cocoa px-5 pt-14 text-white md:pt-[100px]">
      <div className="mx-auto grid max-w-[1180px] items-center md:grid-cols-[minmax(0,1fr)_auto] md:gap-14">
        <div>
          <SectionHeading
            inverted
            title="Your sales team works from the phone. So does Leadist."
            description="Staff call, update and follow up from the app while you see the activity as it happens."
          />
          <ul className="mt-6 mb-9 grid gap-3 text-[17px] md:mb-[100px]">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <Check className="mt-1 h-[18px] w-[18px] shrink-0 text-amber-brand" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="-mx-5 flex items-start snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-14 md:mx-0 md:gap-5 md:overflow-visible md:px-0 md:pb-[100px]">
          <LeadsScreen className="w-[270px] shrink-0 snap-center" />
          <AdminDashboardScreen className="w-[270px] shrink-0 snap-center md:hidden lg:mt-10 lg:block" />
        </div>
      </div>
    </section>
  );
}
