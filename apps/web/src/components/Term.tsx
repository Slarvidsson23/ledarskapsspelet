import { useId, type ReactNode } from "react";
import { ordlista } from "@ledarskapsspelet/content";

/**
 * Ett begrepp med förklaring. Förklaringen visas vid muspekaren och när begreppet får fokus med tangentbordet,
 * och skärmläsare får den som beskrivning.
 */
export function Term({ children, term }: { children: ReactNode; term?: string }) {
  const id = useId();
  const key = (term ?? (typeof children === "string" ? children : "")).toLowerCase();
  const text = ordlista[key];
  if (!text) return <>{children}</>;
  return (
    <span className="term" tabIndex={0} aria-describedby={id}>
      {children}
      <span role="tooltip" id={id} className="tip">
        {text}
      </span>
    </span>
  );
}
