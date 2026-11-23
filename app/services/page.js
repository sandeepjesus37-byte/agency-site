import Link from "next/link";

export const metadata = {
  title: "Services",
  description: "Custom apps, dashboards and AI automation for growing businesses and manufacturers.",
};

const services = [
  {
    name: "Custom apps and internal tools",
    text: "Replace paper, scattered Excel files and WhatsApp updates with one simple app your team uses.",
  },
  {
    name: "Dashboards and trackers",
    text: "See production, quality or sales numbers in one place, updated as the data changes.",
  },
  {
    name: "Automations",
    text: "Connect Sheets, email and forms so repeat work happens by itself.",
  },
  {
    name: "AI features",
    text: "Summaries, sorting and chat helpers added to the tools you already use.",
  },
];

export default function Services() {
  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-4xl font-bold">What Bright Build Studio builds</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {services.map((s) => (
          <div key={s.name} className="p-5 rounded-lg border">
            <h2 className="text-xl font-semibold">{s.name}</h2>
            <p className="mt-2 opacity-80">{s.text}</p>
          </div>
        ))}
      </div>
      <Link
        href="/contact"
        className="inline-block mt-8 px-5 py-3 rounded-lg bg-black text-white font-semibold"
      >
        Tell me what slows your team down
      </Link>
    </main>
  );
}