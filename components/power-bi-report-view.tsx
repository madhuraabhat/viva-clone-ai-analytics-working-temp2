"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CustomizationPanel } from "./customization-panel"
import {
  Settings,
  ChevronDown,
  Download,
  Share2,
  Bookmark,
  MoreHorizontal,
  Filter,
  Calendar,
  Users,
  TrendingUp,
  BarChart3,
  PieChart,
  Activity,
  Save,
  ArrowDown,
  ArrowRight,
  AlertCircle,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface PowerBIReportViewProps {
  reportId: string
  reportName: string
  onSaveReport?: (report: any) => void
}

// Helper for attribute display
const ATTRIBUTE_LABELS: Record<string, string> = {
  department: "Department",
  jobLevel: "Job Level",
  location: "Location",
  manager: "Manager",
  salary: "Salary Band",
  performance: "Performance Rating",
  tenure: "Tenure",
  team: "Team",
}

export function PowerBIReportView({ reportId, reportName, onSaveReport }: PowerBIReportViewProps) {
  const [isCustomizing, setIsCustomizing] = useState(false)
  const [activeTab, setActiveTab] = useState("scope")
  const [isVisualEditMode, setIsVisualEditMode] = useState(false)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [newReportName, setNewReportName] = useState("")
  const { toast } = useToast()

  const [currentFilters, setCurrentFilters] = useState({
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    filterBy: "organization",
    value: "All",
  })

  // Always include 'organization' as a default attribute
  const [selectedAttributes, setSelectedAttributes] = useState<string[]>(["organization"])

  // Helper: get possible values for a given attribute
  const getFilterValues = (filterType: string) => {
    switch (filterType) {
      case "department":
        return ["Engineering", "Sales", "Marketing", "Finance", "Human Resources", "Operations", "Customer Support"]
      case "jobLevel":
        return ["Individual Contributor", "Senior IC", "Team Lead", "Manager", "Senior Manager", "Director"]
      case "location":
        return ["Seattle, WA", "New York, NY", "Austin, TX", "San Francisco, CA", "Chicago, IL", "Boston, MA"]
      case "manager":
        return ["All Managers"]
      case "salary":
        return ["A", "B", "C", "D"]
      case "performance":
        return ["1", "2", "3", "4", "5"]
      case "tenure":
        return ["<1 year", "1-3 years", "3-5 years", ">5 years"]
      case "team":
        return ["Product Engineering", "Platform", "Data Science", "DevOps", "Frontend", "Backend", "Mobile"]
      default:
        return ["All"]
    }
  }

  const handleCustomizeClick = () => {
    setIsCustomizing(true)
  }

  const handleCloseCustomization = () => {
    setIsCustomizing(false)
    setIsVisualEditMode(false)
  }

  const handleApplyFilters = (filters: any, attributes?: string[]) => {
    setCurrentFilters(filters)
    if (attributes) setSelectedAttributes(attributes)
    setHasUnsavedChanges(true)
    toast({
      title: "Filters Applied",
      description: "Report data has been updated with new filters",
    })
  }

  const handleEnterVisualMode = () => {
    setIsVisualEditMode(true)
    toast({
      title: "Visual Edit Mode",
      description: "You can now modify charts and layouts using Power BI tools",
    })
  }

  const handleSaveChanges = () => {
    setHasUnsavedChanges(false)
    toast({
      title: "Changes Saved",
      description: "Your report modifications have been saved",
    })
  }

  const handleSaveAsNew = () => {
    setShowSaveDialog(true)
  }

  const handleConfirmSaveAsNew = () => {
    if (newReportName.trim()) {
      const newReport = {
        id: `custom-${Date.now()}`,
        name: newReportName,
        category: "my",
        type: "Custom Report",
        lastModified: "Just now",
        owner: "You",
        description: `Custom report based on ${reportName}`,
        tags: ["Custom", "AI Adoption"],
        thumbnail: "/images/powerbi-report.png",
        pages: 3,
        isCustom: true,
      }

      if (onSaveReport) {
        onSaveReport(newReport)
      }

      setShowSaveDialog(false)
      setNewReportName("")
      setHasUnsavedChanges(false)

      toast({
        title: "Report Saved",
        description: `"${newReportName}" has been saved to your reports`,
      })
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Report Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Copilot adoption report</h1>
            <div className="flex items-center space-x-2 mt-1">
              <Badge variant="secondary" className="text-xs">
                By Viva Insights
              </Badge>
              <span className="text-sm text-gray-500">Last updated: 2 minutes ago</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {/* Save Dropdown - only show if has changes */}
          {hasUnsavedChanges && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  Save
                  <ChevronDown className="h-4 w-4 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleSaveChanges}>Save</DropdownMenuItem>
                <DropdownMenuItem onClick={handleSaveAsNew}>Save as copy</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          {/* Action Buttons */}
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="h-4 w-4 mr-2" />
            Publish
          </Button>
          <Button variant="outline" size="sm">
            <Bookmark className="h-4 w-4" />
          </Button>
          {/* Customize Button */}
          {!isCustomizing && (
            <Button onClick={handleCustomizeClick} className="bg-blue-600 hover:bg-blue-700">
              <Settings className="h-4 w-4 mr-2" />
              Customize
            </Button>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Refresh Data</DropdownMenuItem>
              <DropdownMenuItem>View Details</DropdownMenuItem>
              <DropdownMenuItem>Report Settings</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      {/* Main Content and Customization Panel Side-by-Side */}
      <div className="flex flex-1 h-full">
        {/* Power BI Report Content */}
        <div className="flex-1">
          <div className="h-full bg-[#f5f6fa] rounded-lg shadow-sm border border-gray-200 p-6">
            {/* Summary Section */}
            <div className="mb-6">
              <div className="flex items-center mb-1">
                <span className="text-2xl font-bold text-gray-900 mr-2">Copilot adoption summary</span>
                <span className="text-blue-600"><i className="fas fa-info-circle" /></span>
              </div>
              <div className="text-gray-600 mb-4">Get an overview of Microsoft 365 Copilot adoption across the company.</div>
              {/* Filters Row */}
              <div className="flex flex-wrap items-end gap-4 bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Start and end date (week of)</label>
                  <div className="flex gap-2">
                    <Input type="date" value={currentFilters.startDate} className="h-8 text-sm" readOnly />
                    <Input type="date" value={currentFilters.endDate} className="h-8 text-sm" readOnly />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Filter by</label>
                  <Select
                    value={currentFilters.filterBy}
                    onValueChange={(val) => setCurrentFilters((prev) => ({ ...prev, filterBy: val, value: "" }))}
                    disabled={selectedAttributes.length === 0}
                  >
                    <SelectTrigger className="h-8 text-sm min-w-[120px]">
                      <SelectValue placeholder={selectedAttributes.length === 0 ? "Select attribute(s) in panel" : "Select attribute"} />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedAttributes
                        .concat(selectedAttributes.includes("organization") ? [] : ["organization"]) // ensure 'organization' is always present
                        .filter((attr, idx, arr) => arr.indexOf(attr) === idx) // dedupe
                        .map((attr) => (
                          <SelectItem key={attr} value={attr}>
                            {ATTRIBUTE_LABELS[attr] || (attr.charAt(0).toUpperCase() + attr.slice(1))}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Value</label>
                  <Select
                    value={currentFilters.value}
                    onValueChange={(val) => setCurrentFilters((prev) => ({ ...prev, value: val }))}
                    disabled={!currentFilters.filterBy}
                  >
                    <SelectTrigger className="h-8 text-sm min-w-[100px]">
                      <SelectValue placeholder={!currentFilters.filterBy ? "Select attribute first" : "Select value"} />
                    </SelectTrigger>
                    <SelectContent>
                      {currentFilters.filterBy && getFilterValues(currentFilters.filterBy).map((val) => (
                        <SelectItem key={val} value={val}>
                          {val}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="ml-auto text-sm text-gray-700 font-medium flex items-center gap-2">
                  <span className="font-semibold text-gray-900">62K total people</span>
                  <BarChart3 className="h-5 w-5 text-blue-600" />
                </div>
                <div className="text-gray-400 ml-2 flex items-center gap-1">
                  <Settings className="h-4 w-4" />
                  Settings
                </div>
              </div>
            </div>
            {/* Metrics Cards Grid */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              {/* Copilot adoption rate */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex flex-col items-center">
                <div className="w-28 h-28 flex items-center justify-center mb-2">
                  {/* Placeholder for donut chart */}
                  <div className="relative w-full h-full flex items-center justify-center">
                    <svg width="100" height="100" viewBox="0 0 36 36" className="block">
                      <path d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#e5e7eb" strokeWidth="3" />
                      <path d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831" fill="none" stroke="#2563eb" strokeWidth="3" strokeDasharray="96, 100" />
                    </svg>
                    <span className="absolute text-2xl font-bold text-gray-900">96%</span>
                  </div>
                </div>
                <div className="text-sm font-medium text-gray-700 mb-1">Copilot adoption rate</div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-600 inline-block" />Active Copilot users</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gray-300 inline-block" />Copilot licensed users with no activity</span>
                </div>
              </div>
              {/* Copilot activation steps */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="text-sm font-medium text-gray-700 mb-2">Copilot activation steps</div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs">
                    <span>Copilot licensed users</span>
                    <span className="font-semibold text-gray-900">62K</span>
                  </div>
                  <div className="w-full h-2 bg-blue-100 rounded-full mb-1">
                    <div className="h-2 bg-blue-600 rounded-full" style={{ width: '100%' }} />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span>Active Copilot users</span>
                    <span className="font-semibold text-gray-900">59K</span>
                  </div>
                  <div className="w-full h-2 bg-blue-100 rounded-full">
                    <div className="h-2 bg-blue-600 rounded-full" style={{ width: '95%' }} />
                  </div>
                </div>
                <div className="mt-2 text-xs text-blue-700 cursor-pointer">Customize definition</div>
              </div>
              {/* Change in active Copilot users */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-gray-700">Change in active Copilot users in the past month</div>
                  <div className="flex items-center gap-1 text-xs text-blue-700">
                    <ArrowDown className="h-3 w-3 text-blue-700" />
                    Decreased
                  </div>
                </div>
                <div className="text-2xl font-bold text-blue-700 mb-1">18.3%</div>
                {/* Placeholder for line chart */}
                <div className="h-20 w-full flex items-end">
                  <svg width="100%" height="60" viewBox="0 0 120 60">
                    <polyline fill="none" stroke="#2563eb" strokeWidth="2" points="0,40 30,35 60,30 90,25 120,20" />
                  </svg>
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Apr 14</span>
                  <span>Apr 28</span>
                  <span>May 12</span>
                </div>
              </div>
            </div>
            {/* Secondary Cards Grid */}
            <div className="grid grid-cols-4 gap-4 mb-4">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="text-xs text-gray-500 mb-1">Top used app with Copilot</div>
                <div className="font-medium text-blue-700 mb-1 cursor-pointer">Copilot Chat (work)</div>
                <div className="text-xs text-gray-500">Copilot within Copilot Chat (work) was used the most number of times by employees.</div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="text-xs text-gray-500 mb-1">Top action taken using Copilot</div>
                <div className="font-medium text-blue-700 mb-1 cursor-pointer">Copilot actions taken in Copilot Chat...</div>
                <div className="text-xs text-gray-500">Copilot was used 1472K times in Copilot Chat (work) prompts submitted.</div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="text-xs text-gray-500 mb-1">Organization with highest Copilot usage</div>
                <div className="font-medium text-blue-700 mb-1 cursor-pointer">Sales</div>
                <div className="text-xs text-gray-500">Copilot was used the most by employees in this organization.</div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="text-xs text-gray-500 mb-1">Learn more about who makes up:</div>
                <div className="text-xs text-gray-500 mb-1">Copilot licensed users and active Copilot users.</div>
                <div className="font-medium text-blue-700 cursor-pointer">View glossary</div>
              </div>
            </div>
            {/* Footer Navigation */}
            <div className="flex justify-end mt-4">
              <div className="text-blue-700 text-sm font-medium cursor-pointer">How does Copilot usage compare across groups? <ArrowRight className="inline h-4 w-4 ml-1" /></div>
            </div>
          </div>
        </div>
        {/* Customization Panel as right sidebar */}
        {isCustomizing && (
          <div className="w-96 bg-white border-l border-gray-200 shadow-2xl flex flex-col h-full">
            <CustomizationPanel
              activeTab={activeTab}
              onTabChange={setActiveTab}
              currentFilters={currentFilters}
              onApplyFilters={(filters) => handleApplyFilters(filters, undefined)}
              onEnterVisualMode={handleEnterVisualMode}
              isVisualEditMode={isVisualEditMode}
              onClose={handleCloseCustomization}
              hasUnsavedChanges={hasUnsavedChanges}
              onSaveChanges={handleSaveChanges}
              onSaveAsNew={handleSaveAsNew}
              setSelectedAttributes={setSelectedAttributes}
            />
          </div>
        )}
      </div>
      {/* Save As New Dialog */}
      <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Save Report Copy</DialogTitle>
            <DialogDescription>
              Enter a name for your customized report. This will create a new report in your "My Reports" section.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={newReportName}
                onChange={(e) => setNewReportName(e.target.value)}
                className="col-span-3"
                placeholder="Enter report name..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSaveDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmSaveAsNew} disabled={!newReportName.trim()}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
