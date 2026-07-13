/**
 * Export Project Intelligence as JSON
 */

import type { ProjectExport } from "./export-report";

import { buildExportFilename } from "../utils/filename";

export function downloadProjectJson(report: ProjectExport) {
  const json = JSON.stringify(report, null, 2);

  const blob = new Blob([json], {
    type: "application/json;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = buildExportFilename(report.overview.project.name, "json");

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
