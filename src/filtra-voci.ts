// Ricerca nel menù laterale: senza maiuscole né accenti
const pulisci = (testo: string) => testo.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

export function filtraVoci<V extends { nome: string }>(voci: V[], testo: string): V[] {
  const cerca = pulisci(testo);
  return voci.filter((v) => pulisci(v.nome).includes(cerca));
}
