export const metadata = {
  title: "Projects",
  description: "Demo apps with sample data: part tracking, production control, program compare and quality drift.",
};
export default function Projects() {
  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-4xl font-bold">Projects</h1>
      <p className="mt-4 text-lg opacity-80">Demo apps I built with sample data.</p>
      <ul className="mt-4 list-disc pl-6 space-y-2 text-lg">
        <li>Part Status Board: track every part from plan to dispatch</li>
        <li>Production Control System: a shop-floor dashboard</li>
        <li>CNC Program Compare: find changed, missing and extra programs</li>
        <li>Quality Drift: warns before parts go out of spec</li>
      </ul>
    </main>
  );
}