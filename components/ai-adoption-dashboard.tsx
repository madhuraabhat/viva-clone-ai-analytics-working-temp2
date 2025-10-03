"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  Users,
  Brain,
  DollarSign,
  BarChart3,
  Activity,
  Download,
  Filter,
  Calendar,
  Settings,
  Bell,
  FileText,
  ArrowRight,
} from "lucide-react"
import { OverviewMetrics } from "@/components/overview-metrics"
import { AdoptionTrends } from "@/components/adoption-trends"
import { DepartmentAnalysis } from "@/components/department-analysis"
import { AIToolsBreakdown } from "@/components/ai-tools-breakdown"
import { ROIAnalysis } from "@/components/roi-analysis"
import { UsagePatterns } from "@/components/usage-patterns"
import { InsightsPanel } from "@/components/insights-panel"
import { DataTable } from "@/components/data-table"
import { ChartActionButton } from "@/components/chart-action-button"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

// Sample data for the charts
const sampleData = [
  { month: "Jan", users: 1200, tools: 25, engagement: 65, satisfaction: 4.1, roi: -47 },
  { month: "Feb", users: 1450, tools: 28, engagement: 68, satisfaction: 4.2, roi: -27 },
  { month: "Mar", users: 1680, tools: 32, engagement: 72, satisfaction: 4.3, roi: -9 },
  { month: "Apr", users: 1920, tools: 35, engagement: 75, satisfaction: 4.4, roi: 18 },
  { month: "May", users: 2240, tools: 41, engagement: 78, satisfaction: 4.5, roi: 32 },
  { month: "Jun", users: 2847, tools: 47, engagement: 82, satisfaction: 4.6, roi: 49 },
]

export function AIAdoptionDashboard() {
  const { toast } = useToast()
  const router = useRouter()
  const [timeRange, setTimeRange] = useState("6m")
  const [department, setDepartment] = useState("all")
  const [activeTab, setActiveTab] = useState("overview")

  const handleSaveChart = (chartConfig: any) => {
    toast({
      title: "Report saved",
      description: `"${chartConfig.reportName}" has been saved. View it in Reports section.`,
      action: (
        <Button variant="outline" size="sm" onClick={() => router.push("/reports")}>
          View Reports
        </Button>
      ),
    })
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Brain className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">AI Copilot Analytics</h1>
                  <p className="text-sm text-gray-500">Enterprise AI adoption insights</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-36 h-9 border-gray-200">
                  <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1m">Last 30 days</SelectItem>
                  <SelectItem value="3m">Last 3 months</SelectItem>
                  <SelectItem value="6m">Last 6 months</SelectItem>
                  <SelectItem value="1y">Last year</SelectItem>
                </SelectContent>
              </Select>
              <Select value={department} onValueChange={setDepartment}>
                <SelectTrigger className="w-40 h-9 border-gray-200">
                  <Filter className="h-4 w-4 mr-2 text-gray-400" />
                  <SelectValue placeholder="All teams" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All teams</SelectItem>
                  <SelectItem value="engineering">Engineering</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="sales">Sales</SelectItem>
                  <SelectItem value="hr">Human Resources</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm" className="h-9 border-gray-200">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-gray-50/30">
        <div className="max-w-[1400px] mx-auto p-8 space-y-8">
          {/* Hero Section */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200">
                Live data
              </Badge>
              <span className="text-sm text-gray-500">Last updated 2 minutes ago</span>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900">AI adoption overview</h2>
            <p className="text-gray-600">
              Track how your organization is leveraging AI tools and measure their impact on productivity.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex items-center space-x-4"
              onClick={() => router.push("/reports")}
            >
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Power BI Reports</h3>
                <p className="text-sm text-gray-500">Access embedded analytics reports</p>
                <div className="flex items-center mt-1">
                  <span className="text-xs text-blue-600 font-medium">View all reports</span>
                  <ArrowRight className="h-3 w-3 ml-1 text-blue-600" />
                </div>
              </div>
            </div>
            <div
              className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex items-center space-x-4"
              onClick={() => setActiveTab("tools")}
            >
              <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                <Brain className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">AI Tools</h3>
                <p className="text-sm text-gray-500">Explore AI tools usage and performance</p>
              </div>
            </div>
            <div
              className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex items-center space-x-4"
              onClick={() => setActiveTab("roi")}
            >
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">ROI Analysis</h3>
                <p className="text-sm text-gray-500">Measure the impact of AI investments</p>
              </div>
            </div>
          </div>

          {/* Overview Metrics */}
          <OverviewMetrics timeRange={timeRange} department={department} />

          {/* Main Dashboard Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
            <TabsList className="bg-gray-100/50 p-1 h-auto">
              <TabsTrigger
                value="overview"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger
                value="trends"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2"
              >
                <TrendingUp className="h-4 w-4 mr-2" />
                Usage trends
              </TabsTrigger>
              <TabsTrigger
                value="departments"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2"
              >
                <Users className="h-4 w-4 mr-2" />
                By team
              </TabsTrigger>
              <TabsTrigger
                value="tools"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2"
              >
                <Brain className="h-4 w-4 mr-2" />
                AI tools
              </TabsTrigger>
              <TabsTrigger value="roi" className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2">
                <DollarSign className="h-4 w-4 mr-2" />
                ROI impact
              </TabsTrigger>
              <TabsTrigger
                value="insights"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2"
              >
                <Activity className="h-4 w-4 mr-2" />
                Insights
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-8 mt-8">
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2 relative">
                  <AdoptionTrends timeRange={timeRange} />
                  <ChartActionButton
                    chartData={sampleData}
                    chartType="area"
                    chartTitle="AI Adoption Trends"
                    chartDescription="Growth in AI usage across your organization"
                    onSave={handleSaveChart}
                  />
                </div>
                <div className="relative">
                  <DepartmentAnalysis department={department} />
                  <ChartActionButton
                    chartData={sampleData}
                    chartType="bar"
                    chartTitle="Team Adoption"
                    chartDescription="AI usage by department"
                    onSave={handleSaveChart}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <div className="relative">
                  <AIToolsBreakdown />
                  <ChartActionButton
                    chartData={sampleData}
                    chartType="pie"
                    chartTitle="AI Tools Usage"
                    chartDescription="Most popular tools and categories"
                    onSave={handleSaveChart}
                  />
                </div>
                <div className="relative">
                  <UsagePatterns />
                  <ChartActionButton
                    chartData={sampleData}
                    chartType="line"
                    chartTitle="Usage Patterns"
                    chartDescription="When people use AI tools most"
                    onSave={handleSaveChart}
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="trends" className="space-y-8 mt-8">
              <div className="relative">
                <AdoptionTrends timeRange={timeRange} detailed={true} />
                <ChartActionButton
                  chartData={sampleData}
                  chartType="area"
                  chartTitle="AI Adoption Trends"
                  chartDescription="Detailed growth in AI usage across your organization"
                  onSave={handleSaveChart}
                />
              </div>
              <div className="relative">
                <UsagePatterns detailed={true} />
                <ChartActionButton
                  chartData={sampleData}
                  chartType="line"
                  chartTitle="Usage Patterns"
                  chartDescription="Detailed analysis of when people use AI tools most"
                  onSave={handleSaveChart}
                />
              </div>
            </TabsContent>

            <TabsContent value="departments" className="space-y-8 mt-8">
              <div className="relative">
                <DepartmentAnalysis department={department} detailed={true} />
                <ChartActionButton
                  chartData={sampleData}
                  chartType="bar"
                  chartTitle="Department Analysis"
                  chartDescription="Detailed AI adoption and usage by department"
                  onSave={handleSaveChart}
                />
              </div>
            </TabsContent>

            <TabsContent value="tools" className="space-y-8 mt-8">
              <div className="relative">
                <AIToolsBreakdown detailed={true} />
                <ChartActionButton
                  chartData={sampleData}
                  chartType="pie"
                  chartTitle="AI Tools Breakdown"
                  chartDescription="Detailed usage distribution across different AI tools and categories"
                  onSave={handleSaveChart}
                />
              </div>
            </TabsContent>

            <TabsContent value="roi" className="space-y-8 mt-8">
              <ROIAnalysis timeRange={timeRange} />
            </TabsContent>

            <TabsContent value="insights" className="space-y-8 mt-8">
              <InsightsPanel timeRange={timeRange} department={department} />
              <DataTable />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
