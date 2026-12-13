"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReservation } from "./ReservationContext";

export function ReservationModal() {
  const { isModalOpen, modalVariant, closeModal } = useReservation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isModalOpen) {
      setSubmitted(false);
      if (!dialog.open && typeof dialog.showModal === "function") {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isModalOpen]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeModal();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={closeModal}
      onClick={handleBackdropClick}
      aria-labelledby="modal-standard-01-title"
      aria-describedby="modal-standard-01-desc modal-standard-01-body"
      className="bg-dark-surface-container-low text-dark-on-surface border border-dark-outline-variant rounded-none p-gutter-xl max-w-lg w-[calc(100%-2rem)] backdrop:bg-dark-scrim/80 m-auto"
    >
      <header className="flex items-start justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md mb-gutter-lg">
        <div>
          <h2
            id="modal-standard-01-title"
            className="font-headline text-headline-md text-dark-on-surface uppercase"
          >
            Reserve a Table
          </h2>
          <p
            id="modal-standard-01-desc"
            className="font-body text-body-sm text-dark-on-surface-variant mt-gutter-xs"
          >
            Evening seatings from 18:00 to 21:30 · Grand Tasting Menu.
          </p>
        </div>
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close dialog"
          className="text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </header>

      <form
        id="reservation-form"
        onSubmit={handleSubmit}
        className="flex flex-col gap-gutter-md mb-gutter-xl"
      >
        <div
          id="modal-standard-01-body"
          className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
        >
          {modalVariant === "pairing" ? (
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-dark-on-surface-variant uppercase">
                Pairing Tier
              </span>
              <select className="bg-dark-surface border border-dark-outline-variant text-dark-on-surface px-gutter-md py-gutter-sm rounded-none focus:border-dark-primary focus:outline-none">
                <option value="grand-cru">Grand Cru Flight ($185)</option>
                <option value="rare-vintage">Rare Vintage Cellar ($340)</option>
                <option value="botanical">Botanical Zero-Proof ($110)</option>
              </select>
            </label>
          ) : (
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-dark-on-surface-variant uppercase">
                Guests
              </span>
              <select className="bg-dark-surface border border-dark-outline-variant text-dark-on-surface px-gutter-md py-gutter-sm rounded-none focus:border-dark-primary focus:outline-none">
                <option value="2">2 Guests</option>
                <option value="4">4 Guests</option>
                <option value="6">6 Guests (Private Salon)</option>
              </select>
            </label>
          )}
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-dark-on-surface-variant uppercase">
              Seating
            </span>
            <select className="bg-dark-surface border border-dark-outline-variant text-dark-on-surface px-gutter-md py-gutter-sm rounded-none focus:border-dark-primary focus:outline-none">
              <option value="18:30">18:30 · First Seating</option>
              <option value="20:00">20:00 · Main Dining</option>
              <option value="21:15">21:15 · Late Tasting</option>
            </select>
          </label>
        </div>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-dark-on-surface-variant uppercase">
            Guest Name
          </span>
          <input
            type="text"
            required
            placeholder="Claire Moreau"
            className="bg-dark-surface border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-outline px-gutter-md py-gutter-sm rounded-none focus:border-dark-primary focus:outline-none"
          />
        </label>

        {submitted && (
          <p className="font-body text-body-sm text-accent">
            {modalVariant === "pairing"
              ? "Your table and cellar pairing request has been held."
              : "Your table request has been held. Our maître d' will confirm shortly."}
          </p>
        )}
      </form>

      <footer className="flex items-center justify-end gap-gutter-md pt-gutter-md border-t border-dark-outline-variant">
        <button
          type="button"
          onClick={closeModal}
          className="px-gutter-lg py-gutter-sm border border-dark-outline-variant text-dark-on-surface uppercase hover:border-dark-primary transition-colors duration-state-change"
        >
          <span className="font-label text-label-lg uppercase">Cancel</span>
        </button>
        <button
          type="submit"
          form="reservation-form"
          className="px-gutter-lg py-gutter-sm bg-dark-primary text-dark-on-primary uppercase hover:bg-accent transition-colors duration-state-change"
        >
          <span className="font-label text-label-lg uppercase">
            Confirm Request
          </span>
        </button>
      </footer>
    </dialog>
  );
}
