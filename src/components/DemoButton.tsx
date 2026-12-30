"use client";

import { cn } from "@/lib/utils";
import { useDemoModal } from "@/context/DemoModalContext";

interface DemoButtonProps {
  className?: string;
}

export function DemoButton({ className }: DemoButtonProps) {
  const { openModal } = useDemoModal();

  return (
    <button
      type="button"
      onClick={openModal}
      className={cn(
        "inline-flex h-[50px] items-center justify-center rounded-lg bg-cocoa px-6 font-heading text-base font-semibold text-white transition-colors hover:bg-cocoa-light",
        className
      )}
    >
      Book a free demo
    </button>
  );
}
