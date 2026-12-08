const idrFormatter = new Intl.NumberFormat("id-ID", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/**
 * Format integer Rupiah ke bentuk standar Modelicious, misal Rp20.000
 */
export function formatRupiah(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `Rp${idrFormatter.format(safe)}`;
}
