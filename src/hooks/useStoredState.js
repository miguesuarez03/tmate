import { useCallback, useEffect, useRef, useState } from "react";
import { useIsoLayoutEffect } from "./useIsoLayoutEffect";

/**
 * useState que se guarda en localStorage (JSON) y se recupera al volver.
 *
 * El primer render usa SIEMPRE `initial`, igual que el HTML prerenderizado
 * (en el servidor no hay localStorage): así la página se puede hidratar sin
 * desajustes. Lo guardado se aplica justo después, antes de pintar (layout
 * effect). Solo se escribe cuando el usuario cambia algo, nunca para guardar
 * los valores por defecto encima de lo que había.
 * Sin almacenamiento (modo privado estricto) funciona igual, sin recordar.
 *
 * Con `maxAgeMs`, se guarda como { value, savedAt } y lo que tenga más de esa
 * edad (o no lleve fecha) se borra al volver en vez de recuperarse.
 * @template T
 * @param {string} key
 * @param {T} initial
 * @param {(saved: any) => T} [revive]  adapta lo guardado (p. ej. mezclarlo con valores por defecto)
 * @param {{ maxAgeMs?: number }} [options]
 * @returns {[T, (next: T | ((prev: T) => T)) => void]}
 */
export function useStoredState(key, initial, revive = (saved) => saved, { maxAgeMs } = {}) {
  const [value, setValue] = useState(initial);
  const dirty = useRef(false);

  useIsoLayoutEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw == null) return;
      const parsed = JSON.parse(raw);
      if (maxAgeMs == null) {
        setValue(revive(parsed));
      } else if (readFresh(parsed, maxAgeMs, Date.now())) {
        setValue(revive(parsed.value));
      } else {
        localStorage.removeItem(key);
      }
    } catch {
      // JSON roto o sin almacenamiento: se queda con los valores por defecto.
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!dirty.current) return;
    try {
      const stored = maxAgeMs == null ? value : { value, savedAt: Date.now() };
      localStorage.setItem(key, JSON.stringify(stored));
    } catch {
      // Sin almacenamiento: no se recuerda, pero todo sigue funcionando.
    }
  }, [key, value, maxAgeMs]);

  const set = useCallback((next) => {
    dirty.current = true;
    setValue(next);
  }, []);

  return [value, set];
}

/** ¿Lo guardado con fecha ({ value, savedAt }) sigue dentro de `maxAgeMs`? */
export function readFresh(stored, maxAgeMs, now) {
  const savedAt = stored?.savedAt;
  return typeof savedAt === "number" && savedAt <= now && now - savedAt <= maxAgeMs && "value" in stored;
}
