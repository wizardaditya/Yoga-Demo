import { create } from 'zustand';

interface QuizState {
  answers: Record<number, string>;
  setAnswer: (qId: number, value: string) => void;
  reset: () => void;
}

export const useQuizStore = create<QuizState>((set) => ({
  answers: {},
  setAnswer: (qId, value) =>
    set((state) => ({
      answers: { ...state.answers, [qId]: value },
    })),
  reset: () => set({ answers: {} }),
}));
