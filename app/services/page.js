export const metadata = {
  title: "Services",
  description: "Custom web apps, dashboards, automations and AI features for small businesses.",
};
export default function Services() {
  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-4xl font-bold">Services</h1>
      <ul className="mt-4 list-disc pl-6 space-y-2 text-lg">
        <li>Custom web apps and internal tools</li>
        <li>Dashboards and trackers</li>
        <li>Automations that connect Sheets, email and forms</li>
        <li>AI features: summaries, sorting and chat helpers</li>
      </ul>
    </main>
  );
}