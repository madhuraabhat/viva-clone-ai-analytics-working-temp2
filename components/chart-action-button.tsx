"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Edit2 } from "lucide-react"
import { ChartCustomizer } from "@/components/chart-customizer"

interface ChartActionButtonProps {
  chartData: any[]
  chartType: string
  chartTitle: string
  chartDescription: string
  onSave: (chartConfig: any) => void
}

export function ChartActionButton({
  chartData,
  chartType,
  chartTitle,
  chartDescription,
  onSave,
}: ChartActionButtonProps) {
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false)

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-sm"
        onClick={() => setIsCustomizerOpen(true)}
      >
        <Edit2 className="h-4 w-4 mr-2" />
        Customize
      </Button>

      {isCustomizerOpen && (
        <ChartCustomizer
          initialData={chartData}
          initialType={chartType}
          initialTitle={chartTitle}
          initialDescription={chartDescription}
          onClose={() => setIsCustomizerOpen(false)}
          onSave={(chartConfig) => {
            onSave(chartConfig)
            setIsCustomizerOpen(false)
          }}
        />
      )}
    </>
  )
}
