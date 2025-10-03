"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from "recharts"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"

interface AIToolsBreakdownProps {
  detailed?: boolean
}

export function AIToolsBreakdown({ detailed = false }: AIToolsBreakdownProps) {
  const toolsData = [
    { name: "ChatGPT", users: 1247, category: "Conversational AI", cost: 45000, satisfaction: 4.6, color: "#3b82f6" },
    {
      name: "GitHub Copilot",
      users: 892,
      category: "Code Generation",
      cost: 32000,
      satisfaction: 4.8,
      color: "#8b5cf6",
    },
    { name: "Midjourney", users: 456, category: "Image Generation", cost: 18000, satisfaction: 4.4, color: "#10b981" },
    { name: "Notion AI", users: 634, category: "Productivity", cost: 12000, satisfaction: 4.2, color: "#f59e0b" },
    { name: "Jasper", users: 287, category: "Content Creation", cost: 15000, satisfaction: 4.1, color: "#ef4444" },
    { name: "Claude", users: 523, category: "Conversational AI", cost: 28000, satisfaction: 4.5, color: "#06b6d4" },
  ]

  const categoryData = toolsData.reduce(
    (acc, tool) => {
      const existing = acc.find((item) => item.category === tool.category)
      if (existing) {
        existing.users += tool.users
        existing.tools += 1
      } else {
        acc.push({
          category: tool.category,
          users: tool.users,
          tools: 1,
          color: tool.color,
        })
      }
      return acc
    },
    [] as Array<{ category: string; users: number; tools: number; color: string }>,
  )

  const chartConfig = {
    users: {
      label: "Users",
      color: "#3b82f6",
    },
    satisfaction: {
      label: "Satisfaction",
      color: "#8b5cf6",
    },
  }

  return (
    <Card className={`border-0 shadow-sm bg-white ${detailed ? "col-span-full" : ""}`}>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-gray-900">AI tools usage</CardTitle>
        <CardDescription className="text-gray-600">Most popular tools and categories</CardDescription>
      </CardHeader>
      <CardContent>
        {detailed ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-4">Usage by category</h4>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="users"
                        label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </PieChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-4">Satisfaction ratings</h4>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={toolsData} margin={{ top: 10, right: 10, left: 0, bottom: 60 }}>
                      <XAxis
                        dataKey="name"
                        angle={-45}
                        textAnchor="end"
                        height={80}
                        tick={{ fontSize: 12, fill: "#64748b" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        domain={[3.5, 5]}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#64748b" }}
                      />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="satisfaction" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {toolsData.map((tool, index) => (
                <Card key={index} className="border border-gray-100">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900">{tool.name}</h4>
                      <Badge variant="outline" className="text-xs">
                        {tool.category}
                      </Badge>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex justify-between">
                        <span>Active users</span>
                        <span className="font-medium">{tool.users.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Monthly cost</span>
                        <span className="font-medium">${tool.cost.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Satisfaction</span>
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">{tool.satisfaction}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {toolsData.slice(0, 5).map((tool, index) => (
              <div key={index} className="flex items-center justify-between py-2">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: tool.color }} />
                  <span className="text-sm font-medium text-gray-900">{tool.name}</span>
                  <Badge variant="outline" className="text-xs">
                    {tool.category}
                  </Badge>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600">{tool.users} users</span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-medium">{tool.satisfaction}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
