// lib/hooks/useModal.ts
import { create } from "zustand";
import React from "react";

// Tipos exportados
export type ModalType = "calendly" | "service" | "project" | "contact";

export interface ModalData {
  title?: string;
  description?: string;
  content?: React.ReactNode;
  serviceType?: 'ai-consulting' | 'creator-coaching' | 'speaker';
  image?: string;
  features?: string[];
}

type ModalStore = {
  isOpen: boolean;
  type: ModalType | null;
  data: ModalData | null;
  openModal: (type: ModalType, data?: ModalData) => void;
  closeModal: () => void;
  openCalendly: () => void;
};

// Manejo de SSR
const isSSR = typeof window === "undefined";

const handleSSR = (callback: Function) => {
  if (isSSR) return;
  callback();
};

// Store principal
export const useModal = create<ModalStore>((set) => ({
  isOpen: false,
  type: null,
  data: null,
  openModal: (type, data) => handleSSR(() => {
    set({ 
      isOpen: true, 
      type, 
      data: data || null 
    });
  }),
  closeModal: () => handleSSR(() => {
    set({ 
      isOpen: false, 
      type: null, 
      data: null 
    });
  }),
  openCalendly: () => handleSSR(() => {
    set({ 
      isOpen: true, 
      type: "calendly", 
      data: {
        title: "Agenda una Consulta",
        description: "Selecciona el horario que mejor te convenga",
        content: null
      }
    });
  })
}));

// Hook personalizado para mejor manejo de tipos y acciones
export function useModalActions() {
  const store = useModal();
  
  return {
    openModal: store.openModal,
    closeModal: store.closeModal,
    openCalendly: store.openCalendly,
    isOpen: store.isOpen,
    type: store.type,
    data: store.data
  };
}

// Hook para obtener el estado actual del modal
export function useModalState() {
  const store = useModal();
  return {
    isOpen: store.isOpen,
    type: store.type,
    data: store.data
  };
}

// Selector para acceder directamente al store desde fuera de React
export const getModalState = () => useModal.getState();