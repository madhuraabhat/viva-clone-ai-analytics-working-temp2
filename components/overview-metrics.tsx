"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Users, Brain, DollarSign, Activity } from "lucide-react"

interface OverviewMetricsProps {
  timeRange: string
  department: string
}

export function OverviewMetrics({ timeRange, department }: OverviewMetricsProps) {
  const metrics = [
    {
      title: "Active users",
      value: "2,847",
      change: "+12.5%",
      trend: "up",
      icon: Users,
      description: "People using AI tools",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "AI tools",
      value: "47",
      change: "+8 new",
      trend: "up",
      icon: Brain,
      description: "Tools deployed",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Monthly spend",
      value: "$127K",
      change: "+23.1%",
      trend: "up",
      icon: DollarSign,
      description: "AI-related costs",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Productivity gain",
      value: "34%",
      change: "+5.2%",
      trend: "up",
      icon: Activity,
      description: "Average improvement",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {metrics.map((metric, index) => {
        const Icon = metric.icon
        return (
          <Card key={index} className="border-0 shadow-sm bg-white">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className={`w-8 h-8 rounded-lg ${metric.bgColor} flex items-center justify-center`}>
                      <Icon className={`h-4 w-4 ${metric.color}`} />
                    </div>
                    <span className="text-sm font-medium text-gray-600">{metric.title}</span>
                  </div>
                  <div>
                    <div className="text-2xl font-semibold text-gray-900">{metric.value}</div>
                    <p className="text-sm text-gray-500 mt-1">{metric.description}</p>
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className={`${metric.trend === "up" ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-700 border-red-200"} text-xs font-medium`}
                >
                  {metric.trend === "up" ? (
                    <TrendingUp className="h-3 w-3 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 mr-1" />
                  )}
                  {metric.change}
                </Badge>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
