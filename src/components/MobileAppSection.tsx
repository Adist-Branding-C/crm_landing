import { Check } from "lucide-react";
import { PhoneMockup, type PhoneRow } from "@/components/PhoneMockup";
import { SectionHeading } from "@/components/SectionHeading";

const points = [
  "Call a lead and record the outcome straight after",
  "See today's follow-ups and which ones are overdue",
  "Lead score and lead age on every card",
  "Admin view of each staff member's activity",
];

const leads: PhoneRow[] = [
  { name: "Ravi Kumar", detail: "Interested", meta: "Score 82, 2 days old" },
  { name: "Ananya Iyer", detail: "New", meta: "Score 64, 3 days old" },
  { name: "Mohammed Faisal", detail: "Follow up", meta: "Score 58, 6 days old" },
  { name: "Sneha Reddy", detail: "Qualified", meta: "Score 77, 8 days old" },
  { name: "Arun Das", detail: "New", meta: "Score 41, today" },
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
        <PhoneMockup
          title="Leads"
          subtitle="Sorted by last activity"
          rows={leads}
          className="-mb-[60px] w-[290px] self-end justify-self-center"
        />
      </div>
    </section>
  );
}
