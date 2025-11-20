"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Mic, Youtube, Upload, CheckCircle2, AlertCircle, Brain } from "lucide-react"
import Link from "next/link"
import { AudioUploadModal } from "@/components/audio-upload-modal"

export default function HomePage() {
  const [isAudioModalOpen, setIsAudioModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <AudioUploadModal open={isAudioModalOpen} onOpenChange={setIsAudioModalOpen} />

      <main className="container py-8 space-y-8">
        {/* Import Sources Section */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Upload className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold">Import Learning Material</h2>
          </div>
          <Card className="border-2 border-primary/20">
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Button
                  variant="outline"
                  className="h-24 flex-col gap-2 hover:border-primary hover:bg-secondary bg-transparent"
                >
                  <FileText className="h-6 w-6 text-primary" />
                  <span className="font-medium">Upload PDF</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setIsAudioModalOpen(true)}
                  className="h-24 flex-col gap-2 hover:border-primary hover:bg-secondary bg-transparent"
                >
                  <Upload className="h-6 w-6 text-primary" />
                  <span className="font-medium">Upload Audio</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-24 flex-col gap-2 hover:border-primary hover:bg-secondary bg-transparent"
                >
                  <Youtube className="h-6 w-6 text-primary" />
                  <span className="font-medium">YouTube Link</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-24 flex-col gap-2 hover:border-primary hover:bg-secondary bg-transparent"
                >
                  <Mic className="h-6 w-6 text-primary" />
                  <span className="font-medium">Record Voice</span>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-4 text-center">
                Upload materials to automatically convert them into learnable Feynman Blocks
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Today's Learning Tasks */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Brain className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold">Today's Feynman Tasks</h2>
          </div>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer">
                  <div className="mt-0.5">
                    <div className="h-5 w-5 rounded-full border-2 border-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Explain "Tokenization" in one sentence</p>
                    <p className="text-sm text-muted-foreground mt-1">From: NLP Introduction</p>
                  </div>
                  <Badge variant="secondary">Explain</Badge>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer">
                  <div className="mt-0.5">
                    <AlertCircle className="h-5 w-5 text-destructive" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Fix your misunderstanding about "Attention"</p>
                    <p className="text-sm text-muted-foreground mt-1">From: Transformer Explained</p>
                  </div>
                  <Badge variant="destructive">Blindspot</Badge>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer">
                  <div className="mt-0.5">
                    <div className="h-5 w-5 rounded-full border-2 border-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Take Quiz: 5 questions generated from last import</p>
                    <p className="text-sm text-muted-foreground mt-1">From: Lecture 02</p>
                  </div>
                  <Badge className="bg-primary text-primary-foreground">Quiz</Badge>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer">
                  <div className="mt-0.5">
                    <AlertCircle className="h-5 w-5 text-destructive" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Review blindspot: "Position Encoding confusion"</p>
                    <p className="text-sm text-muted-foreground mt-1">From: Transformer Explained</p>
                  </div>
                  <Badge variant="destructive">Review</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Recent Imports */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Recent Materials</h2>
            <Link href="/notes">
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <Badge variant="outline" className="mb-2">
                    <FileText className="h-3 w-3 mr-1" />
                    PDF
                  </Badge>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">80%</div>
                    <div className="text-xs text-muted-foreground">Understanding</div>
                  </div>
                </div>
                <CardTitle className="text-lg">自然语言处理导论</CardTitle>
                <CardDescription>Generated 7 knowledge point tasks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>5 of 7 tasks completed</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <Badge variant="outline" className="mb-2">
                    <Upload className="h-3 w-3 mr-1" />
                    Audio
                  </Badge>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">62%</div>
                    <div className="text-xs text-muted-foreground">Understanding</div>
                  </div>
                </div>
                <CardTitle className="text-lg">Lecture 02</CardTitle>
                <CardDescription>Transcribed & generated blindspot cards</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <AlertCircle className="h-4 w-4 text-destructive" />
                  <span>3 blindspots detected</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <Badge variant="outline" className="mb-2">
                    <Youtube className="h-3 w-3 mr-1" />
                    YouTube
                  </Badge>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">45%</div>
                    <div className="text-xs text-muted-foreground">Understanding</div>
                  </div>
                </div>
                <CardTitle className="text-lg">Transformer Explained</CardTitle>
                <CardDescription>Generated 12 Feynman Blocks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>4 of 12 blocks mastered</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  )
}
