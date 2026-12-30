import { SectionHeading } from "@/components/SectionHeading";

const rows = [
  { topic: "Follow-ups", before: "You have to remember", after: "Reminders for every lead" },
  { topic: "History", before: "Overwritten or lost", after: "Every call, note and change is logged" },
  { topic: "Access", before: "Everyone sees the whole sheet", after: "Permissions by role" },
  { topic: "Reports", before: "Built by hand", after: "30+ ready, export to Excel" },
  { topic: "Deleted leads", before: "Often gone", after: "Recover them from the audit trail" },
];

const cell = "border-b border-latte px-2.5 py-3.5 text-left align-top md:px-[18px] md:py-[17px]";

export function ComparisonSection() {
  return (
    <section className="bg-white px-5 py-14 md:py-[100px]">
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading title="Still running sales on a spreadsheet?" />
        <table className="mt-9 w-full border-collapse text-[14.5px] leading-snug text-cocoa md:text-[17px]">
          <thead>
            <tr className="font-heading">
              <th className={`${cell} pl-0 md:pl-0`}>
                <span className="sr-only">Topic</span>
              </th>
              <th scope="col" className={cell}>Spreadsheet</th>
              <th scope="col" className={`${cell} bg-sand`}>Leadist</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.topic}>
                <th scope="row" className={`${cell} pl-0 font-semibold md:pl-0`}>{row.topic}</th>
                <td className={`${cell} text-mocha`}>{row.before}</td>
                <td className={`${cell} bg-sand font-medium`}>{row.after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
