import { DemoButton } from "@/components/DemoButton";
import { SectionHeading } from "@/components/SectionHeading";

export function CallToActionSection() {
  return (
    <section className="bg-cocoa px-5 py-14 text-center text-white md:py-[100px]">
      <SectionHeading inverted title="See Leadist with your own sales process" />
      <p className="mx-auto mt-4 mb-7 max-w-[50ch] text-[17px] leading-relaxed text-[#ecd8cc]">
        Tell us about your team and we will walk you through it in a free demo.
      </p>
      <DemoButton className="bg-white text-cocoa hover:bg-blush" />
      <p className="mt-5">
        <a href="tel:+917025529000" className="font-medium underline underline-offset-4">
          Or call +91 7025529000
        </a>
      </p>
    </section>
  );
}
