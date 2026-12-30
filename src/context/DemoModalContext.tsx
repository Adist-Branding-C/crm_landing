"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { DemoFormModal } from "@/components/DemoFormModal";

interface DemoModalContextValue {
  openModal: () => void;
}

const DemoModalContext = createContext<DemoModalContextValue | null>(null);

export function DemoModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <DemoModalContext.Provider value={{ openModal: () => setOpen(true) }}>
      {children}
      <DemoFormModal open={open} onClose={() => setOpen(false)} />
    </DemoModalContext.Provider>
  );
}

export function useDemoModal() {
  const ctx = useContext(DemoModalContext);
  if (!ctx) throw new Error("useDemoModal must be used within DemoModalProvider");
  return ctx;
}
