"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Download, Filter } from "lucide-react"
import { useState } from "react"

export function DataTable() {
  const [searchTerm, setSearchTerm] = useState("")

  const data = [
    {
      user: "John Smith",
      department: "Engineering",
      tools: ["GitHub Copilot", "ChatGPT"],
      usage: 87,
      productivity: 45,
      satisfaction: 4.8,
      lastActive: "2024-01-15",
    },
    {
      user: "Sarah Johnson",
      department: "Marketing",
      tools: ["Jasper", "Midjourney"],
      usage: 92,
      productivity: 38,
      satisfaction: 4.2,
      lastActive: "2024-01-15",
    },
    {
      user: "Mike Chen",
      department: "Sales",
      tools: ["ChatGPT", "Notion AI"],
      usage: 76,
      productivity: 52,
      satisfaction: 4.6,
      lastActive: "2024-01-14",
    },
    {
      user: "Emily Davis",
      department: "HR",
      tools: ["Notion AI"],
      usage: 45,
      productivity: 28,
      satisfaction: 3.9,
      lastActive: "2024-01-13",
    },
    {
      user: "Alex Rodriguez",
      department: "Finance",
      tools: ["ChatGPT", "Claude"],
      usage: 68,
      productivity: 35,
      satisfaction: 4.1,
      lastActive: "2024-01-15",
    },
  ]

  const filteredData = data.filter(
    (item) =>
      item.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.tools.some((tool) => tool.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const getUsageBadge = (usage: number) => {
    if (usage >= 80) return "bg-green-50 text-green-700 border-green-200"
    if (usage >= 60) return "bg-yellow-50 text-yellow-700 border-yellow-200"
    return "bg-gray-50 text-gray-700 border-gray-200"
  }

  return (
    <Card className="border-0 shadow-sm bg-white">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-gray-900">User activity details</CardTitle>
            <CardDescription className="text-gray-600">
              Individual user AI tool usage and performance metrics
            </CardDescription>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" className="h-9">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm" className="h-9">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
        <div className="flex items-center space-x-2 mt-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search users, teams, or tools..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-9 border-gray-200"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border border-gray-100 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50/50">
                <TableHead className="font-medium text-gray-700">User</TableHead>
                <TableHead className="font-medium text-gray-700">Team</TableHead>
                <TableHead className="font-medium text-gray-700">AI Tools</TableHead>
                <TableHead className="font-medium text-gray-700">Usage</TableHead>
                <TableHead className="font-medium text-gray-700">Productivity</TableHead>
                <TableHead className="font-medium text-gray-700">Satisfaction</TableHead>
                <TableHead className="font-medium text-gray-700">Last Active</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((item, index) => (
                <TableRow key={index} className="hover:bg-gray-50/50">
                  <TableCell className="font-medium text-gray-900">{item.user}</TableCell>
                  <TableCell className="text-gray-600">{item.department}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {item.tools.map((tool, toolIndex) => (
                        <Badge
                          key={toolIndex}
                          variant="outline"
                          className="text-xs bg-blue-50 text-blue-700 border-blue-200"
                        >
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={`text-xs ${getUsageBadge(item.usage)}`}>
                      {item.usage}%
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-600">+{item.productivity}%</TableCell>
                  <TableCell className="text-gray-600">{item.satisfaction}/5.0</TableCell>
                  <TableCell className="text-gray-500 text-sm">{item.lastActive}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {filteredData.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Search className="h-8 w-8 mx-auto mb-2 text-gray-300" />
            <p>No users found matching your search.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
