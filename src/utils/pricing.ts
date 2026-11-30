/**
 * Format a numeric amount in Nigerian Naira.
 */
export function formatNairaPrice(price: number): string {
  return `₦${price.toLocaleString()}`;
}

function parseNumericPrice(label?: string): number | null {
  if (!label) return null;
  const cleaned = label.replace(/[^0-9.]/g, '');
  if (!cleaned) return null;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

/**
 * Return the pre-discount original price string only when it is strictly greater
 * than the active selling price.
 */
export function getDisplayOriginalPrice(
  currentPrice: number,
  originalPrice?: number,
  originalPriceLabel?: string,
  currentPriceLabel?: string
): string | null {
  const numericOriginal =
    originalPrice != null && Number.isFinite(originalPrice) && originalPrice > 0
      ? originalPrice
      : parseNumericPrice(originalPriceLabel);

  if (numericOriginal != null) {
    if (numericOriginal <= currentPrice) return null;
    return originalPriceLabel?.trim() || formatNairaPrice(numericOriginal);
  }

  if (!originalPriceLabel?.trim()) return null;
  const normalizedOriginal = originalPriceLabel.replace(/\s+/g, '');
  const normalizedCurrent = (currentPriceLabel || formatNairaPrice(currentPrice)).replace(/\s+/g, '');
  return normalizedOriginal === normalizedCurrent ? null : originalPriceLabel;
}
