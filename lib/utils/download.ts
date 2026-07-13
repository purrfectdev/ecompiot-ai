/**
 * Browser Download Utilities
 *
 * Generic browser download helpers.
 * No business logic should exist in this file.
 */

import type { ProjectExport } from "@/lib/export/export-report";

import { buildExportFilename } from "./filename";

/**
 * Download any Blob.
 */
export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = filename;

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

/**
 * Download any JSON object.
 */
export function downloadJson(data: unknown, filename: string) {
  const json = JSON.stringify(data, null, 2);

  const blob = new Blob([json], {
    type: "application/json;charset=utf-8",
  });

  downloadBlob(blob, filename);
}

/**
 * Download plain text.
 */
export function downloadText(text: string, filename: string) {
  const blob = new Blob([text], {
    type: "text/plain;charset=utf-8",
  });

  downloadBlob(blob, filename);
}

/**
 * Export Product Intelligence Report as JSON.
 *
 * Business wrapper for Module1.
 */
export function downloadProjectJson(report: ProjectExport) {
  downloadJson(
    report,
    buildExportFilename(report.overview.project.name, "json"),
  );
}
