import { BarChart3, Clock, Filter, Kanban, MessageCircle, Users, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const features: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Filter,
    title: "Capture leads from every source",
    description:
      "Add leads by hand, import them in bulk or send them in by API, with the source saved on each one.",
  },
  {
    icon: Clock,
    title: "Never miss a follow-up",
    description: "Set the next date on every lead and see which ones are due, overdue or have none.",
  },
  {
    icon: Kanban,
    title: "Run your own pipeline",
    description: "Add, reorder and colour-code stages to match how your team actually sells.",
  },
  {
    icon: MessageCircle,
    title: "Reach leads on WhatsApp and email",
    description: "Pick any group of leads and send a campaign from your saved templates.",
  },
  {
    icon: BarChart3,
    title: "Get reports without the work",
    description:
      "Lead status, sources, calls, staff attendance and conversion, exported to Excel in one click.",
  },
  {
    icon: Users,
    title: "Give each person the right access",
    description: "Set up staff, roles, departments and branches, and control who sees what.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-[77px] bg-white px-5 py-14 md:py-[100px]">
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading
          title="Everything between the first enquiry and the won deal"
          description="One system for the whole team, set up around the way you already sell."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-xl border border-latte p-[26px]">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blush">
                <feature.icon className="h-5 w-5 text-rust" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-[19px] leading-snug font-semibold text-cocoa">{feature.title}</h3>
              <p className="mt-1.5 text-base leading-relaxed text-mocha">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
