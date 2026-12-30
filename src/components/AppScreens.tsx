import {
  ArrowUpDown,
  ArrowUpRight,
  Bell,
  ChartNoAxesColumn,
  Check,
  Clock,
  House,
  LayoutDashboard,
  ListChecks,
  MessageCircle,
  Mic,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Settings,
  SlidersHorizontal,
  Smartphone,
  UserRound,
  UsersRound,
  Zap,
} from "lucide-react";
import { PhoneMockup } from "@/components/PhoneMockup";
import { cn } from "@/lib/utils";

interface ScreenProps {
  className?: string;
}

const staffTabs = [House, UsersRound, ListChecks, Phone, Search];
const adminTabs = [LayoutDashboard, ChartNoAxesColumn, Mic, Settings];

const callStats = [
  { value: "42", label: "Calls made", icon: ArrowUpRight, tint: "bg-[#dbe3f2]" },
  { value: "38", label: "With recordings", icon: Mic, tint: "bg-[#d8ebe0]" },
  { value: "4", label: "Outside the app", icon: Smartphone, tint: "bg-[#f7e6b8]" },
];

const followUps = [
  { name: "Ravi Kumar", tag: "Priority", time: "Today, 3:00 PM" },
  { name: "Ananya Iyer", tag: "Priority", time: "Today, 4:30 PM" },
];

const leads = [
  { initials: "RK", name: "Ravi Kumar", phone: "+91 98••• ••210", score: 82, time: "Today, 12:40 PM" },
  { initials: "AI", name: "Ananya Iyer", phone: "+91 90••• ••457", score: 64, time: "Today, 12:23 PM" },
  { initials: "MF", name: "Mohammed Faisal", phone: "+91 97••• ••183", score: 58, time: "Today, 12:10 PM" },
  { initials: "SR", name: "Sneha Reddy", phone: "+91 94••• ••632", score: 77, time: "Today, 11:52 AM" },
];

const leadTotals = [
  { value: "24", label: "Today" },
  { value: "96", label: "This week" },
  { value: "342", label: "This month" },
  { value: "1,284", label: "Total" },
];

const callTotals = [
  { value: "142", label: "Total" },
  { value: "96", label: "Unique" },
  { value: "3h 12m", label: "Talk time" },
];

const callBreakdown = [
  { value: "37", label: "Inbound" },
  { value: "31", label: "Connected", tone: "text-[#1f7a4d]" },
  { value: "6", label: "Missed", tone: "text-[#b3261e]" },
  { value: "105", label: "Outbound" },
  { value: "78", label: "Connected", tone: "text-[#1f7a4d]" },
  { value: "27", label: "Unanswered", tone: "text-[#b3261e]" },
];

const taskTotals = [
  { value: "2", label: "Overdue", tone: "text-[#b3261e]" },
  { value: "8", label: "Today" },
  { value: "14", label: "Upcoming" },
];

function RoleSwitch({ active, inverted = false }: { active: "Staff" | "Admin"; inverted?: boolean }) {
  return (
    <span
      className={cn(
        "flex rounded-full border p-0.5 text-[9px] font-medium",
        inverted ? "border-white/40 text-white/80" : "border-[#cbbdb5] text-mocha"
      )}
    >
      {(["Staff", "Admin"] as const).map((role) => (
        <span
          key={role}
          className={cn(
            "rounded-full px-2 py-0.5",
            role === active && (inverted ? "bg-white text-cocoa" : "bg-cocoa text-white")
          )}
        >
          {role}
        </span>
      ))}
    </span>
  );
}

function Totals({ items }: { items: { value: string; label: string; tone?: string }[] }) {
  return (
    <div className={cn("grid gap-y-2 text-center", items.length === 4 ? "grid-cols-4" : "grid-cols-3")}>
      {items.map((item, index) => (
        <span key={index}>
          <span className={cn("block text-[14px] font-semibold", item.tone)}>{item.value}</span>
          <span className="text-[9px] text-mocha">{item.label}</span>
        </span>
      ))}
    </div>
  );
}

/** Staff home screen: "Your Dashboard". */
export function StaffDashboardScreen({ className }: ScreenProps) {
  return (
    <PhoneMockup tabs={staffTabs} activeTab={0} className={className}>
      <div className="px-3 pt-2">
        <div className="flex items-center gap-1.5">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-cocoa font-semibold text-white">P</span>
          <span className="flex-1 leading-tight">
            <span className="block text-[8px] text-mocha">Good afternoon</span>
            <span className="font-medium">Priya</span>
          </span>
          <RoleSwitch active="Staff" />
          <Bell className="h-3.5 w-3.5" />
        </div>
        <p className="mt-2.5 text-[14px] font-semibold">Your Dashboard</p>
        <div className="mt-2 flex items-center gap-2 rounded-xl bg-linear-to-r from-cocoa to-[#5a3222] p-2.5 text-white">
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#f3cf8e] text-cocoa">
            <Zap className="h-3 w-3" />
          </span>
          <span className="font-medium">
            Small follow-ups today, big registrations tomorrow.
          </span>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5 text-center text-[9px] font-medium">
          {["Calls Status", "Follow Ups", "Tasks", "Today", "This week", "This month"].map((label, index) => (
            <span
              key={label}
              className={cn("rounded-lg py-1.5", index % 3 === 0 ? "bg-cocoa text-white" : "bg-white text-mocha")}
            >
              {label}
            </span>
          ))}
        </div>
        <div className="mt-2 rounded-xl bg-white p-2.5 shadow-sm">
          <p className="text-[12px] font-semibold">Calls Status</p>
          <p className="text-[9px] text-mocha">Average call 2m 10s · total talk time 1h 31m</p>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {callStats.map(({ value, label, icon: Icon, tint }) => (
              <span key={label} className={cn("rounded-lg p-1.5", tint)}>
                <span className="grid h-4 w-4 place-items-center rounded-full bg-white">
                  <Icon className="h-2.5 w-2.5" />
                </span>
                <span className="mt-1.5 block text-[13px] font-semibold">{value}</span>
                <span className="block text-[8px] leading-tight">{label}</span>
              </span>
            ))}
          </div>
        </div>
        <p className="mt-3 mb-1.5 flex justify-between text-[11px] font-semibold">
          Follow-up calls
          <span className="text-[9px] text-rust">View all</span>
        </p>
        {followUps.map((item) => (
          <div key={item.name} className="mb-1.5 flex items-center justify-between rounded-xl bg-white p-2.5 shadow-sm">
            <span>
              <span className="block text-[11px] font-medium">{item.name}</span>
              <span className="mr-1.5 rounded bg-[#f9edcf] px-1.5 py-px text-[8px] text-[#7a5a10]">{item.tag}</span>
              <span className="text-[9px] text-mocha">{item.time}</span>
            </span>
            <span className="grid h-6 w-6 place-items-center rounded-full bg-cocoa text-white">
              <Phone className="h-3 w-3" />
            </span>
          </div>
        ))}
      </div>
    </PhoneMockup>
  );
}

/** Leads list, team view. */
export function LeadsScreen({ className }: ScreenProps) {
  return (
    <PhoneMockup tabs={staffTabs} activeTab={1} darkStatusBar className={className}>
      <p className="bg-cocoa px-3.5 pt-1.5 pb-2.5 text-[14px] font-semibold text-white">Leads</p>
      <div className="px-3 pt-2.5">
        <div className="flex gap-1.5 overflow-hidden text-[9px] font-medium whitespace-nowrap">
          <span className="rounded-lg border border-[#cbbdb5] px-2.5 py-1.5">My View</span>
          <span className="flex items-center gap-1 rounded-lg bg-cocoa px-2.5 py-1.5 text-white">
            <Check className="h-2.5 w-2.5" />
            Team View
          </span>
          <span className="rounded-lg border border-[#cbbdb5] px-2.5 py-1.5">Follow-up</span>
        </div>
        <div className="mt-2 flex items-center gap-2.5">
          <span className="flex flex-1 items-center gap-1.5 rounded-lg bg-white px-2 py-1.5 text-mocha">
            <Search className="h-3 w-3" />
            Search name or phone
          </span>
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <ArrowUpDown className="h-3.5 w-3.5" />
        </div>
        <p className="my-2 flex items-center justify-between text-[9px]">
          <span className="font-semibold">1,284 leads</span>
          <span className="flex items-center gap-1 font-medium">
            <RefreshCw className="h-2.5 w-2.5" />
            Refresh
          </span>
        </p>
        {leads.map((lead) => (
          <div key={lead.name} className="mb-1.5 flex gap-2 rounded-xl border border-latte bg-white p-2">
            <span className="grid h-7 w-7 shrink-0 place-items-center self-center rounded-full bg-latte text-[9px] font-medium">
              {lead.initials}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold">{lead.name}</span>
              <span className="block text-[9px] text-mocha">{lead.phone}</span>
              <span className="mt-0.5 flex gap-1 text-[8px]">
                <span className="rounded bg-[#d8ebe0] px-1.5 text-[#17593a]">Attend</span>
                <span className="rounded bg-[#dfe1f5] px-1.5 text-[#33397a]">★ {lead.score}</span>
                <span className="rounded bg-[#d8ebe0] px-1.5 text-[#17593a]">0 d</span>
              </span>
              <span className="mt-1 flex items-center gap-1 rounded bg-sand px-1 text-[8px] text-rust">
                <Clock className="h-2 w-2" />
                {lead.time}
              </span>
            </span>
            <span className="flex items-center gap-2 self-center">
              <MessageCircle className="h-3.5 w-3.5 text-[#1f9d55]" />
              <Phone className="h-3.5 w-3.5" />
            </span>
          </div>
        ))}
      </div>
      <span className="absolute right-4 bottom-[62px] grid h-9 w-9 place-items-center rounded-xl bg-rust text-white shadow-md">
        <Plus className="h-4 w-4" />
      </span>
    </PhoneMockup>
  );
}

/** Admin overview for the whole team. */
export function AdminDashboardScreen({ className }: ScreenProps) {
  const card = "mb-2 rounded-xl bg-white p-2.5 shadow-sm";
  const heading = "mb-1.5 text-[11px] font-semibold";

  return (
    <PhoneMockup tabs={adminTabs} activeTab={0} darkStatusBar className={className}>
      <div className="flex items-center gap-2 rounded-b-xl bg-cocoa px-3.5 pt-1.5 pb-3 text-white">
        <span className="flex-1 text-[14px] font-semibold">Dashboard</span>
        <RoleSwitch active="Admin" inverted />
        <Bell className="h-3.5 w-3.5" />
      </div>
      <div className="px-3 pt-2.5">
        <span className="inline-flex items-center gap-1 rounded-full border border-[#cbbdb5] px-2.5 py-1 font-medium">
          <UserRound className="h-3 w-3" />
          Everyone
        </span>
        <div className="my-2 flex gap-1.5 text-[9px] font-medium whitespace-nowrap">
          <span className="flex items-center gap-1 rounded-lg bg-cocoa px-3 py-1.5 text-white">
            <Check className="h-2.5 w-2.5" />
            Today
          </span>
          <span className="rounded-lg bg-white px-3 py-1.5">This week</span>
          <span className="rounded-lg bg-white px-3 py-1.5">This month</span>
        </div>
        <div className={card}>
          <p className={heading}>Leads</p>
          <Totals items={leadTotals} />
        </div>
        <div className={card}>
          <p className={heading}>Calls</p>
          <Totals items={callTotals} />
          <div className="my-2 border-t border-latte" />
          <Totals items={callBreakdown} />
        </div>
        <div className={card}>
          <p className={heading}>Tasks</p>
          <Totals items={taskTotals} />
        </div>
      </div>
    </PhoneMockup>
  );
}
