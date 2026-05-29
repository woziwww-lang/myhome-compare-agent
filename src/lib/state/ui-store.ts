"use client";

import { create } from "zustand";
import { DEFAULT_WEIGHTS } from "@/lib/constants";

type ExtractionStep = "idle" | "fetching" | "extracting" | "preview" | "fallback_required" | "saving" | "error";

type UiState = {
  selectedPropertiesForCompare: string[];
  addPropertyModalOpen: boolean;
  currentExtractionStep: ExtractionStep;
  comparisonWeightsDraft: typeof DEFAULT_WEIGHTS;
  activePropertyId?: string;
  mobileNavOpen: boolean;
  setSelectedPropertiesForCompare: (ids: string[]) => void;
  setExtractionStep: (step: ExtractionStep) => void;
  setActivePropertyId: (id?: string) => void;
};

export const useUiStore = create<UiState>((set) => ({
  selectedPropertiesForCompare: [],
  addPropertyModalOpen: false,
  currentExtractionStep: "idle",
  comparisonWeightsDraft: DEFAULT_WEIGHTS,
  mobileNavOpen: false,
  setSelectedPropertiesForCompare: (ids) => set({ selectedPropertiesForCompare: ids.slice(0, 5) }),
  setExtractionStep: (step) => set({ currentExtractionStep: step }),
  setActivePropertyId: (id) => set({ activePropertyId: id })
}));
