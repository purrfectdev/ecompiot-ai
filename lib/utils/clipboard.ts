/**
 * Browser Clipboard Utilities
 *
 * Generic clipboard helpers.
 * No business logic should exist in this file.
 */

/**
 * Copy text to clipboard.
 */
export async function copyText(text: string) {
  await navigator.clipboard.writeText(text);
}
