"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Line, ComposedChart } from "recharts"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, DollarSign, Target, Clock } from "lucide-react"

interface ROIAnalysisProps {
  timeRange: string
}

export function ROIAnalysis({ timeRange }: ROIAnalysisProps) {
  const roiData = [
    { month: "Jan", investment: 85000, savings: 45000, roi: -47 },
    { month: "Feb", investment: 92000, savings: 67000, roi: -27 },
    { month: "Mar", investment: 98000, savings: 89000, roi: -9 },
    { month: "Apr", investment: 105000, savings: 124000, roi: 18 },
    { month: "May", investment: 118000, savings: 156000, roi: 32 },
    { month: "Jun", investment: 127000, savings: 189000, roi: 49 },
  ]

  const departmentROI = [
    { department: "Engineering", investment: 45000, savings: 78000, roi: 73, color: "#3b82f6" },
    { department: "Marketing", investment: 28000, savings: 42000, roi: 50, color: "#8b5cf6" },
    { department: "Sales", investment: 22000, savings: 38000, roi: 73, color: "#10b981" },
    { department: "HR", investment: 15000, savings: 18000, roi: 20, color: "#f59e0b" },
    { department: "Finance", investment: 12000, savings: 15000, roi: 25, color: "#ef4444" },
  ]

  const chartConfig = {
    investment: {
      label: "Investment",
      color: "#ef4444",
    },
    savings: {
      label: "Savings",
      color: "#10b981",
    },
    roi: {
      label: "ROI %",
      color: "#3b82f6",
    },
  }

  return (
    <div className="space-y-8">
      {/* ROI Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-sm bg-white">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-gray-900">49%</div>
                <div className="text-sm text-gray-500">Current ROI</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm bg-white">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-gray-900">$762K</div>
                <div className="text-sm text-gray-500">Total investment</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm bg-white">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <Target className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-gray-900">$1.13M</div>
                <div className="text-sm text-gray-500">Total savings</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm bg-white">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                <Clock className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-gray-900">4.2</div>
                <div className="text-sm text-gray-500">Months to payback</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ROI Trends */}
      <Card className="border-0 shadow-sm bg-white">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-gray-900">ROI trends over time</CardTitle>
          <CardDescription className="text-gray-600">Investment vs savings and ROI percentage by month</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={roiData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar yAxisId="left" dataKey="investment" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="left" dataKey="savings" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="roi"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: "#3b82f6", strokeWidth: 2, r: 5 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Department ROI */}
      <Card className="border-0 shadow-sm bg-white">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-gray-900">ROI by team</CardTitle>
          <CardDescription className="text-gray-600">
            Return on investment analysis across different departments
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ChartContainer config={chartConfig} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={departmentROI} margin={{ top: 10, right: 10, left: 0, bottom: 40 }}>
                  <XAxis
                    dataKey="department"
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="roi" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="space-y-4">
              {departmentROI.map((dept, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }} />
                    <div>
                      <div className="font-medium text-gray-900">{dept.department}</div>
                      <div className="text-sm text-gray-500">
                        ${dept.investment.toLocaleString()} → ${dept.savings.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <Badge
                    variant="secondary"
                    className={`${dept.roi > 50 ? "bg-green-50 text-green-700 border-green-200" : dept.roi > 0 ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-red-50 text-red-700 border-red-200"}`}
                  >
                    {dept.roi}% ROI
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
