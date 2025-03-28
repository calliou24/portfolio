import { Languages } from "@/constants/languages";
import { create } from "zustand";

type LanguageStore = {
  language: Languages;
  handleChangeLanguage: (language: Languages) => void;
};

export const useLanguageStore = create<LanguageStore>((set) => ({
  language: Languages.EN,
  handleChangeLanguage: (language: Languages) => set({ language }),
}));
