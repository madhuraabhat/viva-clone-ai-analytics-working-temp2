"use client"

import React from "react"
import SidebarNav from "./custom-ui/SidebarNav"
import TopBar from "./custom-ui/TopBar"
import PageTitle from "./custom-ui/PageTitle"
import ReportsGrid from "./custom-ui/ReportsGrid"
import { PowerBIReportView } from "./power-bi-report-view"
import FilterPills from "./custom-ui/FilterPills"
import SearchBar from "./custom-ui/SearchBar"
import UserInfo from "./custom-ui/UserInfo"

interface Report {
  id: string
  name: string
  category: string
  type: string
  lastModified: string
  owner: string
  description: string
  tags: string[]
  thumbnail: string
  pages: number
  isCustom?: boolean
}

export function ReportsPage() {
  const [reports, setReports] = React.useState<any[]>([]);
  const [activeFilter, setActiveFilter] = React.useState("all");
  const [search, setSearch] = React.useState("");
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    async function fetchReports() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/reports");
        const data = await res.json();
        if (res.ok) {
          setReports(data.reports || []);
        } else {
          setError(data.error || "Failed to fetch reports.");
        }
      } catch (err: any) {
        setError(err?.toString() || "Unknown error");
      } finally {
        setLoading(false);
      }
    }
    fetchReports();
  }, []);

  const filterOptions = [
    { label: "All reports", icon: <span className="text-lg">⬛</span>, value: "all" },
    // You can add more filters if you add owner/status fields to your DB
  ];

  const [selectedReport, setSelectedReport] = React.useState<any | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f6fafd] to-[#f3f5fa]">
      <TopBar />
      <div className="flex min-h-screen">
        <SidebarNav />
        <main className="flex-1 px-8 py-8">
          {!selectedReport && (
            <div className="mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <PageTitle
                    title="Reports"
                    description="A centralized collection of reports from your organization."
                  />
                </div>
                <div className="mt-3 sm:mt-0">
                  <UserInfo name="Bruno Zhao" avatarUrl="https://randomuser.me/api/portraits/men/32.jpg" />
                </div>
              </div>
              <div className="mt-4 mb-6 flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-2">
                  <div className="flex-1">
                    <FilterPills
                      filters={filterOptions}
                      active={activeFilter}
                      onChange={setActiveFilter}
                    />
                  </div>
                  <div className="w-full sm:w-auto sm:ml-auto">
                    <SearchBar value={search} onChange={setSearch} />
                  </div>
                </div>
              </div>
            </div>
          )}
          {loading && <div className="text-gray-500">Loading reports...</div>}
          {error && <div className="text-red-500 mb-4">{error}</div>}
          {!selectedReport && !loading && !error ? (
            <ReportsGrid
              reports={reports.filter((report) =>
                report.title?.toLowerCase().includes(search.toLowerCase())
              ).map((report) => ({
                id: report.id,
                name: report.title,
                description: report.description,
                updated: report.created_at ? new Date(report.created_at).toLocaleString() : '',
                owner: report.author || '',
                badge: '',
              }))}
              onViewReport={(reportId) => {
                const report = reports.find((r) => r.id === reportId);
                setSelectedReport(report || null);
              }}
            />
          ) : null}
          {selectedReport && (
            <div>
              <button
                className="mb-4 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-900 hover:bg-gray-50 transition"
                onClick={() => setSelectedReport(null)}
              >
                ← Back to Reports
              </button>
              <PowerBIReportView
                reportId={selectedReport.id}
                reportName={selectedReport.title}
                onSaveReport={(newReport) => {
                  setReports((prev) => [
                    ...prev,
                    {
                      ...newReport,
                      owner: newReport.author || '',
                      badge: '',
                    },
                  ]);
                  setSelectedReport(null);
                }}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
