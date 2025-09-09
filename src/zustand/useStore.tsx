import { create } from "zustand";

type Message = {
  role: "user" | "assistant";
  text: string;
};

type Store = {
  fileName: string;
  importedData: Record<string, string | number>[];
  embeddings: number[][];
  messages: Message[];
  setFileName: (file: string) => void;
  setImportedData: (data: Record<string, string | number>[]) => void;
  setEmbeddings: (embeddings: number[][]) => void;
  setMessages: (message: Message) => void;
};

export const useStore = create<Store>()((set) => ({
  fileName: "",
  importedData: [],
  embeddings: [],
  messages: [
    { role: "assistant", text: "Hey! How can I help you?" },
  ],
  setFileName: (file) => set({ fileName: file }),
  setImportedData: (data) => set({ importedData: data }),
  setEmbeddings: (embeddings) => set({ embeddings }),
  setMessages: (message) =>
    set((state) => ({
      messages: [...state.messages, message],
    })),
}));
