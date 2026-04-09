import { create } from "zustand";

interface State {
  resume: string;
  job: string;
  result: string;
  setResume: (v: string) => void;
  setJob: (v: string) => void;
  setResult: (v: string) => void;
}

export const useMainStore = create<State>((set) => ({
  resume: "",
  job: "",
  result: "",
  setResume: (resume) => set({ resume }),
  setJob: (job) => set({ job }),
  setResult: (result) => set({ result })
}));