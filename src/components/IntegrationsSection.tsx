import Image from "next/image";
import { Phone, Webhook, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

type Tool = { name: string; src: string } | { name: string; icon: LucideIcon };

const tools: Tool[] = [
  { name: "WhatsApp", src: "/images/brand-logos/whatsapp.svg" },
  { name: "Facebook", src: "/images/brand-logos/facebook.svg" },
  { name: "Gmail", src: "/images/brand-logos/gmail.svg" },
  { name: "Google Sheets", src: "/images/brand-logos/googlesheets.svg" },
  { name: "Google Calendar", src: "/images/brand-logos/googlecalendar.svg" },
  { name: "Microsoft", src: "/images/brand-logos/microsoft.svg" },
  { name: "Phone dialer", icon: Phone },
  { name: "Webhooks", icon: Webhook },
];

export function IntegrationsSection() {
  return (
    <section className="bg-white px-5 pb-14 md:pb-[100px]">
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading title="Works with the tools you already use" />
        <ul className="mt-9 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {tools.map((tool) => (
            <li
              key={tool.name}
              className="flex items-center gap-3 rounded-xl border border-latte px-3 py-3.5 text-[15px] font-medium text-cocoa md:p-[18px] md:text-[17px]"
            >
              {"src" in tool ? (
                <Image src={tool.src} alt="" width={32} height={32} className="h-[26px] w-[26px] shrink-0 md:h-8 md:w-8" />
              ) : (
                <tool.icon className="h-[26px] w-[26px] shrink-0 md:h-8 md:w-8" strokeWidth={1.75} aria-hidden="true" />
              )}
              {tool.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
