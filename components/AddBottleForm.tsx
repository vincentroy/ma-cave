"use client";

import { useState } from "react";
import type { NewBottle, CaveOwner } from "@/types/bottle";

interface AddBottleFormProps {
  onSubmit: (bottle: NewBottle) => void | Promise<void>;
  onCancel?: () => void;
}

const RANGEE_OPTIONS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

export function AddBottleForm({ onSubmit, onCancel }: AddBottleFormProps) {
  const [nom, setNom] = useState("");
  const [domaine, setDomaine] = useState("");
  const [annee, setAnnee] = useState(new Date().getFullYear().toString());
  const [quantite, setQuantite] = useState("1");
  const [cave, setCave] = useState<CaveOwner>("moi");
  const [rangee, setRangee] = useState("1");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const currentYear = new Date().getFullYear();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const anneeNum = parseInt(annee, 10);
    const quantiteNum = parseInt(quantite, 10);
    if (!nom.trim()) {
      setError("Le nom est obligatoire.");
      return;
    }
    if (isNaN(anneeNum) || anneeNum < 1900 || anneeNum > currentYear + 2) {
      setError(`L'année doit être entre 1900 et ${currentYear + 2}.`);
      return;
    }
    if (isNaN(quantiteNum) || quantiteNum < 1) {
      setError("La quantité doit être au moins 1.");
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit({
        nom: nom.trim(),
        domaine: domaine.trim(),
        annee: anneeNum,
        quantite: quantiteNum,
        cave,
        rangee,
      });
      setNom("");
      setDomaine("");
      setAnnee(currentYear.toString());
      setQuantite("1");
      setRangee("1");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'ajout.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-cream-200 bg-cream-50/80 p-6 shadow-sm"
    >
      <h2 className="mb-4 text-lg font-semibold text-bordeaux-900">
        Ajouter une bouteille
      </h2>
      {error && (
        <p className="mb-3 rounded-lg bg-bordeaux-100 px-3 py-2 text-sm text-bordeaux-800">
          {error}
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className="mb-1 block text-sm font-medium text-bordeaux-800">
            Nom *
          </span>
          <input
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            className="w-full rounded-lg border border-cream-300 bg-white px-3 py-2 text-bordeaux-900 placeholder:text-bordeaux-400 focus:border-bordeaux-500 focus:outline-none focus:ring-1 focus:ring-bordeaux-500"
            placeholder="ex. Château Margaux"
          />
        </label>
        <label>
          <span className="mb-1 block text-sm font-medium text-bordeaux-800">
            Domaine
          </span>
          <input
            type="text"
            value={domaine}
            onChange={(e) => setDomaine(e.target.value)}
            className="w-full rounded-lg border border-cream-300 bg-white px-3 py-2 text-bordeaux-900 placeholder:text-bordeaux-400 focus:border-bordeaux-500 focus:outline-none focus:ring-1 focus:ring-bordeaux-500"
            placeholder="ex. Bordeaux"
          />
        </label>
        <label>
          <span className="mb-1 block text-sm font-medium text-bordeaux-800">
            Année
          </span>
          <input
            type="number"
            min={1900}
            max={currentYear + 2}
            value={annee}
            onChange={(e) => setAnnee(e.target.value)}
            className="w-full rounded-lg border border-cream-300 bg-white px-3 py-2 text-bordeaux-900 focus:border-bordeaux-500 focus:outline-none focus:ring-1 focus:ring-bordeaux-500"
          />
        </label>
        <label>
          <span className="mb-1 block text-sm font-medium text-bordeaux-800">
            Quantité
          </span>
          <input
            type="number"
            min={1}
            value={quantite}
            onChange={(e) => setQuantite(e.target.value)}
            className="w-full rounded-lg border border-cream-300 bg-white px-3 py-2 text-bordeaux-900 focus:border-bordeaux-500 focus:outline-none focus:ring-1 focus:ring-bordeaux-500"
          />
        </label>
        <label>
          <span className="mb-1 block text-sm font-medium text-bordeaux-800">
            Cave
          </span>
          <select
            value={cave}
            onChange={(e) => setCave(e.target.value as CaveOwner)}
            className="w-full rounded-lg border border-cream-300 bg-white px-3 py-2 text-bordeaux-900 focus:border-bordeaux-500 focus:outline-none focus:ring-1 focus:ring-bordeaux-500"
          >
            <option value="moi">Ma cave</option>
            <option value="pere">Cave de mon père</option>
          </select>
        </label>
        <label>
          <span className="mb-1 block text-sm font-medium text-bordeaux-800">
            Rangée
          </span>
          <select
            value={rangee}
            onChange={(e) => setRangee(e.target.value)}
            className="w-full rounded-lg border border-cream-300 bg-white px-3 py-2 text-bordeaux-900 focus:border-bordeaux-500 focus:outline-none focus:ring-1 focus:ring-bordeaux-500"
          >
            {RANGEE_OPTIONS.map((r) => (
              <option key={r} value={r}>
                Rangée {r}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-bordeaux-700 px-4 py-2 text-sm font-medium text-cream-50 shadow transition-colors hover:bg-bordeaux-800 disabled:opacity-60"
        >
          {submitting ? "Ajout..." : "Ajouter"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-cream-300 bg-white px-4 py-2 text-sm font-medium text-bordeaux-800 transition-colors hover:bg-cream-100"
          >
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}
