import type { Technology } from "../types";

interface Props {
  tech: Technology;
  added: boolean;
  onAdd: (tech: Technology) => void;
}

export default function TechnologyCard({ tech, added, onAdd }: Props) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <img src={tech.icon} alt={`${tech.name} logo`} className="size-11" />
        <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-700">{tech.badge}</span>
      </div>
      <h3 className="mt-4 text-lg font-bold text-slate-900">{tech.name}</h3>
      <p className="mt-1 grow text-sm text-slate-600">{tech.description}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-600">
        <span className="rounded-md bg-violet-50 px-2 py-1 font-medium text-violet-700">{tech.category}</span>
        <span>{tech.difficulty}</span>
        <span className="ml-auto font-semibold"><span className="text-amber-500">★</span> {tech.rating}</span>
      </div>
      {/* A disabled button ignores clicks, so the wrapper catches repeat attempts */}
      <div className="mt-4" onClick={added ? () => onAdd(tech) : undefined}>
        <button
          disabled={added}
          onClick={() => onAdd(tech)}
          className={`w-full rounded-lg py-2.5 text-sm font-semibold ${added ? "pointer-events-none bg-slate-100 text-slate-500" : "bg-brand text-white"}`}
        >
          {added ? "✓ Added to Stack" : "Add to Stack"}
        </button>
      </div>
    </article>
  );
}