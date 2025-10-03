import React from "react";

/**
 * ReportCard - Displays a single report card with icon, title, subtitle, description, badge, and button.
 * Props:
 *   - id: string (unique report id)
 *   - icon: string (emoji or image src)
 *   - title: string
 *   - subtitle: string (e.g. 'Viva Insights • Updated 4 hours ago')
 *   - description: string
 *   - badge: string (optional, e.g. 'New', 'Shared')
 *   - onView: function (optional, called with id when 'View report' is clicked)
 */
interface ReportCardProps {
  id: string;
  icon?: string;
  title: string;
  subtitle: string;
  description: string;
  badge?: string;
  onView?: (id: string) => void;
}

const badgeColors: Record<string, string> = {
  New: "bg-green-100 text-green-700 border-green-300",
  Shared: "bg-blue-100 text-blue-700 border-blue-300",
};

const ReportCard: React.FC<ReportCardProps> = ({ id, icon = "📊", title, subtitle, description, badge, onView }) => (
  <div className="bg-white rounded-xl shadow border border-gray-200 p-6 flex flex-col min-h-[220px] relative">
    {/* Icon */}
    <div className="absolute -top-6 left-6 w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-3xl shadow border border-blue-100">
      {icon}
    </div>
    {/* Badge */}
    {badge && (
      <span className={`absolute top-4 right-4 px-2 py-0.5 rounded text-xs font-semibold border ${badgeColors[badge] || "bg-gray-100 text-gray-600 border-gray-200"}`}>
        {badge}
      </span>
    )}
    {/* Title */}
    <h2 className="mt-8 mb-1 text-lg font-semibold text-gray-900 line-clamp-2">{title}</h2>
    {/* Subtitle */}
    <div className="text-xs text-gray-500 mb-2">{subtitle}</div>
    {/* Description */}
    <div className="text-sm text-gray-600 flex-1 mb-4 line-clamp-3">{description}</div>
    {/* Button */}
    <button
      onClick={() => onView && onView(id)}
      className="mt-auto px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-900 hover:bg-gray-50 transition"
    >
      View report
    </button>
  </div>
);

export default ReportCard;
