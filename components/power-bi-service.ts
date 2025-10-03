"use client"

// Power BI Service for handling embedding and authentication
export class PowerBIService {
  private static instance: PowerBIService
  private accessToken: string | null = null
  private powerbi: any = null

  private constructor() {}

  static getInstance(): PowerBIService {
    if (!PowerBIService.instance) {
      PowerBIService.instance = new PowerBIService()
    }
    return PowerBIService.instance
  }

  async initialize() {
    // Load Power BI JavaScript SDK
    if (typeof window !== "undefined" && !this.powerbi) {
      // In a real implementation, you would load the Power BI SDK
      // const powerbi = await import('powerbi-client')
      // this.powerbi = powerbi

      // For demo purposes, we'll use a mock
      this.powerbi = {
        embed: this.mockEmbed.bind(this),
        models: {
          TokenType: { Embed: 1 },
          ViewMode: { View: 0, Edit: 1 },
          Permissions: { Read: 4, All: 7 },
        },
      }
    }
  }

  async getAccessToken(): Promise<string> {
    // In a real implementation, this would call your backend to get a token
    if (!this.accessToken) {
      try {
        const response = await fetch("/api/powerbi/token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        })
        const data = await response.json()
        this.accessToken = data.accessToken
      } catch (error) {
        console.error("Failed to get access token:", error)
        // Return mock token for demo
        this.accessToken = "mock-access-token"
      }
    }
    return this.accessToken
  }

  async embedReport(container: HTMLElement, config: any) {
    await this.initialize()
    const token = await this.getAccessToken()

    const embedConfig = {
      ...config,
      accessToken: token,
    }

    return this.powerbi.embed(container, embedConfig)
  }

  private mockEmbed(container: HTMLElement, config: any) {
    // Mock Power BI report object
    return {
      id: config.id,
      displayName: config.displayName || "Power BI Report",
      isReadOnly: config.viewMode === 0,

      on: (event: string, callback: Function) => {
        // Simulate events
        setTimeout(() => {
          if (event === "loaded") callback()
          if (event === "rendered") callback()
        }, 1000)
      },

      off: (event: string) => {
        // Remove event listeners
      },

      switchMode: async (mode: string) => {
        return Promise.resolve()
      },

      save: async () => {
        return Promise.resolve()
      },

      saveAs: async (params: any) => {
        return Promise.resolve({ id: `new-${Date.now()}` })
      },

      reload: async () => {
        return Promise.resolve()
      },

      updateSettings: async (settings: any) => {
        return Promise.resolve()
      },

      getFilters: async () => {
        return Promise.resolve([])
      },

      setFilters: async (filters: any[]) => {
        return Promise.resolve()
      },

      getPages: async () => {
        return Promise.resolve([
          { name: "Overview", displayName: "Overview" },
          { name: "Details", displayName: "Details" },
        ])
      },
    }
  }
}

// Configuration helpers
export const createEmbedConfig = (report: any, isEditMode = false) => {
  return {
    type: "report",
    id: report.reportId,
    embedUrl: `https://app.powerbi.com/reportEmbed?reportId=${report.reportId}&groupId=${report.workspaceId}`,
    tokenType: 1, // Embed token
    viewMode: isEditMode ? 1 : 0, // Edit or View mode
    permissions: isEditMode ? 7 : 4, // All permissions for edit, Read for view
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
      layoutType: 0, // Desktop layout
      customLayout: {
        displayOption: 2, // Fit to page
      },
      background: 2, // Transparent background
    },
  }
}
