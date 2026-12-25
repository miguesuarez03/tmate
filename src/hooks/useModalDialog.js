import { useEffect, useRef } from "react";

const FOCUSABLES =
  'button:not([disabled]), select:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]):not([tabindex="-1"]), a[href]';

/**
 * Teclado de una ventana modal: al abrir lleva el foco dentro, Escape cierra,
 * Tab no sale de la ventana y la página de detrás no hace scroll. Al cerrar,
 * el foco vuelve a donde estaba. La ventana pone role="dialog", aria-modal y
 * su nombre.
 *
 * @param {boolean} open
 * @param {{ panelRef: import('react').RefObject<HTMLElement>, initialFocusRef: import('react').RefObject<HTMLElement>, onClose: () => void }} options
 */
export function useModalDialog(open, { panelRef, initialFocusRef, onClose }) {
  // Siempre la última función, sin volver a montar el efecto (movería el foco).
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return undefined;
    const returnFocus = document.activeElement;
    const focusTimer = setTimeout(() => initialFocusRef.current?.focus(), 30);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll(FOCUSABLES);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      returnFocus?.focus?.();
    };
  }, [open, panelRef, initialFocusRef]);
}
