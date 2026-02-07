import type { Bottle } from "@/types/bottle";

interface BottleCardProps {
  bottle: Bottle;
  onRemove?: (id: string) => void;
}

export function BottleCard({ bottle, onRemove }: BottleCardProps) {
  const caveLabel = bottle.cave === "moi" ? "Ma cave" : "Cave de mon père";

  return (
    <article className="group relative overflow-hidden rounded-xl border border-cream-200 bg-cream-50/80 shadow-sm transition-all duration-300 hover:shadow-md hover:border-bordeaux-200">
      <div className="absolute inset-0 bg-gradient-to-br from-bordeaux-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="relative p-5">
        <div className="mb-3 flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold text-bordeaux-900 line-clamp-2">
            {bottle.nom}
          </h3>
          <span className="shrink-0 rounded-full bg-bordeaux-100 px-2.5 py-0.5 text-xs font-medium text-bordeaux-800">
            {caveLabel}
          </span>
        </div>
        <p className="mb-2 text-sm text-bordeaux-700/90">{bottle.domaine}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-bordeaux-600">
          <span>Millésime {bottle.annee}</span>
          {bottle.rangee != null && bottle.rangee !== "" && (
            <span>Rangée {bottle.rangee}</span>
          )}
          <span className="font-medium text-bordeaux-800">
            {bottle.quantite} {bottle.quantite > 1 ? "bouteilles" : "bouteille"}
          </span>
        </div>
        {onRemove && (
          <button
            type="button"
            onClick={() => onRemove(bottle.id)}
            className="mt-3 text-xs font-medium text-bordeaux-600 underline-offset-2 hover:text-bordeaux-800 hover:underline"
          >
            Retirer
          </button>
        )}
      </div>
    </article>
  );
}
