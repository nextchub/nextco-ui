// Logo NextCo ("next" chiaro e "co." verde su due righe, fondo nero, come nextco.it: scelta dell'utente): unico punto da cambiare per il logo dell'app.
// Solo div con stili scritti qui, così serve sia nelle pagine sia per creare le icone PNG (ImageResponse).
export const COLORI_NEXTCO = { fondo: "#000000", next: "#e8efe9", co: "#34d27b" };

export function LogoNextCo({ lato, angoli = true, scala = 1, font = "var(--font-sans)" }: {
  lato: number;
  angoli?: boolean; // false per le icone che il telefono arrotonda da sé
  scala?: number; // < 1 lascia più margine (icone "maskable" di Android)
  font?: string;
}) {
  const corpo = lato * 0.28 * scala;
  return (
    <div
      role="img" aria-label="NextCo"
      style={{
        width: lato, height: lato, flexShrink: 0, display: "flex", flexDirection: "column", justifyContent: "center",
        paddingLeft: lato * (0.5 - 0.29 * scala), paddingTop: lato * 0.04 * scala,
        textAlign: "left", background: COLORI_NEXTCO.fondo, borderRadius: angoli ? lato * 0.22 : 0,
        fontFamily: font, fontWeight: 800, fontSize: corpo, lineHeight: `${corpo * 0.68}px`, letterSpacing: -corpo / 28,
      }}
    >
      <span style={{ color: COLORI_NEXTCO.next }}>next</span>
      <span style={{ color: COLORI_NEXTCO.co }}>co.</span>
    </div>
  );
}
