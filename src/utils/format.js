export function formatEuro(n) {
  return (n || 0).toFixed(2).replace(".", ",") + " €";
}
