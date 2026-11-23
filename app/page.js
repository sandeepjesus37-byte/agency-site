import Link from "next/link";

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto p-6">
      <p className="text-sm font-semibold uppercase tracking-wide opacity-70">
        Bright Build Studio
      </p>
      <h1 className="mt-2 text-4xl font-bold">
        Custom apps, dashboards and AI automation for growing businesses and manufacturers
      </h1>
      <p className="mt-4 text-lg opacity-80">
        I build trackers, dashboards and automations that save your team hours every week.
      </p>
      <Link
        href="/contact"
        className="inline-block mt-6 px-5 py-3 rounded-lg bg-black text-white font-semibold"
      >
        Tell me what slows your team down
      </Link>
    </main>
  );
}