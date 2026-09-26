import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FittedPlan } from "@/lib/desk";
import type { SavedShield } from "@/lib/shield";
import type { DraftResult, DraftInput } from "@/lib/voice";
import { OATH_DEFAULT } from "@/lib/doctrine";

export type SavedDraft = DraftResult & {
  id: string;
  createdAt: string;
  form: DraftInput["form"];
};

export type Pledge = {
  name: string;
  nation: string;
  role: string;
  oath: string;
  at: string;
};

type VoiceState = {
  drafts: SavedDraft[];
  gensToday: { date: string; count: number };
  fitsToday: { date: string; count: number };
  fitted: FittedPlan | null;
  pledge: Pledge | null;
  shields: SavedShield[];
  saveDraft: (draft: DraftResult, form: DraftInput["form"]) => SavedDraft;
  removeDraft: (id: string) => void;
  bumpGen: () => boolean;
  bumpFit: () => boolean;
  setFitted: (plan: FittedPlan | null) => void;
  setPledge: (pledge: Pledge) => void;
  clearPledge: () => void;
  saveShield: (shield: SavedShield) => void;
  removeShield: (id: string) => void;
};

const DAY_CAP = 8;
const FIT_CAP = 3;

function today() {
  return new Date().toISOString().slice(0, 10);
}

function bump(cur: { date: string; count: number }, cap: number) {
  const date = today();
  const count = cur.date === date ? cur.count : 0;
  if (count >= cap) return null;
  return { date, count: count + 1 };
}

export const useChamber = create<VoiceState>()(
  persist(
    (set, get) => ({
      drafts: [],
      gensToday: { date: today(), count: 0 },
      fitsToday: { date: today(), count: 0 },
      fitted: null,
      pledge: null,
      shields: [],
      saveDraft: (draft, form) => {
        const saved: SavedDraft = {
          ...draft,
          form,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ drafts: [saved, ...s.drafts].slice(0, 20) }));
        return saved;
      },
      removeDraft: (id) => set((s) => ({ drafts: s.drafts.filter((d) => d.id !== id) })),
      bumpGen: () => {
        const next = bump(get().gensToday, DAY_CAP);
        if (!next) return false;
        set({ gensToday: next });
        return true;
      },
      bumpFit: () => {
        const next = bump(get().fitsToday, FIT_CAP);
        if (!next) return false;
        set({ fitsToday: next });
        return true;
      },
      setFitted: (fitted) => set({ fitted }),
      setPledge: (pledge) => set({ pledge }),
      clearPledge: () => set({ pledge: null }),
      saveShield: (shield) =>
        set((s) => ({
          shields: [shield, ...s.shields.filter((x) => x.id !== shield.id)].slice(0, 12),
        })),
      removeShield: (id) => set((s) => ({ shields: s.shields.filter((x) => x.id !== id) })),
    }),
    { name: "sovereign-chamber" },
  ),
);

export { OATH_DEFAULT, DAY_CAP, FIT_CAP };
