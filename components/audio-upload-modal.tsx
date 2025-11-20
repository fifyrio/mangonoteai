"use client"

import type React from "react"

import { useState } from "react"
import { X, Upload, Music } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface AudioUploadModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AudioUploadModal({ open, onOpenChange }: AudioUploadModalProps) {
  const [dragActive, setDragActive] = useState(false)

  if (!open) return null

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    // Handle file drop here
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <Card className="w-full max-w-md relative bg-background shadow-lg animate-in zoom-in-95 duration-200">
        <button
          onClick={() => onOpenChange(false)}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </button>

        <div className="p-6 space-y-6">
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="p-3 bg-primary/10 rounded-full">
              <Music className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">Upload Audio</h2>
            <p className="text-sm text-muted-foreground">Upload an MP3, WAV, or M4A file to transcribe and analyze.</p>
          </div>

          <div
            className={`
              relative flex flex-col items-center justify-center w-full h-48 rounded-lg border-2 border-dashed transition-colors
              ${dragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:bg-muted/50"}
            `}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
              <Upload className="h-8 w-8 text-muted-foreground mb-3" />
              <p className="mb-2 text-sm text-muted-foreground">
                <span className="font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-muted-foreground">MP3, WAV, M4A (max. 50MB)</p>
            </div>
            <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="audio/*" />
          </div>

          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={() => onOpenChange(false)}>Upload & Process</Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
