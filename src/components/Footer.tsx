import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import type { FooterLinkColumn } from "@/types/content";

export function Footer() {
  const columns: FooterLinkColumn[] = [
    {
      title: "Product",
      links: [
        { label: "Features", href: "/#features" },
        { label: "Pricing", href: "/pricing" },
        { label: "Integrations", href: "/integrations" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Service", href: "/terms-and-conditions" },
      ],
    },
  ];

  return (
    <footer className="border-t border-latte bg-white px-5 pt-16 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-6 max-w-[1180px] mx-auto">
        <div className="flex flex-col gap-4">
          <span className="flex items-center gap-2.5 font-heading text-xl font-semibold tracking-tight text-cocoa">
            <Image src="/images/leadistcrm/logo.png" alt="" width={34} height={34} className="rounded-lg" />
            Leadist
          </span>
          <p className="text-sm text-mocha max-w-[280px]">
            The CRM built to capture, follow up, and close every lead.
          </p>
          <a
            href="mailto:info@adist.in"
            className="flex items-center gap-2 text-sm text-mocha"
          >
            <Mail className="w-4 h-4" /> info@adist.in
          </a>
          <a
            href="mailto:tech@adist.in"
            className="flex items-center gap-2 text-sm text-mocha"
          >
            <Mail className="w-4 h-4" /> tech@adist.in
          </a>
          <a
            href="tel:+917025529000"
            className="flex items-center gap-2 text-sm text-mocha"
          >
            <Phone className="w-4 h-4" /> +91 7025529000
          </a>
        </div>
        {columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-3">
            <h3 className="text-base font-bold text-cocoa">{col.title}</h3>
            {col.links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="text-sm text-mocha hover:text-rust transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className="max-w-[1180px] mx-auto mt-12 pt-6 border-t border-latte text-sm text-mocha">
        © 2026 Leadist. All rights reserved.
      </div>
    </footer>
  );
}
