import { create } from "zustand";
import type { ChatMessage } from "@/types";

interface UIState {
  // Mobile nav
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;

  // Product modal
  activeProductId: string | null;
  openProductModal: (id: string) => void;
  closeProductModal: () => void;

  // Gallery lightbox
  lightboxIndex: number | null;
  openLightbox: (index: number) => void;
  closeLightbox: () => void;
  setLightboxIndex: (index: number) => void;

  // Chat widget
  chatOpen: boolean;
  chatOpened: boolean; // has it ever been opened (to show the greeting once)
  chatHistory: ChatMessage[];
  chatSending: boolean;
  toggleChat: (open?: boolean) => void;
  pushChatMessage: (msg: ChatMessage) => void;
  setChatSending: (sending: boolean) => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  mobileNavOpen: false,
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),

  activeProductId: null,
  openProductModal: (id) => set({ activeProductId: id }),
  closeProductModal: () => set({ activeProductId: null }),

  lightboxIndex: null,
  openLightbox: (index) => set({ lightboxIndex: index }),
  closeLightbox: () => set({ lightboxIndex: null }),
  setLightboxIndex: (index) => set({ lightboxIndex: index }),

  chatOpen: false,
  chatOpened: false,
  chatHistory: [],
  chatSending: false,
  toggleChat: (open) => {
    const next = open ?? !get().chatOpen;
    set({ chatOpen: next, chatOpened: next ? true : get().chatOpened });
  },
  pushChatMessage: (msg) => set({ chatHistory: [...get().chatHistory, msg] }),
  setChatSending: (sending) => set({ chatSending: sending }),
}));
