import React from "react";
import SidebarNav from "@/components/custom-ui/SidebarNav";
import { Badge } from "@/components/ui/badge";

// Placeholder for top right user/profile bar
const TopBar = () => (
  <div className="flex items-center gap-4">
    <span className="text-sm text-gray-600">Partition: Global Partition</span>
    <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User" className="w-8 h-8 rounded-full" />
  </div>
);

const TabNav = () => (
  <div className="flex gap-6 border-b border-gray-200 mt-2">
    {['Readiness', 'Adoption', 'Impact', 'Learning'].map(tab => (
      <button key={tab} className="py-2 px-1 text-sm font-medium border-b-2 border-transparent hover:border-blue-600 hover:text-blue-700 transition-colors focus:outline-none">
        {tab}
      </button>
    ))}
  </div>
);

const CopilotSummary = () => (
  <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col md:flex-row gap-6 mb-6">
    {/* Left: Donut chart placeholder */}
    <div className="flex-1 flex flex-col items-center justify-center">
      <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center text-3xl font-bold text-blue-700">64%</div>
      <div className="mt-2 text-gray-700 font-medium">Copilot adoption rate</div>
    </div>
    {/* Right: Activation steps */}
    <div className="flex-1">
      <div className="font-semibold mb-2">Copilot activation steps</div>
      <div className="space-y-2">
        <div className="flex justify-between text-sm"><span>Total Microsoft 365 licenses</span><span>7,250</span></div>
        <div className="w-full h-2 bg-gray-200 rounded mb-1"><div className="h-2 bg-blue-200 rounded" style={{width: '100%'}} /></div>
        <div className="flex justify-between text-sm"><span>Total Copilot licenses</span><span>4,660</span></div>
        <div className="w-full h-2 bg-blue-100 rounded mb-1"><div className="h-2 bg-blue-400 rounded" style={{width: '64%'}} /></div>
        <div className="flex justify-between text-sm"><span>Copilot licenses assigned</span><span>2,518</span></div>
        <div className="w-full h-2 bg-blue-100 rounded mb-1"><div className="h-2 bg-blue-500 rounded" style={{width: '34%'}} /></div>
        <div className="flex justify-between text-sm"><span>Active Copilot users</span><span>2,267</span></div>
        <div className="w-full h-2 bg-blue-100 rounded"><div className="h-2 bg-blue-600 rounded" style={{width: '31%'}} /></div>
      </div>
    </div>
  </div>
);

const InfoCards = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
    {[
      {
        title: 'Meetings',
        value: '38,568',
        desc: "Teams meeting users",
        research: "It's 3.8x times faster to summarize a meeting with Copilot than without Copilot."
      },
      {
        title: 'Emails',
        value: '37,246',
        desc: "Outlook email users",
        research: "64% of Outlook users say Copilot allows them to spend less time processing email."
      },
      {
        title: 'Teams chat',
        value: '33,544',
        desc: "Teams chat users",
        research: "86% of Copilot users say it's easier to catch up on what they missed in Teams."
      },
      {
        title: 'Documents',
        value: '37,314',
        desc: "Office app users",
        research: "It's 1.7x faster to write a blog post with Copilot than without Copilot."
      },
      {
        title: 'Copilot chat',
        value: '31,256',
        desc: "Copilot chat (web) users",
        research: "It's 27% faster to search for information with Copilot than without Copilot."
      },
    ].map(card => (
      <div key={card.title} className="bg-white rounded-xl shadow-sm p-5 flex flex-col gap-2">
        <div className="font-semibold text-gray-900">{card.title}</div>
        <div className="text-2xl font-bold text-blue-700">{card.value}</div>
        <div className="text-xs text-gray-500">{card.desc}</div>
        <div className="mt-2 text-xs text-gray-700"><span className="font-semibold">What the research says</span> <br/>{card.research}</div>
      </div>
    ))}
  </div>
);

export default function CopilotDashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f6fafd] to-[#f3f5fa] flex">
      <SidebarNav />
      <div className="flex-1 flex flex-col">
        <div className="px-8 pt-6 pb-2 flex items-center justify-between border-b border-gray-200 bg-white">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Microsoft 365 Copilot dashboard</h1>
            <div className="text-gray-600 text-sm mt-1">View as <span className="font-semibold">Delegate of Aadi Kapoor</span></div>
          </div>
          <TopBar />
        </div>
        <div className="px-8 pt-2 bg-white border-b border-gray-100">
          <TabNav />
        </div>
        <div className="px-8 py-8 flex-1 bg-gradient-to-br from-[#f6fafd] to-[#f3f5fa]">
          <div className="mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="text-lg font-semibold text-gray-900">Activate Microsoft 365 Copilot for your organization</div>
              <div className="text-sm text-gray-500">Time period: <span className="font-semibold">Mar 31 - Apr 27</span></div>
            </div>
            <div className="text-sm text-gray-600 mt-1">Anyone with an eligible Microsoft 365 license can be assigned a Copilot license.</div>
          </div>
          <CopilotSummary />
          <div className="mb-8">
            <div className="font-semibold text-gray-900 mb-2">How Copilot can transform your work <span className="font-normal text-blue-700 text-xs ml-2 cursor-pointer">Read the research</span></div>
            <div className="text-sm text-gray-600 mb-4">Assess how Copilot can bring value to Microsoft 365 app users in your organization.</div>
            <InfoCards />
          </div>
        </div>
      </div>
    </div>
  );
} 