export type Utente = {
  nome: string;
  ruolo?: string;
  esci?: () => void | Promise<void>; // senza, "Esci" non compare
};
