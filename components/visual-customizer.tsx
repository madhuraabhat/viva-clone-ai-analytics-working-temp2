"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { Palette, Type, Layout, BarChart3, LineChart, PieChart, AreaChart, Eye } from "lucide-react"

interface VisualCustomizerProps {
  visualConfig: any
  onVisualConfigChange: (config: any) => void
  pages: any[]
  onPagesChange: (pages: any[]) => void
}

export function VisualCustomizer({ visualConfig, onVisualConfigChange, pages, onPagesChange }: VisualCustomizerProps) {
  const [selectedChart, setSelectedChart] = useState("users-chart")

  const handleConfigUpdate = (field: string, value: any) => {
    onVisualConfigChange({
      ...visualConfig,
      [field]: value,
    })
  }

  const chartTypes = [
    { id: "bar", name: "Bar Chart", icon: BarChart3 },
    { id: "line", name: "Line Chart", icon: LineChart },
    { id: "pie", name: "Pie Chart", icon: PieChart },
    { id: "area", name: "Area Chart", icon: AreaChart },
  ]

  const colorPresets = [
    { name: "Default", primary: "#4F46E5", secondary: "#8B5CF6" },
    { name: "Ocean", primary: "#0EA5E9", secondary: "#06B6D4" },
    { name: "Forest", primary: "#10B981", secondary: "#059669" },
    { name: "Sunset", primary: "#F59E0B", secondary: "#EF4444" },
    { name: "Purple", primary: "#8B5CF6", secondary: "#A855F7" },
    { name: "Monochrome", primary: "#374151", secondary: "#6B7280" },
  ]

  return (
    <div className="space-y-6">
      <Tabs defaultValue="theme" className="space-y-6">
        <TabsList className="bg-gray-100/50 p-1 h-auto">
          <TabsTrigger value="theme" className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2">
            <Palette className="h-4 w-4 mr-2" />
            Theme & Colors
          </TabsTrigger>
          <TabsTrigger
            value="typography"
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2"
          >
            <Type className="h-4 w-4 mr-2" />
            Typography
          </TabsTrigger>
          <TabsTrigger value="charts" className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2">
            <BarChart3 className="h-4 w-4 mr-2" />
            Chart Styles
          </TabsTrigger>
          <TabsTrigger value="layout" className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2">
            <Layout className="h-4 w-4 mr-2" />
            Layout
          </TabsTrigger>
        </TabsList>

        <TabsContent value="theme" className="space-y-6">
          {/* Color Presets */}
          <Card>
            <CardHeader>
              <CardTitle>Color Themes</CardTitle>
              <CardDescription>Choose a color theme or customize your own</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {colorPresets.map((preset) => (
                  <Button
                    key={preset.name}
                    variant="outline"
                    className="h-16 flex flex-col items-center justify-center space-y-1"
                    onClick={() => {
                      handleConfigUpdate("primaryColor", preset.primary)
                      handleConfigUpdate("secondaryColor", preset.secondary)
                    }}
                  >
                    <div className="flex space-x-1">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: preset.primary }} />
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: preset.secondary }} />
                    </div>
                    <span className="text-xs">{preset.name}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Custom Colors */}
          <Card>
            <CardHeader>
              <CardTitle>Custom Colors</CardTitle>
              <CardDescription>Fine-tune your color palette</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Primary Color</Label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={visualConfig.primaryColor}
                      onChange={(e) => handleConfigUpdate("primaryColor", e.target.value)}
                      className="w-10 h-10 rounded-md border border-gray-200"
                    />
                    <Input
                      value={visualConfig.primaryColor}
                      onChange={(e) => handleConfigUpdate("primaryColor", e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Secondary Color</Label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={visualConfig.secondaryColor}
                      onChange={(e) => handleConfigUpdate("secondaryColor", e.target.value)}
                      className="w-10 h-10 rounded-md border border-gray-200"
                    />
                    <Input
                      value={visualConfig.secondaryColor}
                      onChange={(e) => handleConfigUpdate("secondaryColor", e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Background Color</Label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={visualConfig.backgroundColor}
                      onChange={(e) => handleConfigUpdate("backgroundColor", e.target.value)}
                      className="w-10 h-10 rounded-md border border-gray-200"
                    />
                    <Input
                      value={visualConfig.backgroundColor}
                      onChange={(e) => handleConfigUpdate("backgroundColor", e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="typography" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Typography Settings</CardTitle>
              <CardDescription>Customize fonts and text appearance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Font Family</Label>
                  <Select
                    value={visualConfig.fontFamily}
                    onValueChange={(value) => handleConfigUpdate("fontFamily", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Inter">Inter</SelectItem>
                      <SelectItem value="Roboto">Roboto</SelectItem>
                      <SelectItem value="Open Sans">Open Sans</SelectItem>
                      <SelectItem value="Lato">Lato</SelectItem>
                      <SelectItem value="Montserrat">Montserrat</SelectItem>
                      <SelectItem value="Poppins">Poppins</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Font Size</Label>
                  <Select
                    value={visualConfig.fontSize}
                    onValueChange={(value) => handleConfigUpdate("fontSize", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="extra-large">Extra Large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="charts" className="space-y-6">
          {/* Chart Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Chart Configuration</CardTitle>
              <CardDescription>Customize individual charts in your report</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Select Chart to Customize</Label>
                <Select value={selectedChart} onValueChange={setSelectedChart}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="users-chart">Copilot Users Chart</SelectItem>
                    <SelectItem value="actions-chart">Copilot Actions Chart</SelectItem>
                    <SelectItem value="dept-breakdown">Department Breakdown</SelectItem>
                    <SelectItem value="trend-analysis">Trend Analysis</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Chart Type Selection */}
              <div className="space-y-2">
                <Label>Chart Type</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {chartTypes.map((type) => {
                    const Icon = type.icon
                    return (
                      <Button
                        key={type.id}
                        variant="outline"
                        className="h-16 flex flex-col items-center justify-center space-y-1"
                      >
                        <Icon className="h-5 w-5" />
                        <span className="text-xs">{type.name}</span>
                      </Button>
                    )
                  })}
                </div>
              </div>

              {/* Chart Options */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center justify-between">
                  <Label>Show Grid</Label>
                  <Switch
                    checked={visualConfig.showGrid}
                    onCheckedChange={(checked) => handleConfigUpdate("showGrid", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Show Legend</Label>
                  <Switch
                    checked={visualConfig.showLegend}
                    onCheckedChange={(checked) => handleConfigUpdate("showLegend", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Chart Animations</Label>
                  <Switch
                    checked={visualConfig.chartAnimations}
                    onCheckedChange={(checked) => handleConfigUpdate("chartAnimations", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="layout" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Layout Settings</CardTitle>
              <CardDescription>Configure the overall layout and spacing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Page Layout</Label>
                  <Select defaultValue="two-column">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single-column">Single Column</SelectItem>
                      <SelectItem value="two-column">Two Column</SelectItem>
                      <SelectItem value="three-column">Three Column</SelectItem>
                      <SelectItem value="grid">Grid Layout</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Chart Spacing</Label>
                  <Slider defaultValue={[16]} max={32} min={8} step={4} className="w-full" />
                </div>

                <div className="space-y-2">
                  <Label>Page Margins</Label>
                  <Slider defaultValue={[24]} max={48} min={12} step={6} className="w-full" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Eye className="h-5 w-5" />
            <span>Visual Preview</span>
          </CardTitle>
          <CardDescription>Preview of your visual customizations</CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className="border border-gray-200 rounded-lg p-6 min-h-[200px] flex items-center justify-center"
            style={{
              backgroundColor: visualConfig.backgroundColor,
              fontFamily: visualConfig.fontFamily,
            }}
          >
            <div className="text-center space-y-2">
              <div
                className="w-16 h-16 rounded-lg mx-auto flex items-center justify-center"
                style={{ backgroundColor: visualConfig.primaryColor }}
              >
                <BarChart3 className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-medium text-gray-900">Sample Chart</h3>
              <p className="text-sm text-gray-500">Preview with your custom styling</p>
              <div className="flex justify-center space-x-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: visualConfig.primaryColor }} />
                <div className="w-4 h-4 rounded" style={{ backgroundColor: visualConfig.secondaryColor }} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
