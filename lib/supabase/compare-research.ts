import { getProductResearchReport } from "./get-research";

export async function compareProductResearchReports(
  baseReportId: string,
  currentReportId: string,
) {
  const [baseReport, currentReport] = await Promise.all([
    getProductResearchReport(baseReportId),
    getProductResearchReport(currentReportId),
  ]);

  if (baseReport.project_id !== currentReport.project_id) {
    throw new Error("Reports must belong to the same project.");
  }

  return {
    baseReport,
    currentReport,
  };
}
