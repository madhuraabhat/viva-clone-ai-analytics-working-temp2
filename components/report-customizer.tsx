"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ArrowLeft, Save, Database, Palette, Layout } from "lucide-react"
import { DataScopeCustomizer } from "@/components/data-scope-customizer"
import { VisualCustomizer } from "@/components/visual-customizer"
import { PageManager } from "@/components/page-manager"
import { useToast } from "@/hooks/use-toast"

interface ReportCustomizerProps {
  report: any
  onClose: () => void
  onSave: (customizedReport: any) => void
}

export function ReportCustomizer({ report, onClose, onSave }: ReportCustomizerProps) {
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("data")
  const [reportName, setReportName] = useState(`${report.name} (Custom)`)
  const [reportDescription, setReportDescription] = useState(report.description)
  const [saveDialogOpen, setSaveDialogOpen] = useState(false)

  // Data scope customization state
  const [dataScope, setDataScope] = useState({
    startDate: "2/18/2024",
    endDate: "5/12/2024",
    groupBy: "Organization",
    filterBy: "Organization",
    value: "All",
    departments: [],
    dateRange: "custom",
    measures: ["Active Copilot users", "Total actions"],
  })

  // Visual customization state
  const [visualConfig, setVisualConfig] = useState({
    theme: "default",
    primaryColor: "#4F46E5",
    secondaryColor: "#8B5CF6",
    backgroundColor: "#FFFFFF",
    fontFamily: "Inter",
    fontSize: "medium",
    showGrid: true,
    showLegend: true,
    chartAnimations: true,
  })

  // Page management state
  const [pages, setPages] = useState([
    { id: 1, name: "Overview", visible: true, charts: ["users-chart", "actions-chart"] },
    { id: 2, name: "Department Analysis", visible: true, charts: ["dept-breakdown"] },
    { id: 3, name: "Trends", visible: true, charts: ["trend-analysis"] },
    { id: 4, name: "ROI Analysis", visible: false, charts: ["roi-chart"] },
  ])

  const handleSaveReport = () => {
    const customizedReport = {
      ...report,
      id: `custom-${Date.now()}`,
      name: reportName,
      description: reportDescription,
      category: "my",
      isCustomized: true,
      originalReportId: report.id,
      customizations: {
        dataScope,
        visualConfig,
        pages,
      },
      createdAt: new Date().toISOString().split("T")[0],
    }

    onSave(customizedReport)
    toast({
      title: "Report customized",
      description: `"${reportName}" has been saved to your reports`,
    })
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={onClose} className="h-9">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Report
              </Button>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Customize Report</h1>
                <p className="text-sm text-gray-500">Modify data scope and visual appearance</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={() => setSaveDialogOpen(true)}>
                <Save className="h-4 w-4 mr-2" />
                Save as New Report
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-gray-50/30">
        <div className="max-w-[1400px] mx-auto p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="bg-gray-100/50 p-1 h-auto">
              <TabsTrigger
                value="data"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2 text-sm"
              >
                <Database className="h-4 w-4 mr-2" />
                Data Scope
              </TabsTrigger>
              <TabsTrigger
                value="visual"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2 text-sm"
              >
                <Palette className="h-4 w-4 mr-2" />
                Visual Design
              </TabsTrigger>
              <TabsTrigger
                value="pages"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2 text-sm"
              >
                <Layout className="h-4 w-4 mr-2" />
                Page Management
              </TabsTrigger>
            </TabsList>

            <TabsContent value="data" className="space-y-6">
              <DataScopeCustomizer dataScope={dataScope} onDataScopeChange={setDataScope} originalReport={report} />
            </TabsContent>

            <TabsContent value="visual" className="space-y-6">
              <VisualCustomizer
                visualConfig={visualConfig}
                onVisualConfigChange={setVisualConfig}
                pages={pages}
                onPagesChange={setPages}
              />
            </TabsContent>

            <TabsContent value="pages" className="space-y-6">
              <PageManager pages={pages} onPagesChange={setPages} visualConfig={visualConfig} />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Save Dialog */}
      <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Save Customized Report</DialogTitle>
            <DialogDescription>Give your customized report a name and description.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="report-name">Report Name</Label>
              <Input
                id="report-name"
                value={reportName}
                onChange={(e) => setReportName(e.target.value)}
                placeholder="My Custom Report"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="report-description">Description</Label>
              <Textarea
                id="report-description"
                value={reportDescription}
                onChange={(e) => setReportDescription(e.target.value)}
                placeholder="Describe your customizations..."
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSaveDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveReport} disabled={!reportName.trim()}>
              <Save className="h-4 w-4 mr-2" />
              Save Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
