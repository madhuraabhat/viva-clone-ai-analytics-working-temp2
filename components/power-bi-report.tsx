"use client"

import { PowerBIReportView } from "@/components/power-bi-report-view"

interface PowerBIReportProps {
  report: any
  onClose: () => void
  onToggleFavorite: () => void
  onSaveReport?: (reportConfig: any) => void
}

export function PowerBIReport({ report, onClose, onToggleFavorite, onSaveReport }: PowerBIReportProps) {
  return (
    <PowerBIReportView
      report={report}
      onClose={onClose}
      onToggleFavorite={onToggleFavorite}
      onSaveReport={onSaveReport}
    />
  )
}
