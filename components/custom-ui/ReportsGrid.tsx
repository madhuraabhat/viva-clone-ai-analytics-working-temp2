import React from "react";
import ReportCard from "./ReportCard";

/**
 * ReportsGrid - Displays a responsive grid of ReportCard components.
 * Props:
 *   - reports: Array<{ id: string, name: string, description: string, updated: string, owner: string, badge?: string }>
 *   - onViewReport: function (optional, called with report id when a card is clicked)
 */
interface ReportsGridProps {
  reports: Array<{
    id: string;
    name: string;
    description: string;
    updated: string;
    owner: string;
    badge?: string;
  }>;
  onViewReport?: (id: string) => void;
}

const ReportsGrid: React.FC<ReportsGridProps> = ({ reports, onViewReport }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
    {reports.map((report) => (
      <ReportCard
        key={report.id}
        id={report.id}
        icon="📊"
        title={report.name}
        subtitle={`Viva Insights • Updated ${report.updated}`}
        description={report.description}
        badge={report.badge}
        onView={onViewReport}
      />
    ))}
  </div>
);

export default ReportsGrid;
