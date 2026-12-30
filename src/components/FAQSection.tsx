import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import type { FaqItem } from "@/types/content";

const faqs: FaqItem[] = [
  {
    question: "Where can leads come from?",
    answer:
      "Manual entry, bulk import or API. Sources such as Facebook, referral or walk-in can be changed in settings.",
  },
  {
    question: "Is there a mobile app?",
    answer: "Yes. Leadist is available for Android and iPhone.",
  },
  {
    question: "Can I change the pipeline stages?",
    answer: "Yes. Add, reorder and colour-code stages to match how your team sells.",
  },
  {
    question: "Does it support several staff and branches?",
    answer: "Yes. Staff, roles and permissions, departments and branches are built in.",
  },
  {
    question: "Can I send WhatsApp messages and emails?",
    answer: "Yes, using WhatsApp templates, saved email templates and your own mail settings.",
  },
  {
    question: "Who can see my data?",
    answer:
      "Role-based permissions control who sees what, and deleted leads and deals can be recovered from the audit trail.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="scroll-mt-[77px] bg-sand px-5 py-14 md:py-[100px]">
      <div className="mx-auto grid max-w-[1180px] gap-7 lg:grid-cols-[4fr_8fr] lg:gap-11">
        <SectionHeading title="Questions before you start" />
        <div>
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0} className="group border-b border-latte">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[18px] font-heading text-lg font-semibold text-cocoa [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus className="h-5 w-5 shrink-0 text-rust transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="pr-10 pb-5 text-[17px] leading-relaxed text-mocha">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
