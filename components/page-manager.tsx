"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { DragDropContext, Droppable, Draggable, type DropResult } from "@hello-pangea/dnd"
import { Layout, Plus, Trash2, Edit, Eye, EyeOff, GripVertical, Copy, Settings } from "lucide-react"

interface PageManagerProps {
  pages: any[]
  onPagesChange: (pages: any[]) => void
  visualConfig: any
}

export function PageManager({ pages, onPagesChange, visualConfig }: PageManagerProps) {
  const [editingPage, setEditingPage] = useState<any>(null)
  const [newPageDialogOpen, setNewPageDialogOpen] = useState(false)
  const [newPageName, setNewPageName] = useState("")

  const handlePageVisibilityToggle = (pageId: number) => {
    const updatedPages = pages.map((page) => (page.id === pageId ? { ...page, visible: !page.visible } : page))
    onPagesChange(updatedPages)
  }

  const handleDeletePage = (pageId: number) => {
    const updatedPages = pages.filter((page) => page.id !== pageId)
    onPagesChange(updatedPages)
  }

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return

    const items = Array.from(pages)
    const [reorderedItem] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, reorderedItem)

    onPagesChange(items)
  }

  const handleAddPage = () => {
    if (!newPageName.trim()) return

    const newPage = {
      id: Math.max(...pages.map((p) => p.id)) + 1,
      name: newPageName,
      visible: true,
      charts: [],
    }

    onPagesChange([...pages, newPage])
    setNewPageName("")
    setNewPageDialogOpen(false)
  }

  const handleDuplicatePage = (page: any) => {
    const duplicatedPage = {
      ...page,
      id: Math.max(...pages.map((p) => p.id)) + 1,
      name: `${page.name} (Copy)`,
    }
    onPagesChange([...pages, duplicatedPage])
  }

  return (
    <div className="space-y-6">
      {/* Page Management Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <Layout className="h-5 w-5" />
                <span>Page Management</span>
              </CardTitle>
              <CardDescription>Add, remove, and reorder pages in your report</CardDescription>
            </div>
            <Button onClick={() => setNewPageDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Page
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Pages List */}
      <Card>
        <CardHeader>
          <CardTitle>Report Pages</CardTitle>
          <CardDescription>Drag to reorder, toggle visibility, or edit pages</CardDescription>
        </CardHeader>
        <CardContent>
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="pages">
              {(provided) => (
                <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-3">
                  {pages.map((page, index) => (
                    <Draggable key={page.id} draggableId={page.id.toString()} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={`border border-gray-200 rounded-lg p-4 bg-white ${
                            snapshot.isDragging ? "shadow-lg" : ""
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div {...provided.dragHandleProps}>
                                <GripVertical className="h-5 w-5 text-gray-400" />
                              </div>
                              <div className="flex items-center space-x-2">
                                {page.visible ? (
                                  <Eye className="h-4 w-4 text-green-600" />
                                ) : (
                                  <EyeOff className="h-4 w-4 text-gray-400" />
                                )}
                                <div>
                                  <h4 className="font-medium text-gray-900">{page.name}</h4>
                                  <p className="text-sm text-gray-500">
                                    {page.charts.length} chart{page.charts.length !== 1 ? "s" : ""}
                                  </p>
                                </div>
                              </div>
                              <Badge variant={page.visible ? "default" : "secondary"}>Page {index + 1}</Badge>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Switch
                                checked={page.visible}
                                onCheckedChange={() => handlePageVisibilityToggle(page.id)}
                              />
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setEditingPage(page)}
                                className="h-8 w-8"
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDuplicatePage(page)}
                                className="h-8 w-8"
                              >
                                <Copy className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDeletePage(page.id)}
                                className="h-8 w-8 text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </CardContent>
      </Card>

      {/* Page Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Page Statistics</CardTitle>
          <CardDescription>Overview of your report structure</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-semibold text-blue-600">{pages.length}</div>
              <div className="text-sm text-gray-500">Total Pages</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-green-600">{pages.filter((p) => p.visible).length}</div>
              <div className="text-sm text-gray-500">Visible Pages</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-purple-600">
                {pages.reduce((total, page) => total + page.charts.length, 0)}
              </div>
              <div className="text-sm text-gray-500">Total Charts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-orange-600">
                {Math.round(pages.reduce((total, page) => total + page.charts.length, 0) / pages.length)}
              </div>
              <div className="text-sm text-gray-500">Avg Charts/Page</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add New Page Dialog */}
      <Dialog open={newPageDialogOpen} onOpenChange={setNewPageDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Page</DialogTitle>
            <DialogDescription>Create a new page for your report</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="page-name">Page Name</Label>
              <Input
                id="page-name"
                value={newPageName}
                onChange={(e) => setNewPageName(e.target.value)}
                placeholder="Enter page name"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewPageDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddPage} disabled={!newPageName.trim()}>
              <Plus className="h-4 w-4 mr-2" />
              Add Page
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Page Dialog */}
      {editingPage && (
        <Dialog open={!!editingPage} onOpenChange={() => setEditingPage(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Edit Page</DialogTitle>
              <DialogDescription>Modify page settings and configuration</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-page-name">Page Name</Label>
                <Input
                  id="edit-page-name"
                  value={editingPage.name}
                  onChange={(e) => setEditingPage({ ...editingPage, name: e.target.value })}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label>Page Visible</Label>
                <Switch
                  checked={editingPage.visible}
                  onCheckedChange={(checked) => setEditingPage({ ...editingPage, visible: checked })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditingPage(null)}>
                Cancel
              </Button>
              <Button
                onClick={() => {
                  const updatedPages = pages.map((page) => (page.id === editingPage.id ? editingPage : page))
                  onPagesChange(updatedPages)
                  setEditingPage(null)
                }}
              >
                <Settings className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
