import type { Technology } from "../types";

interface Props {
  items: Technology[];
  onRemove: (tech: Technology) => void;
  onRemoveAll: () => void;
}

export default function StackPanel({ items, onRemove, onRemoveAll }: Props) {
  return (
    <aside id="stack" className="rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
      <h3 className="text-lg font-bold">Your Stack</h3>
      <p className="text-sm text-slate-500">{items.length} Technology Selected</p>
      {items.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          Your stack is empty. Add a technology to get started.
        </p>
      ) : (
        <>
          <ul className="mt-4 space-y-2">
            {items.map((tech) => (
              <li key={tech.id} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
                <img src={tech.icon} alt="" className="size-8" />
                <div className="min-w-0 grow">
                  <p className="truncate text-sm font-semibold">{tech.name}</p>
                  <p className="text-xs text-slate-500">{tech.category}</p>
                </div>
                <button onClick={() => onRemove(tech)} aria-label={`Remove ${tech.name}`} className="p-1 text-slate-400 hover:text-red-600">✕</button>
              </li>
            ))}
          </ul>
          <button onClick={onRemoveAll} className="mt-4 w-full rounded-lg border border-red-200 py-2 text-sm font-semibold text-red-600 hover:bg-red-50">
            Remove All
          </button>
        </>
      )}
    </aside>
  );
}