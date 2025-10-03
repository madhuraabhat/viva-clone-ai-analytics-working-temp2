"use client"

import { useState } from "react"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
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
  Save,
  X,
  BarChart3,
  LineChartIcon,
  PieChartIcon,
  AreaChartIcon,
  Check,
  Palette,
  Type,
  Database,
  Plus,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ChartCustomizerProps {
  initialData: any[]
  initialType?: string
  initialTitle?: string
  initialDescription?: string
  onClose: () => void
  onSave: (chartConfig: any) => void
}

export function ChartCustomizer({
  initialData,
  initialType = "bar",
  initialTitle = "Custom Chart",
  initialDescription = "Your custom visualization",
  onClose,
  onSave,
}: ChartCustomizerProps) {
  const { toast } = useToast()
  const [chartType, setChartType] = useState(initialType)
  const [chartTitle, setChartTitle] = useState(initialTitle)
  const [chartDescription, setChartDescription] = useState(initialDescription)
  const [data, setData] = useState(initialData)
  const [showLegend, setShowLegend] = useState(true)
  const [showGrid, setShowGrid] = useState(true)
  const [groupBy, setGroupBy] = useState("month")
  const [dateRange, setDateRange] = useState("last6")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [employeeFilters, setEmployeeFilters] = useState({
    engineering: false,
    marketing: false,
    sales: false,
    hr: false,
    finance: false,
  })
  const [colors, setColors] = useState({
    primary: "#3b82f6",
    secondary: "#8b5cf6",
    tertiary: "#10b981",
  })
  const [saveDialogOpen, setSaveDialogOpen] = useState(false)
  const [reportName, setReportName] = useState("")
  const [reportDescription, setReportDescription] = useState("")

  // Sample data fields that could be toggled
  const availableDataFields = Object.keys(initialData[0] || {}).filter((key) => typeof initialData[0][key] === "number")

  const [selectedDataFields, setSelectedDataFields] = useState(availableDataFields.slice(0, 2))

  const chartConfig = {
    [selectedDataFields[0]]: {
      label: selectedDataFields[0],
      color: colors.primary,
    },
    [selectedDataFields[1]]: {
      label: selectedDataFields[1],
      color: colors.secondary,
    },
  }

  const handleSave = () => {
    const chartConfig = {
      type: chartType,
      title: chartTitle,
      description: chartDescription,
      data: data,
      options: {
        showLegend,
        showGrid,
        colors,
        selectedDataFields,
        groupBy,
        dateRange,
        startDate,
        endDate,
        employeeFilters,
      },
      reportName,
      reportDescription,
    }

    onSave(chartConfig)
    setSaveDialogOpen(false)
    onClose()
  }

  const handleEmployeeFilterChange = (department: string, checked: boolean) => {
    setEmployeeFilters((prev) => ({
      ...prev,
      [department]: checked,
    }))
  }

  const renderChartPreview = () => {
    switch (chartType) {
      case "bar":
        return (
          <ChartContainer config={chartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 40 }}>
                {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />}
                <XAxis
                  dataKey="month"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                {selectedDataFields.map((field, index) => (
                  <Bar
                    key={field}
                    dataKey={field}
                    fill={index === 0 ? colors.primary : index === 1 ? colors.secondary : colors.tertiary}
                    radius={[4, 4, 0, 0]}
                  />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        )
      case "line":
        return (
          <ChartContainer config={chartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 40 }}>
                {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />}
                <XAxis
                  dataKey="month"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                {selectedDataFields.map((field, index) => (
                  <Line
                    key={field}
                    type="monotone"
                    dataKey={field}
                    stroke={index === 0 ? colors.primary : index === 1 ? colors.secondary : colors.tertiary}
                    strokeWidth={2}
                    dot={{
                      fill: index === 0 ? colors.primary : index === 1 ? colors.secondary : colors.tertiary,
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
          <ChartContainer config={chartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 40 }}>
                <defs>
                  {selectedDataFields.map((field, index) => (
                    <linearGradient key={field} id={`gradient-${field}`} x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor={index === 0 ? colors.primary : index === 1 ? colors.secondary : colors.tertiary}
                        stopOpacity={0.1}
                      />
                      <stop
                        offset="95%"
                        stopColor={index === 0 ? colors.primary : index === 1 ? colors.secondary : colors.tertiary}
                        stopOpacity={0}
                      />
                    </linearGradient>
                  ))}
                </defs>
                {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />}
                <XAxis
                  dataKey="month"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                {selectedDataFields.map((field, index) => (
                  <Area
                    key={field}
                    type="monotone"
                    dataKey={field}
                    stroke={index === 0 ? colors.primary : index === 1 ? colors.secondary : colors.tertiary}
                    strokeWidth={2}
                    fill={`url(#gradient-${field})`}
                  />
                ))}
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        )
      case "pie":
        return (
          <ChartContainer config={chartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey={selectedDataFields[0]}
                  label={({ name, percent }) => `${name || data[0].month} ${(percent * 100).toFixed(0)}%`}
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={index % 3 === 0 ? colors.primary : index % 3 === 1 ? colors.secondary : colors.tertiary}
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

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <Card className="w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col bg-white border-0 shadow-lg">
          <CardHeader className="border-b border-gray-100 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-semibold text-gray-900">Chart Customizer</CardTitle>
                <CardDescription className="text-gray-600">
                  Customize your chart and save it to My Reports
                </CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" onClick={() => setSaveDialogOpen(true)}>
                  <Save className="h-4 w-4 mr-2" />
                  Save to My Reports
                </Button>
                <Button variant="ghost" size="icon" onClick={onClose}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <div className="flex flex-1 overflow-hidden">
            <div className="w-[300px] border-r border-gray-100 overflow-y-auto p-4 space-y-6">
              <Tabs defaultValue="type">
                <TabsList className="grid grid-cols-4 mb-4">
                  <TabsTrigger value="type">
                    <BarChart3 className="h-4 w-4" />
                  </TabsTrigger>
                  <TabsTrigger value="data">
                    <Database className="h-4 w-4" />
                  </TabsTrigger>
                  <TabsTrigger value="style">
                    <Palette className="h-4 w-4" />
                  </TabsTrigger>
                  <TabsTrigger value="labels">
                    <Type className="h-4 w-4" />
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="type" className="space-y-4">
                  <div className="space-y-2">
                    <Label>Chart Type</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant={chartType === "bar" ? "default" : "outline"}
                        className="justify-start"
                        onClick={() => setChartType("bar")}
                      >
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Bar Chart
                      </Button>
                      <Button
                        variant={chartType === "line" ? "default" : "outline"}
                        className="justify-start"
                        onClick={() => setChartType("line")}
                      >
                        <LineChartIcon className="h-4 w-4 mr-2" />
                        Line Chart
                      </Button>
                      <Button
                        variant={chartType === "area" ? "default" : "outline"}
                        className="justify-start"
                        onClick={() => setChartType("area")}
                      >
                        <AreaChartIcon className="h-4 w-4 mr-2" />
                        Area Chart
                      </Button>
                      <Button
                        variant={chartType === "pie" ? "default" : "outline"}
                        className="justify-start"
                        onClick={() => setChartType("pie")}
                      >
                        <PieChartIcon className="h-4 w-4 mr-2" />
                        Pie Chart
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="data" className="space-y-4">
                  <div className="space-y-2">
                    <Label>Group By</Label>
                    <Select value={groupBy} onValueChange={setGroupBy}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select grouping" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="month">Month</SelectItem>
                        <SelectItem value="department">Department</SelectItem>
                        <SelectItem value="function">Function</SelectItem>
                        <SelectItem value="jobTitle">Job Title</SelectItem>
                        <SelectItem value="region">Region</SelectItem>
                        <SelectItem value="office">Office Location</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Employee Filters</Label>
                    <div className="space-y-2 border border-gray-100 rounded-lg p-3">
                      {Object.entries(employeeFilters).map(([department, checked]) => (
                        <div key={department} className="flex items-center space-x-2">
                          <Switch
                            id={`filter-${department}`}
                            checked={checked}
                            onCheckedChange={(checked) => handleEmployeeFilterChange(department, checked)}
                          />
                          <Label htmlFor={`filter-${department}`} className="capitalize">
                            {department === "hr" ? "Human Resources" : department}
                          </Label>
                        </div>
                      ))}
                      <Button variant="outline" size="sm" className="mt-2 w-full text-xs">
                        <Plus className="h-3 w-3 mr-1" />
                        Add More Filters
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Date Range</Label>
                    <Select value={dateRange} onValueChange={setDateRange}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select date range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="last3">Last 3 months</SelectItem>
                        <SelectItem value="last6">Last 6 months</SelectItem>
                        <SelectItem value="last12">Last 12 months</SelectItem>
                        <SelectItem value="ytd">Year to date</SelectItem>
                        <SelectItem value="custom">Custom range</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {dateRange === "custom" && (
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label>Start Date</Label>
                        <Input
                          type="date"
                          className="h-9"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>End Date</Label>
                        <Input
                          type="date"
                          className="h-9"
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label>Data Fields</Label>
                    <div className="space-y-2">
                      {availableDataFields.map((field) => (
                        <div key={field} className="flex items-center space-x-2">
                          <Switch
                            id={`field-${field}`}
                            checked={selectedDataFields.includes(field)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedDataFields([...selectedDataFields, field])
                              } else {
                                setSelectedDataFields(selectedDataFields.filter((f) => f !== field))
                              }
                            }}
                          />
                          <Label htmlFor={`field-${field}`}>{field}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="style" className="space-y-4">
                  <div className="space-y-2">
                    <Label>Primary Color</Label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={colors.primary}
                        onChange={(e) => setColors({ ...colors, primary: e.target.value })}
                        className="w-8 h-8 rounded-md border border-gray-200"
                      />
                      <Input
                        value={colors.primary}
                        onChange={(e) => setColors({ ...colors, primary: e.target.value })}
                        className="h-8"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Secondary Color</Label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={colors.secondary}
                        onChange={(e) => setColors({ ...colors, secondary: e.target.value })}
                        className="w-8 h-8 rounded-md border border-gray-200"
                      />
                      <Input
                        value={colors.secondary}
                        onChange={(e) => setColors({ ...colors, secondary: e.target.value })}
                        className="h-8"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Show Grid</Label>
                      <Switch checked={showGrid} onCheckedChange={setShowGrid} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Show Legend</Label>
                      <Switch checked={showLegend} onCheckedChange={setShowLegend} />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="labels" className="space-y-4">
                  <div className="space-y-2">
                    <Label>Chart Title</Label>
                    <Input value={chartTitle} onChange={(e) => setChartTitle(e.target.value)} />
                  </div>

                  <div className="space-y-2">
                    <Label>Chart Description</Label>
                    <Input value={chartDescription} onChange={(e) => setChartDescription(e.target.value)} />
                  </div>

                  <div className="space-y-2">
                    <Label>X-Axis Label</Label>
                    <Input placeholder="Time Period" />
                  </div>

                  <div className="space-y-2">
                    <Label>Y-Axis Label</Label>
                    <Input placeholder="Value" />
                  </div>
                </TabsContent>
              </Tabs>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{chartTitle}</h3>
                  <p className="text-sm text-gray-500">{chartDescription}</p>
                </div>
                <div className="border border-gray-100 rounded-lg p-4 bg-white">{renderChartPreview()}</div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Save to My Reports</DialogTitle>
            <DialogDescription>Give your custom report a name and description.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="report-name">Report Name</Label>
              <Input
                id="report-name"
                value={reportName}
                onChange={(e) => setReportName(e.target.value)}
                placeholder="Q2 Usage Trends"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="report-description">Description (optional)</Label>
              <Input
                id="report-description"
                value={reportDescription}
                onChange={(e) => setReportDescription(e.target.value)}
                placeholder="Custom visualization of Q2 usage patterns"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSaveDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={!reportName}>
              <Check className="h-4 w-4 mr-2" />
              Save Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
