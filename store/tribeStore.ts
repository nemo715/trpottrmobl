import { create } from 'zustand';
import { Tribe } from '@/types/tribe';

interface TribeState {
  tribes: Tribe[];
  myTribes: Tribe[];
  setTribes: (tribes: Tribe[]) => void;
  joinTribe: (tribeId: string) => void;
  leaveTribe: (tribeId: string) => void;
  createTribe: (tribe: Tribe) => void;
}

export const useTribeStore = create<TribeState>((set) => ({
  tribes: [],
  myTribes: [],
  setTribes: (tribes) => set({ tribes }),
  joinTribe: (tribeId) =>
    set((state) => ({
      tribes: state.tribes.map((tribe) =>
        tribe.id === tribeId
          ? {
              ...tribe,
              isMember: true,
              memberCount: tribe.memberCount + 1,
            }
          : tribe
      ),
      myTribes: [
        ...state.myTribes,
        state.tribes.find((t) => t.id === tribeId)!,
      ],
    })),
  leaveTribe: (tribeId) =>
    set((state) => ({
      tribes: state.tribes.map((tribe) =>
        tribe.id === tribeId
          ? {
              ...tribe,
              isMember: false,
              memberCount: tribe.memberCount - 1,
            }
          : tribe
      ),
      myTribes: state.myTribes.filter((t) => t.id !== tribeId),
    })),
  createTribe: (tribe) =>
    set((state) => ({
      tribes: [tribe, ...state.tribes],
      myTribes: [tribe, ...state.myTribes],
    })),
}));
