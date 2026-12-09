export const metadata = {
  title: "Projects",
  description: "Demo apps with sample data: part tracking, production control, program compare and quality drift.",
};

const projects = [
  {
    name: "Part Status Board",
    text: "Track every part from plan to dispatch, so nobody has to ask where a part is.",
  },
  {
    name: "Production Control System",
    text: "A shop-floor dashboard that shows what is running, late or stuck.",
  },
  {
    name: "CNC Program Compare",
    text: "Finds changed, missing and extra programs before they reach the machine.",
  },
  {
    name: "Quality Drift",
    text: "Warns before parts go out of spec, not after.",
  },
];

export default function Projects() {
  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-4xl font-bold">Projects</h1>
      <p className="mt-4 text-lg opacity-80">Demo apps I built with sample data.</p>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((p) => (
          <div key={p.name} className="p-5 rounded-lg border">
            <p className="text-sm opacity-60">Demo</p>
            <h2 className="text-xl font-semibold">{p.name}</h2>
            <p className="mt-2 opacity-80">{p.text}</p>
          </div>
        ))}
      </div>
    </main>
  );
}