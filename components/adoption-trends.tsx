"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { XAxis, YAxis, CartesianGrid, ResponsiveContainer, AreaChart, Area } from "recharts"

interface AdoptionTrendsProps {
  timeRange: string
  detailed?: boolean
}

export function AdoptionTrends({ timeRange, detailed = false }: AdoptionTrendsProps) {
  const data = [
    { month: "Jan", users: 1200, tools: 25, engagement: 65, satisfaction: 4.1 },
    { month: "Feb", users: 1450, tools: 28, engagement: 68, satisfaction: 4.2 },
    { month: "Mar", users: 1680, tools: 32, engagement: 72, satisfaction: 4.3 },
    { month: "Apr", users: 1920, tools: 35, engagement: 75, satisfaction: 4.4 },
    { month: "May", users: 2240, tools: 41, engagement: 78, satisfaction: 4.5 },
    { month: "Jun", users: 2847, tools: 47, engagement: 82, satisfaction: 4.6 },
  ]

  const chartConfig = {
    users: {
      label: "Active Users",
      color: "#3b82f6",
    },
    tools: {
      label: "AI Tools",
      color: "#8b5cf6",
    },
    engagement: {
      label: "Engagement %",
      color: "#10b981",
    },
    satisfaction: {
      label: "Satisfaction",
      color: "#f59e0b",
    },
  }

  return (
    <Card className={`border-0 shadow-sm bg-white ${detailed ? "col-span-full" : ""}`}>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-gray-900">AI adoption trends</CardTitle>
        <CardDescription className="text-gray-600">Growth in AI usage across your organization</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="usersGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
              <ChartTooltip
                content={<ChartTooltipContent />}
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                }}
              />
              <Area type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} fill="url(#usersGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
        {detailed && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6 pt-6 border-t border-gray-100">
            <div className="text-center">
              <div className="text-2xl font-semibold text-blue-600">137%</div>
              <div className="text-sm text-gray-500 mt-1">User growth rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-purple-600">88%</div>
              <div className="text-sm text-gray-500 mt-1">Tool adoption rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-green-600">26%</div>
              <div className="text-sm text-gray-500 mt-1">Engagement increase</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-orange-600">4.6</div>
              <div className="text-sm text-gray-500 mt-1">Avg satisfaction</div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
