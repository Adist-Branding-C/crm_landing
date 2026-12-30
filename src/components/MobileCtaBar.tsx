import { DemoButton } from "@/components/DemoButton";

export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2.5 bg-white px-4 py-3 shadow-[0_-6px_20px_#210a0326] sm:hidden">
      <a
        href="tel:+917025529000"
        className="inline-flex h-[50px] w-[92px] items-center justify-center rounded-lg border border-[#cbbdb5] font-heading font-semibold text-cocoa"
      >
        Call
      </a>
      <DemoButton className="flex-1 px-3" />
    </div>
  );
}
