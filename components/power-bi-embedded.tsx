"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Edit, Eye, Save, Share, Download, Star, StarOff, Maximize2, RotateCcw } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface PowerBIEmbeddedProps {
  report: any
  onClose: () => void
  onToggleFavorite: () => void
  onSaveReport?: (reportConfig: any) => void
}

export function PowerBIEmbedded({ report, onClose, onToggleFavorite, onSaveReport }: PowerBIEmbeddedProps) {
  const { toast } = useToast()
  const reportContainerRef = useRef<HTMLDivElement>(null)
  const [isEditMode, setIsEditMode] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [powerBIReport, setPowerBIReport] = useState<any>(null)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)

  // Power BI configuration
  const powerBIConfig = {
    type: "report",
    id: report.reportId,
    embedUrl: `https://app.powerbi.com/reportEmbed?reportId=${report.reportId}&groupId=${report.workspaceId}`,
    accessToken: "YOUR_ACCESS_TOKEN", // This would come from your backend
    tokenType: 1, // models.TokenType.Embed
    permissions: isEditMode ? 7 : 4, // All permissions for edit, Read for view
    viewMode: isEditMode ? 1 : 0, // Edit mode vs View mode
    settings: {
      panes: {
        filters: {
          expanded: isEditMode,
          visible: true,
        },
        pageNavigation: {
          visible: true,
        },
        visualizations: {
          expanded: isEditMode,
          visible: isEditMode,
        },
        fields: {
          expanded: isEditMode,
          visible: isEditMode,
        },
      },
      bars: {
        statusBar: {
          visible: true,
        },
        actionBar: {
          visible: isEditMode,
        },
      },
      layoutType: 0, // models.LayoutType.MobilePortrait for mobile
      customLayout: {
        displayOption: 2, // models.DisplayOption.FitToPage
      },
      background: 2, // models.BackgroundType.Transparent
    },
  }

  useEffect(() => {
    const loadPowerBI = async () => {
      if (!reportContainerRef.current) return

      try {
        // In a real implementation, you would load the Power BI JavaScript SDK
        // For demo purposes, we'll simulate the embedding
        setIsLoading(true)

        // Simulate Power BI SDK loading
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Mock Power BI report object
        const mockReport = {
          id: report.reportId,
          displayName: report.name,
          isReadOnly: !isEditMode,
          on: (event: string, callback: Function) => {
            // Mock event handlers
            if (event === "loaded") {
              setTimeout(callback, 500)
            } else if (event === "rendered") {
              setTimeout(callback, 800)
            } else if (event === "dataSelected") {
              // Handle data selection events
            } else if (event === "saved") {
              setHasUnsavedChanges(false)
              callback()
            }
          },
          off: (event: string) => {
            // Remove event handlers
          },
          switchMode: async (mode: string) => {
            setIsEditMode(mode === "edit")
            return Promise.resolve()
          },
          save: async () => {
            setHasUnsavedChanges(false)
            return Promise.resolve()
          },
          saveAs: async (saveAsParameters: any) => {
            return Promise.resolve({ id: "new-report-id" })
          },
          reload: async () => {
            return Promise.resolve()
          },
          refresh: async () => {
            return Promise.resolve()
          },
          updateSettings: async (settings: any) => {
            return Promise.resolve()
          },
        }

        setPowerBIReport(mockReport)
        setIsLoading(false)

        // Set up event listeners for changes
        mockReport.on("loaded", () => {
          console.log("Report loaded")
        })

        mockReport.on("rendered", () => {
          console.log("Report rendered")
        })

        // Listen for changes in edit mode
        if (isEditMode) {
          // Mock change detection
          const changeInterval = setInterval(() => {
            if (isEditMode && Math.random() > 0.8) {
              setHasUnsavedChanges(true)
            }
          }, 5000)

          return () => clearInterval(changeInterval)
        }
      } catch (error) {
        console.error("Error loading Power BI report:", error)
        setIsLoading(false)
      }
    }

    loadPowerBI()
  }, [isEditMode, report.reportId])

  const handleToggleEditMode = async () => {
    if (hasUnsavedChanges) {
      const confirmDiscard = window.confirm("You have unsaved changes. Do you want to discard them?")
      if (!confirmDiscard) return
    }

    try {
      if (powerBIReport) {
        await powerBIReport.switchMode(isEditMode ? "view" : "edit")
        setIsEditMode(!isEditMode)
        setHasUnsavedChanges(false)

        toast({
          title: isEditMode ? "Switched to View Mode" : "Switched to Edit Mode",
          description: isEditMode ? "You can now view the report" : "You can now edit filters, visuals, and data scope",
        })
      }
    } catch (error) {
      console.error("Error switching modes:", error)
      toast({
        title: "Error",
        description: "Failed to switch modes. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleSaveChanges = async () => {
    try {
      if (powerBIReport) {
        await powerBIReport.save()
        setHasUnsavedChanges(false)
        toast({
          title: "Changes Saved",
          description: "Your report changes have been saved successfully",
        })
      }
    } catch (error) {
      console.error("Error saving report:", error)
      toast({
        title: "Save Failed",
        description: "Failed to save changes. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleSaveAsNewReport = async () => {
    try {
      if (powerBIReport && onSaveReport) {
        const saveAsParams = {
          name: `${report.name} (Custom)`,
          targetWorkspaceId: report.workspaceId,
        }

        const result = await powerBIReport.saveAs(saveAsParams)

        const newReportConfig = {
          ...report,
          id: result.id,
          name: saveAsParams.name,
          category: "my",
          isCustomized: true,
          originalReportId: report.id,
          createdAt: new Date().toISOString().split("T")[0],
        }

        onSaveReport(newReportConfig)
        setHasUnsavedChanges(false)

        toast({
          title: "Report Saved",
          description: `"${saveAsParams.name}" has been saved to your reports`,
        })
      }
    } catch (error) {
      console.error("Error saving as new report:", error)
      toast({
        title: "Save Failed",
        description: "Failed to save as new report. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleDiscardChanges = async () => {
    try {
      if (powerBIReport) {
        await powerBIReport.reload()
        setHasUnsavedChanges(false)
        toast({
          title: "Changes Discarded",
          description: "All unsaved changes have been discarded",
        })
      }
    } catch (error) {
      console.error("Error discarding changes:", error)
    }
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
                Back to Reports
              </Button>
              <div className="flex items-center space-x-2">
                <h1 className="text-lg font-semibold text-gray-900">{report.name}</h1>
                <Badge variant={isEditMode ? "default" : "secondary"}>{isEditMode ? "Edit Mode" : "View Mode"}</Badge>
                {hasUnsavedChanges && <Badge variant="destructive">Unsaved Changes</Badge>}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {/* Edit Mode Controls */}
              {isEditMode && (
                <>
                  <Button variant="outline" size="sm" onClick={handleDiscardChanges} disabled={!hasUnsavedChanges}>
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Discard
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleSaveChanges} disabled={!hasUnsavedChanges}>
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                  <Button size="sm" onClick={handleSaveAsNewReport}>
                    <Download className="h-4 w-4 mr-2" />
                    Save as New
                  </Button>
                </>
              )}

              {/* View Mode Controls */}
              {!isEditMode && (
                <>
                  <Button variant="ghost" size="icon" onClick={onToggleFavorite} className="h-9 w-9">
                    {report.favorite ? (
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ) : (
                      <StarOff className="h-4 w-4" />
                    )}
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </>
              )}

              {/* Toggle Edit Mode */}
              <Button variant={isEditMode ? "secondary" : "default"} size="sm" onClick={handleToggleEditMode}>
                {isEditMode ? (
                  <>
                    <Eye className="h-4 w-4 mr-2" />
                    View Mode
                  </>
                ) : (
                  <>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Report
                  </>
                )}
              </Button>

              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Edit Mode Instructions */}
      {isEditMode && (
        <div className="bg-blue-50 border-b border-blue-200 px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-blue-900">Edit Mode Active</span>
              <span className="text-sm text-blue-700">
                Use Power BI's native tools to customize filters, visuals, and data scope
              </span>
            </div>
            <div className="flex items-center space-x-4 text-sm text-blue-700">
              <span>• Modify filters and slicers</span>
              <span>• Change chart types</span>
              <span>• Add new visuals</span>
              <span>• Customize formatting</span>
            </div>
          </div>
        </div>
      )}

      {/* Power BI Report Container */}
      <main className="flex-1 relative">
        {isLoading && (
          <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10">
            <div className="text-center">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-gray-600">Loading Power BI Report...</p>
            </div>
          </div>
        )}

        {/* This is where the actual Power BI report would be embedded */}
        <div ref={reportContainerRef} className="w-full h-full min-h-[600px] bg-gray-50">
          {/* Mock Power BI Interface */}
          <div className="w-full h-full flex">
            {/* Main Report Area */}
            <div className="flex-1 bg-white">
              {/* Mock Power BI Toolbar (only visible in edit mode) */}
              {isEditMode && (
                <div className="border-b border-gray-200 bg-gray-50 px-4 py-2">
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="font-medium">File</span>
                    <span>View</span>
                    <span>Mobile layout</span>
                    <span>Open data model</span>
                    <span>Explore this data</span>
                    <span>Data/drill</span>
                    <span>Textbox</span>
                    <span>Shapes</span>
                    <span>Buttons</span>
                    <span>Visual interactions</span>
                    <span>Pin to dashboard</span>
                  </div>
                </div>
              )}

              {/* Report Content Area */}
              <div className="p-6">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-k6wpFLmS6nQkp9tFqLmq3iQ2ANBLDm.png"
                  alt="Power BI Report Interface"
                  className="w-full h-auto rounded-lg border border-gray-200"
                />
              </div>
            </div>

            {/* Power BI Side Panels (only visible in edit mode) */}
            {isEditMode && (
              <div className="w-80 border-l border-gray-200 bg-white">
                {/* Visualizations Panel */}
                <div className="p-4 border-b border-gray-200">
                  <h3 className="font-medium text-gray-900 mb-3">Visualizations</h3>
                  <div className="grid grid-cols-4 gap-2">
                    {/* Mock visualization icons */}
                    {Array.from({ length: 16 }).map((_, i) => (
                      <div key={i} className="w-8 h-8 bg-blue-100 rounded border border-blue-200" />
                    ))}
                  </div>
                </div>

                {/* Fields Panel */}
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 mb-3">Fields</h3>
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">📊 Copilot Data</div>
                    <div className="text-sm text-gray-600">👥 User Information</div>
                    <div className="text-sm text-gray-600">📅 Date Dimensions</div>
                    <div className="text-sm text-gray-600">🏢 Organization</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Status Bar */}
      <footer className="border-t border-gray-100 bg-gray-50 px-6 py-2">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-4">
            <span>Microsoft Power BI</span>
            {isEditMode && <span>• Edit Mode</span>}
            {hasUnsavedChanges && <span>• Unsaved Changes</span>}
          </div>
          <div className="flex items-center space-x-2">
            <span>100%</span>
            <div className="w-4 h-4 bg-blue-600 rounded-sm" />
          </div>
        </div>
      </footer>
    </div>
  )
}
