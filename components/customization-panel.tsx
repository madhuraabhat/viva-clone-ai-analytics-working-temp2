"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Calendar,
  Filter,
  Users,
  Palette,
  Plus,
  X,
  Check,
  AlertCircle,
  Lock,
  Search,
  Settings,
  Eye,
  ArrowRight,
} from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"

interface CustomizationPanelProps {
  activeTab: string
  onTabChange: (tab: string) => void
  currentFilters: any
  onApplyFilters: (filters: any, attributes?: string[]) => void
  onEnterVisualMode: () => void
  isVisualEditMode: boolean
  onClose: () => void
  hasUnsavedChanges: boolean
  onSaveChanges: () => void
  onSaveAsNew: () => void
  setSelectedAttributes?: (attributes: string[]) => void
}

export function CustomizationPanel({
  activeTab,
  onTabChange,
  currentFilters,
  onApplyFilters,
  onEnterVisualMode,
  isVisualEditMode,
  onClose,
  hasUnsavedChanges,
  onSaveChanges,
  onSaveAsNew,
  setSelectedAttributes,
}: CustomizationPanelProps) {
  const [tempFilters, setTempFilters] = useState(currentFilters)
  const [selectedAttributes, setLocalSelectedAttributes] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [employeeFilters, setEmployeeFilters] = useState([{ id: 1, filterBy: "Organization", value: "Contoso Corp" }])
  const [filtersApplied, setFiltersApplied] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)

  // Initial state for comparison
  const [initialState, setInitialState] = useState({
    tempFilters: currentFilters,
    selectedAttributes: [],
    employeeFilters: [{ id: 1, filterBy: "Organization", value: "Contoso Corp" }],
  })

  // Available attributes with access control
  const availableAttributes = [
    { id: "department", name: "Department", hasAccess: true, description: "Filter by organizational department" },
    { id: "jobLevel", name: "Job Level", hasAccess: true, description: "Filter by employee job level" },
    { id: "location", name: "Location", hasAccess: true, description: "Filter by office location" },
    {
      id: "manager",
      name: "Manager",
      hasAccess: false,
      description: "Filter by direct manager (requires admin approval)",
    },
    { id: "salary", name: "Salary Band", hasAccess: false, description: "Filter by salary range (restricted)" },
    {
      id: "performance",
      name: "Performance Rating",
      hasAccess: false,
      description: "Filter by performance scores (HR only)",
    },
    { id: "tenure", name: "Tenure", hasAccess: true, description: "Filter by years at company" },
    { id: "team", name: "Team", hasAccess: true, description: "Filter by specific team" },
  ]

  const filteredAttributes = availableAttributes.filter((attr) =>
    attr.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  // Check for changes
  useEffect(() => {
    const currentState = {
      tempFilters,
      selectedAttributes,
      employeeFilters,
    }

    const hasStateChanged =
      JSON.stringify(currentState.tempFilters) !== JSON.stringify(initialState.tempFilters) ||
      JSON.stringify(currentState.selectedAttributes) !== JSON.stringify(initialState.selectedAttributes) ||
      JSON.stringify(currentState.employeeFilters) !== JSON.stringify(initialState.employeeFilters)

    setHasChanges(hasStateChanged)
  }, [tempFilters, selectedAttributes, employeeFilters, initialState])

  const handleApplyFilters = () => {
    // Always pass startDate and endDate from tempFilters
    onApplyFilters(
      {
        ...tempFilters,
        startDate: tempFilters.startDate,
        endDate: tempFilters.endDate,
      },
      selectedAttributes
    )
    if (setSelectedAttributes) setSelectedAttributes(selectedAttributes)
    setFiltersApplied(true)
    // Update initial state after applying
    setInitialState({
      tempFilters,
      selectedAttributes,
      employeeFilters,
    })
    setHasChanges(false)
  }

  const handleAddAttribute = (attributeId: string) => {
    if (!selectedAttributes.includes(attributeId)) {
      setLocalSelectedAttributes([...selectedAttributes, attributeId])
    }
  }

  const handleRemoveAttribute = (attributeId: string) => {
    setLocalSelectedAttributes(selectedAttributes.filter((id) => id !== attributeId))
  }

  const handleRequestAccess = (attributeName: string) => {
    alert(`Access request sent for "${attributeName}". You'll be notified when approved.`)
  }

  const handleGoToVisualEdits = () => {
    onTabChange("visuals")
  }

  const getFilterValues = (filterType: string) => {
    switch (filterType) {
      case "Organization":
        return ["Contoso Corp", "Fabrikam Inc", "Adventure Works", "Northwind Traders", "Wide World Importers"]
      case "Department":
        return ["Engineering", "Sales", "Marketing", "Finance", "Human Resources", "Operations", "Customer Support"]
      case "Location":
        return ["Seattle, WA", "New York, NY", "Austin, TX", "San Francisco, CA", "Chicago, IL", "Boston, MA"]
      case "JobLevel":
        return ["Individual Contributor", "Senior IC", "Team Lead", "Manager", "Senior Manager", "Director"]
      case "Team":
        return ["Product Engineering", "Platform", "Data Science", "DevOps", "Frontend", "Backend", "Mobile"]
      default:
        return ["All"]
    }
  }

  return (
    <div className="w-96 bg-white border-l border-gray-200 shadow-2xl flex flex-col h-full">
      {/* Panel Header */}
      <div className="border-b border-gray-100 p-4 flex-shrink-0">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold text-gray-900">Customize Report</h2>
          <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
            <X className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-sm text-gray-600">Modify data scope and visual appearance to create your custom view</p>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={onTabChange} className="flex-1 flex flex-col">
        <div className="flex-shrink-0 px-4 pt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="scope" className="flex items-center space-x-2">
              <Filter className="h-4 w-4" />
              <span>Filters & Scope</span>
            </TabsTrigger>
            <TabsTrigger value="visuals" className="flex items-center space-x-2">
              <Palette className="h-4 w-4" />
              <span>Visuals</span>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Tab Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <TabsContent value="scope" className="p-4 space-y-4 mt-0">
            {/* Time Range Section */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <h3 className="text-sm font-semibold text-gray-900">Time Range</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <Label className="text-xs">Start Date</Label>
                  <Input
                    type="date"
                    value={tempFilters.startDate}
                    onChange={(e) => setTempFilters({ ...tempFilters, startDate: e.target.value })}
                    className="h-8 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">End Date</Label>
                  <Input
                    type="date"
                    value={tempFilters.endDate}
                    onChange={(e) => setTempFilters({ ...tempFilters, endDate: e.target.value })}
                    className="h-8 text-sm"
                  />
                </div>
              </div>
              <div className="flex space-x-1">
                <Button variant="outline" size="sm" className="text-xs h-7 bg-transparent">
                  Last 30 days
                </Button>
                <Button variant="outline" size="sm" className="text-xs h-7 bg-transparent">
                  Last 90 days
                </Button>
                <Button variant="outline" size="sm" className="text-xs h-7 bg-transparent">
                  YTD
                </Button>
              </div>
            </div>

            <Separator />

            {/* Employee Group Filters */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <h3 className="text-sm font-semibold text-gray-900">Employee Groups</h3>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setEmployeeFilters([
                      ...employeeFilters,
                      { id: Date.now(), filterBy: "Department", value: "Engineering" },
                    ])
                  }
                  className="h-6 text-xs bg-transparent"
                >
                  <Plus className="h-3 w-3 mr-1" />
                  Add
                </Button>
              </div>

              {/* Filter Logic Indicator */}
              {employeeFilters.length > 1 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full" />
                    <span className="text-xs font-medium text-blue-900">
                      Using AND logic: All conditions must be met
                    </span>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                {employeeFilters.map((filter, index) => (
                  <div key={filter.id} className="flex items-center space-x-2">
                    {index > 0 && <div className="text-xs font-medium text-gray-600 w-8 text-center">AND</div>}
                    <div className="flex-1 grid grid-cols-2 gap-2">
                      <Select
                        value={filter.filterBy}
                        onValueChange={(value) => {
                          const updated = employeeFilters.map((f) =>
                            f.id === filter.id ? { ...f, filterBy: value, value: getFilterValues(value)[0] } : f,
                          )
                          setEmployeeFilters(updated)
                        }}
                      >
                        <SelectTrigger className="h-7 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Organization">Organization</SelectItem>
                          <SelectItem value="Department">Department</SelectItem>
                          <SelectItem value="Location">Location</SelectItem>
                          <SelectItem value="JobLevel">Job Level</SelectItem>
                          <SelectItem value="Team">Team</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select
                        value={filter.value}
                        onValueChange={(value) => {
                          const updated = employeeFilters.map((f) => (f.id === filter.id ? { ...f, value } : f))
                          setEmployeeFilters(updated)
                        }}
                      >
                        <SelectTrigger className="h-7 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {getFilterValues(filter.filterBy).map((value) => (
                            <SelectItem key={value} value={value}>
                              {value}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {employeeFilters.length > 1 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setEmployeeFilters(employeeFilters.filter((f) => f.id !== filter.id))}
                        className="h-7 w-7 p-0"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Add Attribute Filters */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Plus className="h-4 w-4" />
                  <h3 className="text-sm font-semibold text-gray-900">Additional Attributes</h3>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {selectedAttributes.length} selected
                </Badge>
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-2 top-2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search attributes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 h-8 text-sm"
                />
              </div>

              {/* Attribute List */}
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {filteredAttributes.map((attr) => (
                  <div
                    key={attr.id}
                    className={`flex items-center justify-between p-2 rounded-lg border ${
                      attr.hasAccess ? "border-gray-200 hover:bg-gray-50" : "border-gray-100 bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center space-x-2 flex-1">
                      <Checkbox
                        checked={selectedAttributes.includes(attr.id)}
                        onCheckedChange={(checked) => {
                          if (attr.hasAccess) {
                            if (checked) {
                              handleAddAttribute(attr.id)
                            } else {
                              handleRemoveAttribute(attr.id)
                            }
                          }
                        }}
                        disabled={!attr.hasAccess}
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className={`text-sm font-medium ${!attr.hasAccess ? "text-gray-400" : ""}`}>
                            {attr.name}
                          </span>
                          {!attr.hasAccess && <Lock className="h-3 w-3 text-gray-400" />}
                        </div>
                        <p className={`text-xs ${!attr.hasAccess ? "text-gray-400" : "text-gray-500"}`}>
                          {attr.description}
                        </p>
                      </div>
                    </div>
                    {!attr.hasAccess && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-6 text-xs bg-transparent"
                        onClick={() => handleRequestAccess(attr.name)}
                      >
                        Request
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              {/* Selected Attributes */}
              {selectedAttributes.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-medium text-gray-700">Active Attributes:</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedAttributes.map((attrId) => {
                      const attr = availableAttributes.find((a) => a.id === attrId)
                      return (
                        <Badge key={attrId} variant="secondary" className="text-xs">
                          {attr?.name}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveAttribute(attrId)}
                            className="h-4 w-4 p-0 ml-1"
                          >
                            <X className="h-2 w-2" />
                          </Button>
                        </Badge>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            <Separator />

            {/* Apply Filters Section - Fully integrated */}
            <div className="space-y-3">
              {!filtersApplied ? (
                <Button onClick={handleApplyFilters} className="w-full" disabled={!hasChanges}>
                  <Check className="h-4 w-4 mr-2" />
                  Apply All Filters
                </Button>
              ) : (
                <div className="space-y-3">
                  {/* Applied Status - integrated styling */}
                  <div className="flex items-center justify-center space-x-2 text-green-700 bg-green-50 rounded-md p-2 border border-green-200">
                    <Check className="h-4 w-4" />
                    <span className="text-sm font-medium">Applied</span>
                  </div>

                  {/* Go to Visual Edits Button - integrated styling */}
                  <Button onClick={handleGoToVisualEdits} variant="outline" className="w-full bg-transparent">
                    <ArrowRight className="h-4 w-4 mr-2" />
                    Go to Visual Edits
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="visuals" className="p-4 space-y-4 mt-0">
            {/* Info Banner: Data scope will be locked */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start gap-3 mb-4">
              <AlertCircle className="h-5 w-5 text-blue-500 mt-0.5" />
              <div>
                <div className="font-medium text-blue-800">Data scope will be locked</div>
                <div className="text-xs text-blue-700">Visual editing will use the current filter settings. Apply any data scope changes first.</div>
              </div>
            </div>
            <div className="bg-white border rounded-lg p-4 flex flex-col items-center">
              <img src="/images/pbi-visuals-demo.png" alt="Power BI Visualizations" className="max-w-[250px] w-full h-auto rounded border" />
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
