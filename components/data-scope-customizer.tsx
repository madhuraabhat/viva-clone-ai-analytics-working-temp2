"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Calendar, Filter, Users, Clock, Plus, X } from "lucide-react"

interface DataScopeCustomizerProps {
  dataScope: any
  onDataScopeChange: (dataScope: any) => void
  originalReport: any
}

export function DataScopeCustomizer({ dataScope, onDataScopeChange, originalReport }: DataScopeCustomizerProps) {
  const [customFilters, setCustomFilters] = useState([
    { id: 1, field: "Department", operator: "equals", value: "Engineering", enabled: true },
    { id: 2, field: "Location", operator: "contains", value: "Seattle", enabled: false },
  ])

  const handleDataScopeUpdate = (field: string, value: any) => {
    onDataScopeChange({
      ...dataScope,
      [field]: value,
    })
  }

  const addCustomFilter = () => {
    const newFilter = {
      id: Date.now(),
      field: "Department",
      operator: "equals",
      value: "",
      enabled: true,
    }
    setCustomFilters([...customFilters, newFilter])
  }

  const removeCustomFilter = (id: number) => {
    setCustomFilters(customFilters.filter((filter) => filter.id !== id))
  }

  const updateCustomFilter = (id: number, field: string, value: any) => {
    setCustomFilters(customFilters.map((filter) => (filter.id === id ? { ...filter, [field]: value } : filter)))
  }

  return (
    <div className="space-y-6">
      {/* Date Range Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5" />
            <span>Date Range Settings</span>
          </CardTitle>
          <CardDescription>Configure the time period for your report data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Date Range Type</Label>
              <Select value={dataScope.dateRange} onValueChange={(value) => handleDataScopeUpdate("dateRange", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="last30">Last 30 days</SelectItem>
                  <SelectItem value="last90">Last 90 days</SelectItem>
                  <SelectItem value="last6months">Last 6 months</SelectItem>
                  <SelectItem value="lastyear">Last year</SelectItem>
                  <SelectItem value="custom">Custom range</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {dataScope.dateRange === "custom" && (
              <>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input
                    type="date"
                    value={dataScope.startDate}
                    onChange={(e) => handleDataScopeUpdate("startDate", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    type="date"
                    value={dataScope.endDate}
                    onChange={(e) => handleDataScopeUpdate("endDate", e.target.value)}
                  />
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Grouping and Filtering */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Data Grouping & Filtering</span>
          </CardTitle>
          <CardDescription>Configure how data is grouped and filtered</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Group By</Label>
              <Select value={dataScope.groupBy} onValueChange={(value) => handleDataScopeUpdate("groupBy", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Organization">Organization</SelectItem>
                  <SelectItem value="Department">Department</SelectItem>
                  <SelectItem value="Team">Team</SelectItem>
                  <SelectItem value="Location">Location</SelectItem>
                  <SelectItem value="JobTitle">Job Title</SelectItem>
                  <SelectItem value="Manager">Manager</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Filter By</Label>
              <Select value={dataScope.filterBy} onValueChange={(value) => handleDataScopeUpdate("filterBy", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Organization">Organization</SelectItem>
                  <SelectItem value="Department">Department</SelectItem>
                  <SelectItem value="Location">Location</SelectItem>
                  <SelectItem value="JobLevel">Job Level</SelectItem>
                  <SelectItem value="HireDate">Hire Date</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Value</Label>
              <Select value={dataScope.value} onValueChange={(value) => handleDataScopeUpdate("value", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All</SelectItem>
                  <SelectItem value="Engineering">Engineering</SelectItem>
                  <SelectItem value="Sales">Sales</SelectItem>
                  <SelectItem value="Marketing">Marketing</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                  <SelectItem value="HR">Human Resources</SelectItem>
                  <SelectItem value="Operations">Operations</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Custom Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Custom Filters</span>
            </div>
            <Button variant="outline" size="sm" onClick={addCustomFilter}>
              <Plus className="h-4 w-4 mr-2" />
              Add Filter
            </Button>
          </CardTitle>
          <CardDescription>Add custom filters to refine your data scope</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {customFilters.map((filter) => (
            <div key={filter.id} className="flex items-center space-x-3 p-3 border border-gray-100 rounded-lg">
              <Switch
                checked={filter.enabled}
                onCheckedChange={(checked) => updateCustomFilter(filter.id, "enabled", checked)}
              />
              <Select value={filter.field} onValueChange={(value) => updateCustomFilter(filter.id, "field", value)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Department">Department</SelectItem>
                  <SelectItem value="Location">Location</SelectItem>
                  <SelectItem value="JobTitle">Job Title</SelectItem>
                  <SelectItem value="Manager">Manager</SelectItem>
                  <SelectItem value="HireDate">Hire Date</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={filter.operator}
                onValueChange={(value) => updateCustomFilter(filter.id, "operator", value)}
              >
                <SelectTrigger className="w-28">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="equals">Equals</SelectItem>
                  <SelectItem value="contains">Contains</SelectItem>
                  <SelectItem value="startsWith">Starts with</SelectItem>
                  <SelectItem value="endsWith">Ends with</SelectItem>
                  <SelectItem value="greaterThan">Greater than</SelectItem>
                  <SelectItem value="lessThan">Less than</SelectItem>
                </SelectContent>
              </Select>
              <Input
                value={filter.value}
                onChange={(e) => updateCustomFilter(filter.id, "value", e.target.value)}
                placeholder="Filter value"
                className="flex-1"
              />
              <Button variant="ghost" size="icon" onClick={() => removeCustomFilter(filter.id)} className="h-8 w-8">
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Measures Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5" />
            <span>Measures & Metrics</span>
          </CardTitle>
          <CardDescription>Select which measures to include in your report</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              "Active Copilot users",
              "Total actions",
              "Average actions per user",
              "Adoption rate",
              "Usage frequency",
              "Time saved",
              "Productivity score",
              "Satisfaction rating",
              "Cost per user",
              "ROI percentage",
            ].map((measure) => (
              <div key={measure} className="flex items-center space-x-2">
                <Switch
                  checked={dataScope.measures.includes(measure)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      handleDataScopeUpdate("measures", [...dataScope.measures, measure])
                    } else {
                      handleDataScopeUpdate(
                        "measures",
                        dataScope.measures.filter((m: string) => m !== measure),
                      )
                    }
                  }}
                />
                <Label className="text-sm">{measure}</Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Data Scope Preview</CardTitle>
          <CardDescription>Preview of your current data scope configuration</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Badge variant="outline">Date Range</Badge>
              <span className="text-sm text-gray-600">
                {dataScope.dateRange === "custom"
                  ? `${dataScope.startDate} to ${dataScope.endDate}`
                  : dataScope.dateRange.replace(/([A-Z])/g, " $1").toLowerCase()}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">Grouping</Badge>
              <span className="text-sm text-gray-600">{dataScope.groupBy}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">Filtering</Badge>
              <span className="text-sm text-gray-600">
                {dataScope.filterBy}: {dataScope.value}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">Measures</Badge>
              <span className="text-sm text-gray-600">{dataScope.measures.length} selected</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">Custom Filters</Badge>
              <span className="text-sm text-gray-600">{customFilters.filter((f) => f.enabled).length} active</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
