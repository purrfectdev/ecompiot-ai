/**
 * Formatting Utilities
 *
 * Shared formatting helpers for UI and export.
 */

/**
 * Format currency.
 *
 * Example:
 * 12.5 -> $12.50
 */
export function formatCurrency(value: number | null) {
  if (value === null) {
    return "--";
  }

  return `$${value.toFixed(2)}`;
}

/**
 * Format percentage.
 *
 * Example:
 * 42.356 -> 42.4%
 */
export function formatPercent(value: number | null) {
  if (value === null) {
    return "--";
  }

  return `${value.toFixed(1)}%`;
}

/**
 * Format decimal number.
 *
 * Example:
 * 4.236 -> 4.2
 */
export function formatNumber(value: number | null, digits = 1) {
  if (value === null) {
    return "--";
  }

  return value.toFixed(digits);
}

/**
 * Format current value.
 */
export function formatCurrentValue(value: number | null) {
  if (value === null) {
    return "--";
  }

  return value.toLocaleString();
}

/**
 * Format range
 */
export interface FormatRangeOptions {
  /**
   * Display formatter for each value.
   *
   * Default:
   * formatNumber()
   */
  formatter?: (value: number) => string;

  /**
   * Text displayed when range is null.
   */
  emptyText?: string;

  /**
   * Separator between min and max.
   */
  separator?: string;
}

export function formatRange(
  range: {
    min: number;
    max: number;
  } | null,
  options: FormatRangeOptions = {},
) {
  if (!range) {
    return options.emptyText ?? "No data yet";
  }

  const format = options.formatter ?? formatCurrentValue;

  const separator = options.separator ?? "–";

  const min = format(range.min);

  const max = format(range.max);

  if (range.min === range.max) {
    return min;
  }

  return `${min}${separator}${max}`;
}
