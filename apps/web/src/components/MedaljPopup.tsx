// En ruta som dyker upp när spelaren tar en medalj, var hon än är i spelet. Den visar medaljen, länkar till
// medaljens sida och försvinner av sig själv. Medaljer som fanns när sidan laddades visas inte.
import { useEffect, useRef, useState } from "react";
import { medals, type Game } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { MedaljMarke } from "./Panels.tsx";

const VISAS_MS = 9000;

export function MedaljPopup({ game }: { game?: Game }) {
  const kanda = useRef<Set<string> | null>(null);
  const [ko, setKo] = useState<{ id: string; label: string; text: string; kind: string }[]>([]);

  useEffect(() => {
    if (!game) {
      kanda.current = null;
      return;
    }
    const nu = medals(course, game.state);
    if (kanda.current === null) {
      kanda.current = new Set(nu.map((m) => m.id));
      return;
    }
    const nya = nu.filter((m) => !kanda.current!.has(m.id));
    if (nya.length === 0) return;
    for (const m of nya) kanda.current.add(m.id);
    setKo((k) => [...k, ...nya.map((m) => ({ id: m.id, label: m.label, text: m.text, kind: m.kind }))]);
  }, [game]);

  const forsta = ko[0];
  useEffect(() => {
    if (!forsta) return;
    const t = setTimeout(() => setKo((k) => k.slice(1)), VISAS_MS);
    return () => clearTimeout(t);
  }, [forsta]);

  if (!forsta) return null;
  return (
    <div className="medalj-popup" role="status" aria-live="polite">
      <MedaljMarke kind={forsta.kind} tagen />
      <div>
        <p className="kicker">Ny medalj{ko.length > 1 ? ` · ${ko.length} nya` : ""}</p>
        <p>
          <strong>{forsta.label}</strong>
        </p>
        <p className="small">{forsta.text}</p>
        <p className="row">
          <a href={`#medalj-${forsta.id}`} onClick={() => setKo((k) => k.slice(1))}>
            Läs om medaljen
          </a>
          <button className="btn link small" onClick={() => setKo((k) => k.slice(1))} aria-label="Stäng">
            Stäng
          </button>
        </p>
      </div>
    </div>
  );
}
