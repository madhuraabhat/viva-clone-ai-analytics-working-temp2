import React from "react";

/**
 * SearchBar - A search input for filtering reports by name.
 * Props:
 *   - value: string
 *   - onChange: (value: string) => void
 *   - placeholder: string (optional)
 */
interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, placeholder = "Search report by name..." }) => (
  <div className="w-full max-w-xs">
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200 text-base"
    />
  </div>
);

export default SearchBar;
