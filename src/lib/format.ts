export function formatBOV(amount: number) {
  // Bolivia (BOB). Ajusta si necesitas decimal distinto.
  return new Intl.NumberFormat("es-BO", {
    style: "currency",
    currency: "BOB",
    minimumFractionDigits: 2,
  }).format(amount);
}
