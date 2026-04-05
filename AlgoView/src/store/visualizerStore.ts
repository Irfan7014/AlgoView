import { create } from 'zustand';
import { Step } from '../algorithms/types';

export type Speed = 'slow' | 'normal' | 'fast';

const SPEED_MS: Record<Speed, number> = {
  slow: 1000,
  normal: 500,
  fast: 150,
};

interface VisualizerState {
  steps: Step[];
  currentStep: number;
  isPlaying: boolean;
  speed: Speed;
  timerId: ReturnType<typeof setInterval> | null;

  // Actions
  setSteps: (steps: Step[]) => void;
  play: () => void;
  pause: () => void;
  stepForward: () => void;
  stepBack: () => void;
  reset: () => void;
  setSpeed: (speed: Speed) => void;
}

export const useVisualizerStore = create<VisualizerState>((set, get) => ({
  steps: [],
  currentStep: 0,
  isPlaying: false,
  speed: 'normal',
  timerId: null,

  setSteps: (steps) => {
    const { timerId } = get();
    if (timerId) clearInterval(timerId);
    set({ steps, currentStep: 0, isPlaying: false, timerId: null });
  },

  play: () => {
    const { steps, currentStep, speed, timerId, isPlaying } = get();
    if (isPlaying) return;
    if (currentStep >= steps.length - 1) return;

    if (timerId) clearInterval(timerId);

    const id = setInterval(() => {
      const { currentStep: cs, steps: st } = get();
      if (cs >= st.length - 1) {
        clearInterval(id);
        set({ isPlaying: false, timerId: null });
        return;
      }
      set({ currentStep: cs + 1 });
    }, SPEED_MS[speed]);

    set({ isPlaying: true, timerId: id });
  },

  pause: () => {
    const { timerId } = get();
    if (timerId) clearInterval(timerId);
    set({ isPlaying: false, timerId: null });
  },

  stepForward: () => {
    const { currentStep, steps, timerId } = get();
    if (timerId) clearInterval(timerId);
    set({
      currentStep: Math.min(currentStep + 1, steps.length - 1),
      isPlaying: false,
      timerId: null,
    });
  },

  stepBack: () => {
    const { currentStep, timerId } = get();
    if (timerId) clearInterval(timerId);
    set({
      currentStep: Math.max(currentStep - 1, 0),
      isPlaying: false,
      timerId: null,
    });
  },

  reset: () => {
    const { timerId } = get();
    if (timerId) clearInterval(timerId);
    set({ currentStep: 0, isPlaying: false, timerId: null });
  },

  setSpeed: (speed) => {
    const { isPlaying, timerId } = get();
    if (timerId) clearInterval(timerId);
    set({ speed, timerId: null });
    if (isPlaying) {
      // Restart with new speed
      set({ isPlaying: false });
      setTimeout(() => get().play(), 0);
    }
  },
}));

export { SPEED_MS };
