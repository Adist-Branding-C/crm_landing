"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { useDemoModal } from "@/context/DemoModalContext"

const NAV_LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/#tour", label: "Product tour" },
  { href: "/#app", label: "Mobile app" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { openModal } = useDemoModal()

  return (
    <nav className="fixed inset-x-0 top-0 z-50 h-[77px] border-b border-latte bg-white">
      <div className="mx-auto flex h-[76px] max-w-[1180px] items-center justify-between px-5 xl:px-0 py-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 transition-opacity duration-200 hover:opacity-80"
        >
          <Image src="/images/leadistcrm/logo.png" alt="" width={34} height={34} className="rounded-lg" />
          <span className="font-heading text-xl font-semibold tracking-tight text-cocoa">
            Leadist
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-mocha no-underline transition-colors duration-200 hover:text-cocoa"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="https://app.leadistcrm.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-latte bg-white px-4 py-2 text-sm font-medium text-mocha hover:bg-sand transition-colors"
          >
            Login
          </a>
          <button
            type="button"
            onClick={openModal}
            className="flex h-9 items-center justify-center gap-2 rounded-md bg-cocoa px-5 text-sm font-semibold text-white hover:bg-cocoa-light transition-colors"
          >
            Book a free demo
          </button>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
          className="flex items-center justify-center text-mocha lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        className={cn(
          "border-b border-latte bg-white lg:hidden",
          mobileOpen ? "block" : "hidden"
        )}
      >
        <div className="flex flex-col gap-4 px-6 py-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-[15px] font-medium text-mocha no-underline transition-colors duration-200 hover:text-cocoa"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://app.leadistcrm.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-latte bg-white px-4 py-2 text-sm font-medium text-mocha hover:bg-sand transition-colors"
            >
              Login
            </a>
            <button
              type="button"
              onClick={() => { openModal(); setMobileOpen(false) }}
              className="flex h-9 items-center justify-center gap-2 rounded-md bg-cocoa px-5 text-sm font-semibold text-white hover:bg-cocoa-light transition-colors"
            >
              Book a free demo
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
