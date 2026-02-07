import type { Bottle, NewBottle, CaveOwner } from "@/types/bottle";
import { getSupabase } from "./supabase";

/**
 * Schéma Supabase : table public.wines
 * Colonnes : id, name, domain, year, owner, quantity
 */

export interface WineStorage {
  getAll(): Promise<Bottle[]>;
  add(bottle: NewBottle): Promise<Bottle>;
  remove(id: string): Promise<void>;
  update(id: string, updates: Partial<NewBottle>): Promise<Bottle>;
}

function mapOwnerToCave(owner: string | null): CaveOwner {
  if (!owner) return "moi";
  const v = owner.toLowerCase();
  if (v === "pere" || v === "père" || v === "father") return "pere";
  return "moi";
}

function mapCaveToOwner(cave: CaveOwner): string {
  return cave === "pere" ? "pere" : "moi";
}

/** Row renvoyée par Supabase pour public.wines */
interface WineRow {
  id: string;
  name: string | null;
  domain: string | null;
  year: number | null;
  owner: string | null;
  quantity: number | null;
}

function rowToBottle(row: WineRow): Bottle {
  return {
    id: row.id,
    nom: row.name ?? "",
    domaine: row.domain ?? "",
    annee: row.year ?? 0,
    quantite: row.quantity ?? 0,
    cave: mapOwnerToCave(row.owner),
  };
}

export const supabaseWineStorage: WineStorage = {
  async getAll() {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from("wines")
      .select("id, name, domain, year, owner, quantity")
      .order("year", { ascending: false });
    if (error) throw error;
    return (data ?? []).map(rowToBottle);
  },

  async add(bottle: NewBottle) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from("wines")
      .insert({
        name: bottle.nom,
        domain: bottle.domaine || null,
        year: bottle.annee,
        owner: mapCaveToOwner(bottle.cave),
        quantity: bottle.quantite,
      })
      .select("id, name, domain, year, owner, quantity")
      .single();
    if (error) throw error;
    return rowToBottle(data);
  },

  async remove(id: string) {
    const supabase = getSupabase();
    const { error } = await supabase.from("wines").delete().eq("id", id);
    if (error) throw error;
  },

  async update(id: string, updates: Partial<NewBottle>) {
    const supabase = getSupabase();
    const row: Record<string, unknown> = {};
    if (updates.nom !== undefined) row.name = updates.nom;
    if (updates.domaine !== undefined) row.domain = updates.domaine;
    if (updates.annee !== undefined) row.year = updates.annee;
    if (updates.quantite !== undefined) row.quantity = updates.quantite;
    if (updates.cave !== undefined) row.owner = mapCaveToOwner(updates.cave);
    if (Object.keys(row).length === 0) {
      const { data } = await supabase.from("wines").select("*").eq("id", id).single();
      if (!data) throw new Error("Bouteille introuvable");
      return rowToBottle(data);
    }
    const { data, error } = await supabase
      .from("wines")
      .update(row)
      .eq("id", id)
      .select("id, name, domain, year, owner, quantity")
      .single();
    if (error) throw error;
    return rowToBottle(data);
  },
};
