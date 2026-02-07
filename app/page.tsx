"use client";

import { useState, useEffect, useCallback } from "react";
import { BottleCard } from "@/components/BottleCard";
import { AddBottleForm } from "@/components/AddBottleForm";
import { supabaseWineStorage } from "@/lib/wineStorage";
import type { Bottle, NewBottle } from "@/types/bottle";

export default function Home() {
  const [bottles, setBottles] = useState<Bottle[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadBottles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await supabaseWineStorage.getAll();
      setBottles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur au chargement");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBottles();
  }, [loadBottles]);

  async function handleAdd(bottle: NewBottle) {
    await supabaseWineStorage.add(bottle);
    await loadBottles();
    setShowForm(false);
  }

  async function handleRemove(id: string) {
    if (confirm("Retirer cette bouteille de la liste ?")) {
      await supabaseWineStorage.remove(id);
      await loadBottles();
    }
  }

  return (
    <div className="min-h-screen bg-cream-50">
      <header className="border-b border-cream-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
          <h1 className="text-2xl font-bold tracking-tight text-bordeaux-900 sm:text-3xl">
            Ma Cave
          </h1>
          <p className="mt-1 text-sm text-bordeaux-600">
            Gérez vos bouteilles et celles de la cave de votre père
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="mb-8">
          {showForm ? (
            <AddBottleForm
              onSubmit={handleAdd}
              onCancel={() => setShowForm(false)}
            />
          ) : (
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="rounded-xl border border-bordeaux-200 bg-bordeaux-700 px-5 py-3 text-sm font-medium text-cream-50 shadow-sm transition-colors hover:bg-bordeaux-800"
            >
              + Ajouter une bouteille
            </button>
          )}
        </div>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-bordeaux-900">
            Mes bouteilles
          </h2>
          {error ? (
            <div className="rounded-xl border border-bordeaux-200 bg-bordeaux-50 p-4 text-bordeaux-800">
              {error}
            </div>
          ) : loading ? (
            <p className="text-bordeaux-600">Chargement...</p>
          ) : bottles.length === 0 ? (
            <div className="rounded-xl border border-dashed border-cream-300 bg-cream-100/50 py-12 text-center">
              <p className="text-bordeaux-600">
                Aucune bouteille pour l&apos;instant. Ajoutez-en une pour commencer.
              </p>
            </div>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {bottles.map((bottle) => (
                <li key={bottle.id}>
                  <BottleCard bottle={bottle} onRemove={handleRemove} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
