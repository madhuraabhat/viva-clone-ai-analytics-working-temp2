"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from "recharts"

interface UsagePatternsProps {
  detailed?: boolean
}

export function UsagePatterns({ detailed = false }: UsagePatternsProps) {
  const hourlyData = [
    { hour: "6AM", usage: 12 },
    { hour: "7AM", usage: 28 },
    { hour: "8AM", usage: 45 },
    { hour: "9AM", usage: 78 },
    { hour: "10AM", usage: 92 },
    { hour: "11AM", usage: 87 },
    { hour: "12PM", usage: 65 },
    { hour: "1PM", usage: 58 },
    { hour: "2PM", usage: 89 },
    { hour: "3PM", usage: 94 },
    { hour: "4PM", usage: 82 },
    { hour: "5PM", usage: 67 },
    { hour: "6PM", usage: 34 },
    { hour: "7PM", usage: 23 },
    { hour: "8PM", usage: 18 },
  ]

  const weeklyData = [
    { day: "Mon", usage: 85, productivity: 78 },
    { day: "Tue", usage: 92, productivity: 82 },
    { day: "Wed", usage: 88, productivity: 80 },
    { day: "Thu", usage: 94, productivity: 85 },
    { day: "Fri", usage: 76, productivity: 72 },
    { day: "Sat", usage: 23, productivity: 45 },
    { day: "Sun", usage: 18, productivity: 38 },
  ]

  const chartConfig = {
    usage: {
      label: "Usage %",
      color: "#3b82f6",
    },
    productivity: {
      label: "Productivity",
      color: "#8b5cf6",
    },
  }

  return (
    <Card className={`border-0 shadow-sm bg-white ${detailed ? "col-span-full" : ""}`}>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-gray-900">Usage patterns</CardTitle>
        <CardDescription className="text-gray-600">When people use AI tools most</CardDescription>
      </CardHeader>
      <CardContent>
        {detailed ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-4">Daily usage pattern</h4>
              <ChartContainer config={chartConfig} className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={hourlyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="usageGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area type="monotone" dataKey="usage" stroke="#3b82f6" strokeWidth={2} fill="url(#usageGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-4">Weekly usage vs productivity</h4>
              <ChartContainer config={chartConfig} className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weeklyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line
                      type="monotone"
                      dataKey="usage"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="productivity"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                      dot={{ fill: "#8b5cf6", strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </div>
          </div>
        ) : (
          <ChartContainer config={chartConfig} className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="usage"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="productivity"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  dot={{ fill: "#8b5cf6", strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  )
}
