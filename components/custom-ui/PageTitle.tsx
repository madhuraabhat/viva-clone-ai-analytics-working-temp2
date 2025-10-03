import React from "react";

/**
 * PageTitle - Displays the main page title and description.
 * Props:
 *   - title: string (main heading)
 *   - description: string (subheading/description)
 */
interface PageTitleProps {
  title: string;
  description?: string;
}

const PageTitle: React.FC<PageTitleProps> = ({ title, description }) => (
  <div className="mb-6 mt-2">
    <h1 className="text-3xl font-bold text-gray-900 mb-1">{title}</h1>
    {description && <p className="text-gray-600 text-base max-w-2xl">{description}</p>}
  </div>
);

export default PageTitle;
