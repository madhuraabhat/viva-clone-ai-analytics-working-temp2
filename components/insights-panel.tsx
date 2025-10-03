"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Info, ArrowRight, Lightbulb } from "lucide-react"

interface InsightsPanelProps {
  timeRange: string
  department: string
}

export function InsightsPanel({ timeRange, department }: InsightsPanelProps) {
  const insights = [
    {
      type: "success",
      title: "Engineering leads adoption",
      description:
        "Engineering team shows 92% AI tool adoption rate, driving 45% productivity gains across development workflows.",
      impact: "High",
      action: "Share engineering best practices with other teams",
      metric: "+45% productivity",
    },
    {
      type: "warning",
      title: "Tool utilization gaps",
      description:
        "Several AI tools show low engagement despite high licensing costs, indicating potential optimization opportunities.",
      impact: "Medium",
      action: "Review tool necessity and provide targeted training",
      metric: "$24K potential savings",
    },
    {
      type: "info",
      title: "Peak productivity window",
      description: "AI tool usage peaks between 2-4 PM, correlating with highest productivity scores across all teams.",
      impact: "Low",
      action: "Schedule AI-intensive work during peak hours",
      metric: "+12% efficiency",
    },
    {
      type: "success",
      title: "ROI target exceeded",
      description: "Overall ROI reached 49% this month, surpassing the 40% quarterly target ahead of schedule.",
      impact: "High",
      action: "Maintain current investment strategy",
      metric: "49% ROI achieved",
    },
  ]

  const recommendations = [
    {
      priority: "High",
      title: "Expand GitHub Copilot access",
      description: "High satisfaction scores (4.8/5) and proven productivity gains suggest expanding developer access.",
      estimatedImpact: "+15% dev productivity",
      timeframe: "2 weeks",
    },
    {
      priority: "Medium",
      title: "AI literacy program",
      description: "Implement comprehensive training for HR and Finance teams to boost adoption rates.",
      estimatedImpact: "+25% team adoption",
      timeframe: "6 weeks",
    },
    {
      priority: "Low",
      title: "Tool consolidation review",
      description: "Evaluate overlapping AI tools to optimize licensing costs and reduce complexity.",
      estimatedImpact: "-$12K monthly cost",
      timeframe: "8 weeks",
    },
  ]

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case "info":
        return <Info className="h-5 w-5 text-blue-600" />
      default:
        return <Info className="h-5 w-5 text-gray-500" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-50 text-red-700 border-red-200"
      case "Medium":
        return "bg-yellow-50 text-yellow-700 border-yellow-200"
      case "Low":
        return "bg-blue-50 text-blue-700 border-blue-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
      {/* Key Insights */}
      <div className="xl:col-span-2 space-y-6">
        <Card className="border-0 shadow-sm bg-white">
          <CardHeader className="pb-4">
            <div className="flex items-center space-x-2">
              <Lightbulb className="h-5 w-5 text-blue-600" />
              <CardTitle className="text-lg font-semibold text-gray-900">AI-powered insights</CardTitle>
            </div>
            <CardDescription className="text-gray-600">
              Key findings from your organization's AI adoption data
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {insights.map((insight, index) => (
              <div key={index} className="border border-gray-100 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  {getInsightIcon(insight.type)}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{insight.title}</h4>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-xs">
                          {insight.impact} impact
                        </Badge>
                        <Badge variant="secondary" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                          {insight.metric}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{insight.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{insight.action}</span>
                      <Button variant="ghost" size="sm" className="h-7 text-xs">
                        View details
                        <ArrowRight className="h-3 w-3 ml-1" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Performance Summary */}
        <Card className="border-0 shadow-sm bg-white">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-gray-900">Performance summary</CardTitle>
            <CardDescription className="text-gray-600">Key metrics compared to previous period</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-semibold text-blue-600 mb-1">82%</div>
                <div className="text-sm text-gray-500 mb-2">User satisfaction</div>
                <div className="flex items-center justify-center">
                  <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                  <span className="text-xs text-green-600">+5% vs last month</span>
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-semibold text-green-600 mb-1">34%</div>
                <div className="text-sm text-gray-500 mb-2">Productivity gain</div>
                <div className="flex items-center justify-center">
                  <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                  <span className="text-xs text-green-600">+8% vs last month</span>
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-semibold text-purple-600 mb-1">76%</div>
                <div className="text-sm text-gray-500 mb-2">Tool utilization</div>
                <div className="flex items-center justify-center">
                  <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
                  <span className="text-xs text-red-600">-3% vs last month</span>
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-semibold text-orange-600 mb-1">4.2</div>
                <div className="text-sm text-gray-500 mb-2">Months to ROI</div>
                <div className="flex items-center justify-center">
                  <TrendingDown className="h-3 w-3 text-green-500 mr-1" />
                  <span className="text-xs text-green-600">-0.8 months</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      <div>
        <Card className="border-0 shadow-sm bg-white">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-gray-900">Recommended actions</CardTitle>
            <CardDescription className="text-gray-600">Strategic next steps to optimize AI adoption</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recommendations.map((rec, index) => (
              <div key={index} className="border border-gray-100 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-medium text-gray-900 text-sm">{rec.title}</h4>
                  <Badge variant="secondary" className={`text-xs ${getPriorityColor(rec.priority)}`}>
                    {rec.priority}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Impact:</span>
                    <span className="font-medium text-green-600">{rec.estimatedImpact}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Timeline:</span>
                    <span className="font-medium text-gray-700">{rec.timeframe}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-3 h-8 text-xs">
                  Start action
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
