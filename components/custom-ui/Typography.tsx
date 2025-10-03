import React from "react";

/**
 * Typography - Reusable text styles for headings and body text.
 * Exports:
 *   - H1: Large bold heading
 *   - H2: Medium heading
 *   - Body: Standard body text
 */
export const H1: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h1 className="text-3xl font-bold text-gray-900 mb-2">{children}</h1>
);

export const H2: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-xl font-semibold text-gray-800 mb-1">{children}</h2>
);

export const Body: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-base text-gray-700">{children}</p>
);
