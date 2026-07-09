/**
 * Shared formatting utilities.
 */

export function formatCurrency(value: number | null) {
  if (value === null) {
    return "--";
  }

  return `$${value.toFixed(2)}`;
}

export function formatPercent(value: number | null) {
  if (value === null) {
    return "--";
  }

  return `${value.toFixed(1)}%`;
}

export function formatNumber(value: number | null, digits = 1) {
  if (value === null) {
    return "--";
  }

  return value.toFixed(digits);
}
