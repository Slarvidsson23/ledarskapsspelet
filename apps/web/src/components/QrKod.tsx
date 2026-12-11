// En QR-kod för en länk, ritad som SVG. Biblioteket laddas först när koden visas, så att det inte gör resten av
// appen tyngre.
import { useEffect, useState } from "react";

export function QrKod({ text, etikett }: { text: string; etikett: string }) {
  const [svg, setSvg] = useState<string | null>(null);
  useEffect(() => {
    let aktiv = true;
    import("qrcode")
      .then((m) => m.toString(text, { type: "svg", margin: 1, errorCorrectionLevel: "M" }))
      .then((s) => aktiv && setSvg(s))
      .catch(() => aktiv && setSvg(null));
    return () => {
      aktiv = false;
    };
  }, [text]);
  if (!svg) return null;
  // SVG:n kommer från QR-biblioteket och innehåller bara rutor, ingen text från användare.
  return <div className="qrkod" role="img" aria-label={etikett} dangerouslySetInnerHTML={{ __html: svg }} />;
}
