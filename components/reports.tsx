"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts"
import {
  Search,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  Share,
  Download,
  LayoutDashboard,
  User,
  Users,
  Settings,
  Star,
  StarOff,
  Copy,
  Crown,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChartCustomizer } from "@/components/chart-customizer"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

// Sample data for new reports
const sampleData = [
  { month: "Jan", users: 1200, tools: 25, engagement: 65, satisfaction: 4.1, roi: -47 },
  { month: "Feb", users: 1450, tools: 28, engagement: 68, satisfaction: 4.2, roi: -27 },
  { month: "Mar", users: 1680, tools: 32, engagement: 72, satisfaction: 4.3, roi: -9 },
  { month: "Apr", users: 1920, tools: 35, engagement: 75, satisfaction: 4.4, roi: 18 },
  { month: "May", users: 2240, tools: 41, engagement: 78, satisfaction: 4.5, roi: 32 },
  { month: "Jun", users: 2847, tools: 47, engagement: 82, satisfaction: 4.6, roi: 49 },
]

interface ReportsProps {
  allReports: any[]
  myReports: any[]
  sharedReports: any[]
  pregeneratedReports: any[]
  onUpdateReport: (reportId: string, updatedReport: any) => void
  onDeleteReport: (reportId: string) => void
  onToggleFavorite: (reportId: string, category: string) => void
  onSaveNewReport: (chartConfig: any) => void
}

export function Reports({
  allReports,
  myReports,
  sharedReports,
  pregeneratedReports,
  onUpdateReport,
  onDeleteReport,
  onToggleFavorite,
  onSaveNewReport,
}: ReportsProps) {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false)
  const [selectedReport, setSelectedReport] = useState<any>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [reportToDelete, setReportToDelete] = useState<string | null>(null)

  // Get favorite reports from all categories
  const favoriteReports = allReports.filter((report) => report.favorite)

  const getFilteredReports = () => {
    let reports: any[] = []

    switch (activeTab) {
      case "all":
        reports = allReports
        break
      case "my":
        reports = myReports
        break
      case "shared":
        reports = sharedReports
        break
      case "pregenerated":
        reports = pregeneratedReports
        break
      case "favorites":
        reports = favoriteReports
        break
      default:
        reports = allReports
    }

    return reports.filter((report) => {
      const matchesSearch =
        report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.description.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesSearch
    })
  }

  const filteredReports = getFilteredReports()

  const handleCreateReport = () => {
    setSelectedReport(null)
    setIsCustomizerOpen(true)
  }

  const handleEditReport = (report: any) => {
    setSelectedReport(report)
    setIsCustomizerOpen(true)
  }

  const handleSaveReport = (chartConfig: any) => {
    if (selectedReport) {
      // Edit existing report
      onUpdateReport(selectedReport.id, chartConfig)
      toast({
        title: "Report updated",
        description: `"${chartConfig.reportName}" has been updated`,
      })
    } else {
      // Create new report
      onSaveNewReport(chartConfig)
    }
    setIsCustomizerOpen(false)
    setSelectedReport(null)
  }

  const handleDeleteReport = (id: string) => {
    setReportToDelete(id)
    setDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (reportToDelete) {
      onDeleteReport(reportToDelete)
      toast({
        title: "Report deleted",
        description: "The report has been removed from Reports",
      })
      setDeleteDialogOpen(false)
      setReportToDelete(null)
    }
  }

  const handleDuplicateReport = (report: any) => {
    const duplicatedReport = {
      ...report,
      id: `my-report-${Date.now()}`,
      name: `${report.name} (Copy)`,
      createdAt: new Date().toISOString().split("T")[0],
      owner: "current-user",
      category: "my",
      favorite: false,
    }

    onSaveNewReport(duplicatedReport)
    toast({
      title: "Report duplicated",
      description: `"${duplicatedReport.name}" has been added to your reports`,
    })
  }

  const renderChart = (report: any) => {
    const chartConfig = {
      [report.options.selectedDataFields[0]]: {
        label: report.options.selectedDataFields[0],
        color: report.options.colors.primary,
      },
      [report.options.selectedDataFields[1]]: {
        label: report.options.selectedDataFields[1],
        color: report.options.colors.secondary,
      },
    }

    switch (report.type) {
      case "bar":
        return (
          <ChartContainer config={chartConfig} className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={report.data} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                {report.options.showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />}
                <XAxis
                  dataKey="month"
                  angle={-45}
                  textAnchor="end"
                  height={60}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                {report.options.selectedDataFields.map((field: string, index: number) => (
                  <Bar
                    key={field}
                    dataKey={field}
                    fill={index === 0 ? report.options.colors.primary : report.options.colors.secondary}
                    radius={[4, 4, 0, 0]}
                  />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        )
      case "line":
        return (
          <ChartContainer config={chartConfig} className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={report.data} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                {report.options.showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />}
                <XAxis
                  dataKey="month"
                  angle={-45}
                  textAnchor="end"
                  height={60}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                {report.options.selectedDataFields.map((field: string, index: number) => (
                  <Line
                    key={field}
                    type="monotone"
                    dataKey={field}
                    stroke={index === 0 ? report.options.colors.primary : report.options.colors.secondary}
                    strokeWidth={2}
                    dot={{
                      fill: index === 0 ? report.options.colors.primary : report.options.colors.secondary,
                      r: 4,
                    }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        )
      case "area":
        return (
          <ChartContainer config={chartConfig} className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={report.data} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                <defs>
                  {report.options.selectedDataFields.map((field: string, index: number) => (
                    <linearGradient key={field} id={`gradient-${report.id}-${field}`} x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor={index === 0 ? report.options.colors.primary : report.options.colors.secondary}
                        stopOpacity={0.1}
                      />
                      <stop
                        offset="95%"
                        stopColor={index === 0 ? report.options.colors.primary : report.options.colors.secondary}
                        stopOpacity={0}
                      />
                    </linearGradient>
                  ))}
                </defs>
                {report.options.showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />}
                <XAxis
                  dataKey="month"
                  angle={-45}
                  textAnchor="end"
                  height={60}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                {report.options.selectedDataFields.map((field: string, index: number) => (
                  <Area
                    key={field}
                    type="monotone"
                    dataKey={field}
                    stroke={index === 0 ? report.options.colors.primary : report.options.colors.secondary}
                    strokeWidth={2}
                    fill={`url(#gradient-${report.id}-${field})`}
                  />
                ))}
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        )
      case "pie":
        return (
          <ChartContainer config={chartConfig} className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={report.data}
                  cx="50%"
                  cy="50%"
                  outerRadius={70}
                  dataKey={report.options.selectedDataFields[0]}
                  label={({ name, percent }) => `${name || report.data[0].month} ${(percent * 100).toFixed(0)}%`}
                >
                  {report.data.map((entry: any, index: number) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={index % 2 === 0 ? report.options.colors.primary : report.options.colors.secondary}
                    />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        )
      default:
        return null
    }
  }

  const getReportIcon = (category: string) => {
    switch (category) {
      case "my":
        return <User className="h-3 w-3" />
      case "shared":
        return <Users className="h-3 w-3" />
      case "pregenerated":
        return <Settings className="h-3 w-3" />
      default:
        return <LayoutDashboard className="h-3 w-3" />
    }
  }

  const getReportBadgeColor = (category: string) => {
    switch (category) {
      case "my":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "shared":
        return "bg-green-50 text-green-700 border-green-200"
      case "pregenerated":
        return "bg-purple-50 text-purple-700 border-purple-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Reports</h2>
          <p className="text-gray-600">Manage all your reports, shared content, and templates</p>
        </div>
        <Button onClick={handleCreateReport}>
          <Plus className="h-4 w-4 mr-2" />
          Create New Report
        </Button>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search reports..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-9 border-gray-200"
          />
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-gray-100/50 p-1 h-auto">
          <TabsTrigger
            value="all"
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2 text-sm"
          >
            <LayoutDashboard className="h-4 w-4 mr-2" />
            All Reports ({allReports.length})
          </TabsTrigger>
          <TabsTrigger
            value="my"
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2 text-sm"
          >
            <User className="h-4 w-4 mr-2" />
            My Reports ({myReports.length})
          </TabsTrigger>
          <TabsTrigger
            value="shared"
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2 text-sm"
          >
            <Users className="h-4 w-4 mr-2" />
            Shared with me ({sharedReports.length})
          </TabsTrigger>
          <TabsTrigger
            value="pregenerated"
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2 text-sm"
          >
            <Crown className="h-4 w-4 mr-2" />
            Pregenerated Reports ({pregeneratedReports.length})
          </TabsTrigger>
          <TabsTrigger
            value="favorites"
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2 text-sm"
          >
            <Star className="h-4 w-4 mr-2" />
            Favorites ({favoriteReports.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-6">
          {filteredReports.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-gray-200 rounded-lg bg-gray-50/50">
              <div className="mx-auto w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">No reports found</h3>
              <p className="text-gray-500 mb-4">
                {searchTerm
                  ? "No reports match your search criteria"
                  : activeTab === "favorites"
                    ? "You haven't favorited any reports yet"
                    : activeTab === "my"
                      ? "Create your first custom report"
                      : activeTab === "shared"
                        ? "No reports have been shared with you yet"
                        : "No reports available"}
              </p>
              {!searchTerm && activeTab === "my" && (
                <Button onClick={handleCreateReport}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Report
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredReports.map((report) => (
                <Card key={report.id} className="border-0 shadow-sm bg-white overflow-hidden">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center space-x-2">
                          <CardTitle className="text-base font-medium text-gray-900 line-clamp-1">
                            {report.name}
                          </CardTitle>
                          {report.isTemplate && (
                            <Badge
                              variant="secondary"
                              className="bg-purple-50 text-purple-700 border-purple-200 text-xs"
                            >
                              Template
                            </Badge>
                          )}
                        </div>
                        <CardDescription className="text-xs text-gray-500 line-clamp-2">
                          {report.description}
                        </CardDescription>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" className={`text-xs ${getReportBadgeColor(report.category)}`}>
                            {getReportIcon(report.category)}
                            <span className="ml-1 capitalize">
                              {report.category === "pregenerated" ? "Template" : report.category}
                            </span>
                          </Badge>
                          {report.sharedBy && <span className="text-xs text-gray-500">by {report.sharedBy}</span>}
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 ml-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => onToggleFavorite(report.id, report.category)}
                        >
                          {report.favorite ? (
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          ) : (
                            <StarOff className="h-4 w-4 text-gray-400" />
                          )}
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {report.category === "my" && (
                              <DropdownMenuItem onClick={() => handleEditReport(report)}>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem onClick={() => handleDuplicateReport(report)}>
                              <Copy className="h-4 w-4 mr-2" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Share className="h-4 w-4 mr-2" />
                              Share
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="h-4 w-4 mr-2" />
                              Export
                            </DropdownMenuItem>
                            {report.category === "my" && (
                              <>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  className="text-red-600"
                                  onClick={() => handleDeleteReport(report.id)}
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="border border-gray-100 rounded-lg overflow-hidden">{renderChart(report)}</div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-gray-500">Created {report.createdAt}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 text-xs"
                        onClick={() =>
                          report.category === "my" ? handleEditReport(report) : handleDuplicateReport(report)
                        }
                      >
                        {report.category === "my" ? (
                          <>
                            <Edit className="h-3 w-3 mr-1" />
                            Customize
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3 mr-1" />
                            Use Template
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {isCustomizerOpen && (
        <ChartCustomizer
          initialData={selectedReport?.data || sampleData}
          initialType={selectedReport?.type || "bar"}
          initialTitle={selectedReport?.name || "Custom Chart"}
          initialDescription={selectedReport?.description || "Your custom visualization"}
          onClose={() => {
            setIsCustomizerOpen(false)
            setSelectedReport(null)
          }}
          onSave={handleSaveReport}
        />
      )}

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Report</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this report? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
