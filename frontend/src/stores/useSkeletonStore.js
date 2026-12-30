import { create } from "zustand";

export const useSkeletonStore = create((set) => ({
  selectedStructureId: "skel-right-femur",
  hoveredStructureId: null,
  hiddenStructureIds: [],
  isolatedStructureId: null,
  cameraPreset: "reset",
  cameraTrigger: 0,
  searchQuery: "",

  selectStructure: (structureId) =>
    set({
      selectedStructureId: structureId,
    }),

  hoverStructure: (structureId) =>
    set({
      hoveredStructureId: structureId,
    }),

  toggleHideStructure: (structureId) =>
    set((state) => {
      if (!structureId) return state;
      const exists = state.hiddenStructureIds.includes(structureId);
      const nextHidden = exists
        ? state.hiddenStructureIds.filter((id) => id !== structureId)
        : [...state.hiddenStructureIds, structureId];

      return {
        hiddenStructureIds: nextHidden,
        isolatedStructureId:
          state.isolatedStructureId === structureId && !exists
            ? null
            : state.isolatedStructureId,
      };
    }),

  showAllStructures: () =>
    set({
      hiddenStructureIds: [],
      isolatedStructureId: null,
    }),

  isolateStructure: (structureId) =>
    set((state) => {
      if (!structureId) return state;
      const nextIsolated =
        state.isolatedStructureId === structureId ? null : structureId;
      return {
        isolatedStructureId: nextIsolated,
        hiddenStructureIds: state.hiddenStructureIds.filter(
          (id) => id !== structureId
        ),
      };
    }),

  setCameraPreset: (preset) =>
    set((state) => ({
      cameraPreset: preset,
      cameraTrigger: state.cameraTrigger + 1,
    })),

  setSearchQuery: (searchQuery) => set({ searchQuery }),
}));
