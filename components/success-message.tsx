"use client";

import { useEffect } from "react";
import { CheckCircle, X } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
  /** defaults to true so existing usages keep working */
  open?: boolean;
}

/**
 * "Thank you" / success POPUP.
 * Previously this rendered inline inside the form panel, so it was easy to
 * miss (and on some forms nothing showed at all). It is now a centred modal
 * with a dark overlay and a zoom-in animation, so it is always seen.
 */
export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
  open = true,
}: SuccessMessageProps) {
  // close with Escape + stop the page scrolling behind the popup
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onContinue();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onContinue]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-title"
      onClick={onContinue}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl animate-in zoom-in-95 fade-in duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onContinue}
          aria-label="Close"
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-700"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-12 w-12 text-green-500" />
          </div>
        </div>

        <h2 id="success-title" className="mb-3 text-2xl font-semibold text-[#00418d]">
          {title}
        </h2>
        <p className="mx-auto mb-8 max-w-sm text-gray-600">{message}</p>

        <button
          type="button"
          onClick={onContinue}
          className="rounded-md bg-[#f73e5d] px-10 py-3 font-medium text-white transition hover:opacity-90"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
