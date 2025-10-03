'use client';
import React from "react";
import { usePathname } from "next/navigation";

/**
 * SidebarNav - The main sidebar navigation for the app.
 * Includes navigation links, section headings, and icons.
 */
const navSections = [
  {
    heading: "",
    items: [
      { label: "Copilot dashboard", icon: "💠", href: "/" },
      { label: "Reports", icon: "📄", href: "/reports" },
    ],
  },
  {
    heading: "",
    items: [
      { label: "Advanced analysis", icon: "📊", href: "#" },
      { label: "Admin", icon: "⚙️", href: "#" },
    ],
  },
  {
    heading: "ANALYSIS",
    items: [
      { label: "AI Insights", icon: "🤖", href: "/ai-insights" },
      { label: "Create analysis", icon: "➕", href: "#" },
      { label: "Analysis results", icon: "📈", href: "#" },
      { label: "Publish reports", icon: "📤", href: "#" },
    ],
  },
  {
    heading: "ANALYSIS SETUP",
    items: [
      { label: "Metric rules", icon: "📏", href: "#" },
      { label: "Metric library", icon: "📚", href: "#" },
      { label: "Data quality", icon: "✅", href: "#" },
      { label: "Data hub", icon: "🗄️", href: "#" },
      { label: "Organization data", icon: "🏢", href: "#" },
      { label: "Business data", icon: "💼", href: "#" },
      { label: "Survey data", icon: "📝", href: "#" },
    ],
  },
  {
    heading: "SETTINGS",
    items: [],
  },
];

const SidebarNav = () => {
  const pathname = usePathname();
  return (
    <aside className="w-64 bg-white border-r min-h-screen flex flex-col py-4 px-2">
      <div className="mb-6 px-2">
        <span className="font-bold text-lg tracking-tight">Microsoft Viva Insights</span>
      </div>
      <nav className="flex-1 space-y-6">
        {navSections.map((section, idx) => (
          <div key={idx} className="space-y-1">
            {section.heading && (
              <div className="text-xs text-gray-400 font-semibold px-2 pt-4 pb-1">{section.heading}</div>
            )}
            {section.items.map((item) => {
              const isActive = item.href !== "#" && (pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href)));
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                    ${isActive ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-100"}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                  {isActive && <span className="ml-auto w-2 h-2 rounded-full bg-blue-600" />}
                </a>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default SidebarNav;
