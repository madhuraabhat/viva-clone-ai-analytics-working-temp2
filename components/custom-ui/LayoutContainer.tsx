import React from "react";

/**
 * LayoutContainer - Provides a max-width, centered layout for page content.
 * Props:
 *   - children: React.ReactNode
 */
const LayoutContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="max-w-7xl mx-auto w-full px-4 sm:px-8">{children}</div>
);

export default LayoutContainer;
