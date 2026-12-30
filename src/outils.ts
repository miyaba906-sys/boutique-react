export function formatPrix(prix: number): string {
  return `${prix.toLocaleString("fr-FR")} F CFA`;
}