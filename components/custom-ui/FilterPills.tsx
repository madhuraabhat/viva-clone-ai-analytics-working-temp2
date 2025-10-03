import React from "react";

/**
 * FilterPills - A row of pill-shaped filter buttons.
 * Props:
 *   - filters: Array<{ label: string; icon?: React.ReactNode; value: string }>
 *   - active: string (the value of the active filter)
 *   - onChange: (value: string) => void
 */
interface FilterPillsProps {
  filters: Array<{ label: string; icon?: React.ReactNode; value: string }>;
  active: string;
  onChange: (value: string) => void;
}

const FilterPills: React.FC<FilterPillsProps> = ({ filters, active, onChange }) => (
  <div className="flex gap-2 mt-2">
    {filters.map((filter) => (
      <button
        key={filter.value}
        className={`flex items-center gap-1 px-3 py-1.5 rounded-full border text-sm font-medium transition
          ${active === filter.value
            ? "bg-blue-700 text-white border-blue-700 shadow"
            : "bg-white text-gray-800 border-gray-300 hover:bg-gray-100"}
        `}
        onClick={() => onChange(filter.value)}
        aria-pressed={active === filter.value}
      >
        {filter.icon && <span className="text-base">{filter.icon}</span>}
        {filter.label}
      </button>
    ))}
  </div>
);

export default FilterPills;
