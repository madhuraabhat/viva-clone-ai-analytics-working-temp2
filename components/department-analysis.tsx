"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Badge } from "@/components/ui/badge"

interface DepartmentAnalysisProps {
  department: string
  detailed?: boolean
}

export function DepartmentAnalysis({ department, detailed = false }: DepartmentAnalysisProps) {
  const departmentData = [
    { name: "Engineering", users: 847, adoption: 92, tools: 15, color: "#3b82f6" },
    { name: "Marketing", users: 523, adoption: 78, tools: 12, color: "#8b5cf6" },
    { name: "Sales", users: 456, adoption: 85, tools: 8, color: "#10b981" },
    { name: "HR", users: 234, adoption: 67, tools: 6, color: "#f59e0b" },
    { name: "Finance", users: 187, adoption: 71, tools: 4, color: "#ef4444" },
    { name: "Operations", users: 345, adoption: 74, tools: 7, color: "#06b6d4" },
  ]

  const chartConfig = {
    users: {
      label: "Users",
      color: "#3b82f6",
    },
    adoption: {
      label: "Adoption %",
      color: "#8b5cf6",
    },
  }

  return (
    <Card className={`border-0 shadow-sm bg-white ${detailed ? "col-span-full" : ""}`}>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-gray-900">Team adoption</CardTitle>
        <CardDescription className="text-gray-600">AI usage by department</CardDescription>
      </CardHeader>
      <CardContent>
        {detailed ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-4">Users by team</h4>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={departmentData} margin={{ top: 10, right: 10, left: 0, bottom: 40 }}>
                      <XAxis
                        dataKey="name"
                        angle={-45}
                        textAnchor="end"
                        height={80}
                        tick={{ fontSize: 12, fill: "#64748b" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="users" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-4">Adoption distribution</h4>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={departmentData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="users"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {departmentData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </PieChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {departmentData.map((dept, index) => (
                <Card key={index} className="border border-gray-100">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900">{dept.name}</h4>
                      <Badge
                        variant="secondary"
                        className={`${dept.adoption >= 85 ? "bg-green-50 text-green-700 border-green-200" : dept.adoption >= 70 ? "bg-yellow-50 text-yellow-700 border-yellow-200" : "bg-gray-50 text-gray-700 border-gray-200"}`}
                      >
                        {dept.adoption}%
                      </Badge>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex justify-between">
                        <span>Active users</span>
                        <span className="font-medium">{dept.users.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>AI tools</span>
                        <span className="font-medium">{dept.tools}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {departmentData.slice(0, 4).map((dept, index) => (
              <div key={index} className="flex items-center justify-between py-2">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }} />
                  <span className="text-sm font-medium text-gray-900">{dept.name}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600">{dept.users} users</span>
                  <Badge
                    variant="secondary"
                    className={`${dept.adoption >= 85 ? "bg-green-50 text-green-700 border-green-200" : dept.adoption >= 70 ? "bg-yellow-50 text-yellow-700 border-yellow-200" : "bg-gray-50 text-gray-700 border-gray-200"} text-xs`}
                  >
                    {dept.adoption}%
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
