"use client";

import React, { createContext, useContext, useState } from "react";

export type ReservationVariant = "standard" | "pairing";

interface ReservationContextValue {
  isModalOpen: boolean;
  modalVariant: ReservationVariant;
  isDrawerOpen: boolean;
  openModal: (variant?: ReservationVariant) => void;
  closeModal: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const ReservationContext = createContext<ReservationContextValue | null>(null);

export function ReservationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalVariant, setModalVariant] =
    useState<ReservationVariant>("standard");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openModal = (variant: ReservationVariant = "standard") => {
    setIsDrawerOpen(false);
    setModalVariant(variant);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);
  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  return (
    <ReservationContext.Provider
      value={{
        isModalOpen,
        modalVariant,
        isDrawerOpen,
        openModal,
        closeModal,
        openDrawer,
        closeDrawer,
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservation() {
  const ctx = useContext(ReservationContext);
  if (!ctx) {
    throw new Error("useReservation must be used within ReservationProvider");
  }
  return ctx;
}
