/** Longueurs maximales, partagées par le formulaire et la validation serveur. */
export const WITHDRAWAL_LIMITS = { name: 120, email: 180, items: 200 };

export type WithdrawalField = "name" | "email" | "date" | "items";
export type Withdrawal = Record<WithdrawalField, string>;

/** Renvoie les champs refusés. Rien n'est tronqué : une déclaration doit partir telle qu'écrite. */
export function validateWithdrawal({ name, email, date, items }: Withdrawal): WithdrawalField[] {
  const errors: WithdrawalField[] = [];
  if (name.length < 2 || name.length > WITHDRAWAL_LIMITS.name) errors.push("name");
  // Les séparateurs d'adresses sont refusés : l'accusé ne part qu'à un seul destinataire.
  if (email.length > WITHDRAWAL_LIMITS.email || !/^[^\s@,;:<>()[\]"\\]+@[^\s@,;:<>()[\]"\\]+\.[^\s@,;:<>()[\]"\\]+$/.test(email)) errors.push("email");
  if (!isPastDate(date)) errors.push("date");
  if (!items || items.length > WITHDRAWAL_LIMITS.items) errors.push("items");
  return errors;
}

function isPastDate(value: string) {
  if (!/^20\d{2}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  // Le 31 février devient le 3 mars : on compare avec la valeur reçue.
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return false;
  // « Aujourd'hui » dans le fuseau le plus en avance (UTC+14), pour ne bloquer personne.
  return value <= new Date(Date.now() + 14 * 60 * 60 * 1000).toISOString().slice(0, 10);
}
