export const metadata = {
  title: "Projects",
  description: "Demo apps with sample data: part tracking, production control, program compare and quality drift.",
};

const projects = [
  {
    name: "Part Status Board",
    text: "Track every part from plan to dispatch, so nobody has to ask where a part is.",
    url: "https://part-status-board.vercel.app/",
  },
  {
    name: "Production Control System",
    text: "A shop-floor dashboard that shows what is running, late or stuck.",
    url: "https://production-control-opal.vercel.app/",
  },
  {
    name: "CNC Program Compare",
    text: "Finds changed, missing and extra programs before they reach the machine.",
    url: "https://program-compare.vercel.app/",
  },
  {
    name: "Quality Drift",
    text: "Warns before parts go out of spec, not after.",
    url: "https://quality-drift.vercel.app/",
  },
];

export default function Projects() {
  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-4xl font-bold">Projects</h1>
      <p className="mt-4 text-lg opacity-80">Demo apps I built with sample data.</p>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((p) => (
          <div key={p.name} className="p-5 rounded-lg border flex flex-col">
            <p className="text-sm opacity-60">Demo</p>
            <h2 className="text-xl font-semibold">{p.name}</h2>
            <p className="mt-2 opacity-80 flex-1">{p.text}</p>
            {p.url && (
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block self-start px-4 py-2 rounded-lg border font-semibold"
              >
                Open demo
              </a>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}