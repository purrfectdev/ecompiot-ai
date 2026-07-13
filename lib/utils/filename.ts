/**
 * Build a safe export file name.
 */

export function buildExportFilename(
  projectName: string,
  suffix = "report",
  extension = "json",
) {
  const safeName = projectName
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-_]/g, "");

  return `${safeName}-${suffix}.${extension}`;
}
