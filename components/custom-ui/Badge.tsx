import React from "react";

/**
 * Badge - A small status label for use in cards and lists.
 * Props:
 *   - children: string (badge text)
 *   - color: string (optional, e.g. 'green', 'blue', 'gray')
 */
interface BadgeProps {
  children: React.ReactNode;
  color?: "green" | "blue" | "gray";
}

const colorMap = {
  green: "bg-green-100 text-green-700 border-green-300",
  blue: "bg-blue-100 text-blue-700 border-blue-300",
  gray: "bg-gray-100 text-gray-600 border-gray-200",
};

const Badge: React.FC<BadgeProps> = ({ children, color = "gray" }) => (
  <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${colorMap[color]}`}>{children}</span>
);

export default Badge;
