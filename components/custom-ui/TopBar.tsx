import React from "react";

/**
 * TopBar - The top navigation bar for the app.
 * Includes app name, partition dropdown, help/user icons, and user avatar.
 */
const TopBar = () => (
  <header className="w-full h-12 bg-black flex items-center justify-between px-6 shadow z-10">
    <div className="flex items-center gap-4">
      <span className="text-white font-semibold text-lg tracking-tight">Microsoft Viva Insights</span>
    </div>
    <div className="flex items-center gap-6">
      {/* Partition dropdown */}
      <div className="flex items-center gap-1 text-white text-sm bg-black/30 px-3 py-1 rounded cursor-pointer border border-white/10">
        <span>Partition:</span>
        <span className="font-medium">Global Partition</span>
        <span className="ml-1">▼</span>
      </div>
      {/* Icons */}
      <button className="text-white hover:text-blue-300 text-lg" aria-label="Help">
        ?
      </button>
      <button className="text-white hover:text-blue-300 text-lg" aria-label="Settings">
        ⚙️
      </button>
      {/* User avatar */}
      <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center overflow-hidden">
        <span className="text-gray-700 font-bold">MJ</span>
      </div>
    </div>
  </header>
);

export default TopBar;
