import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import {
  Mic,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  ChevronRight,
  BookOpen,
  Lightbulb,
  AlertOctagon,
  ArrowRight,
} from "lucide-react"

export default function NoteDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background pb-20">
      <main className="container py-8 space-y-8 max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="hover:text-primary cursor-pointer">Notes</span>
            <ChevronRight className="h-4 w-4" />
            <span>Natural Language Processing</span>
          </div>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Transformer Architecture Explained</h1>
              <p className="text-muted-foreground mt-2">Source: YouTube • "Attention Is All You Need"</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-primary">45%</div>
              <div className="text-sm text-muted-foreground">Mastery Score</div>
            </div>
          </div>
        </div>

        {/* Layer 1: AI Summary */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold">AI Summary</h2>
          </div>
          <Card className="bg-secondary/30 border-secondary">
            <CardContent className="pt-6">
              <p className="leading-relaxed text-foreground/90">
                The Transformer is a deep learning architecture introduced in 2017 that relies entirely on the
                self-attention mechanism, dispensing with recurrence and convolutions. Its key innovation is the ability
                to process input sequences in parallel while capturing long-range dependencies through multi-head
                attention blocks.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Layer 2: Feynman Blocks */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
              F
            </div>
            <h2 className="text-xl font-bold">Feynman Blocks</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-l-4 border-l-primary">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <HelpCircle className="h-4 w-4 text-primary" />
                  What is it?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  A neural network architecture that transforms one sequence into another using attention mechanisms to
                  weigh the influence of different input parts.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-primary">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-primary" />
                  Why is it important?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  It solves the bottleneck of sequential processing in RNNs, allowing for massive parallelization and
                  training on much larger datasets (like GPT).
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-primary">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  Example
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Like translating a sentence where the word "bank" depends on context (river vs. money) appearing much
                  later in the sentence.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-primary">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <AlertOctagon className="h-4 w-4 text-primary" />
                  Exceptions & Misconceptions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Transformers aren't always better for small datasets. They require significant data to generalize well
                  compared to simpler models.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Layer 3: My Explanation */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Mic className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold">Explain like I'm 5</h2>
            </div>
            <Badge variant="outline" className="text-primary border-primary">
              Teach Mode
            </Badge>
          </div>

          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="relative">
                <Textarea
                  placeholder="Explain the concept of 'Self-Attention' in your own words..."
                  className="min-h-[150px] resize-none pr-12"
                />
                <Button size="icon" className="absolute bottom-3 right-3 rounded-full h-8 w-8">
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex items-center justify-center gap-4 py-4 border-t border-dashed">
                <Button
                  variant="outline"
                  className="gap-2 h-12 px-6 rounded-full border-primary/20 hover:bg-primary/5 hover:text-primary bg-transparent"
                >
                  <Mic className="h-5 w-5" />
                  Record Explanation
                </Button>
                <span className="text-sm text-muted-foreground">or</span>
                <Button variant="ghost" className="text-muted-foreground hover:text-primary">
                  Upload Audio
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Layer 4: AI Feedback & Quiz */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <h2 className="text-xl font-bold">Blindspots Detected</h2>
            </div>
            <Card className="border-destructive/20 bg-destructive/5">
              <CardContent className="pt-6 space-y-3">
                <div className="flex gap-3">
                  <div className="h-2 w-2 mt-2 rounded-full bg-destructive shrink-0" />
                  <p className="text-sm">
                    You didn't clearly explain how <strong>Positional Encoding</strong> works. The model doesn't know
                    order without it.
                  </p>
                </div>
                <div className="flex gap-3">
                  <div className="h-2 w-2 mt-2 rounded-full bg-destructive shrink-0" />
                  <p className="text-sm">
                    Your analogy for "Multi-head Attention" was slightly confusing. Try comparing it to looking at an
                    object from different angles.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold">Quick Quiz</h2>
            </div>
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">Progress</span>
                    <span className="text-muted-foreground">0/5 Completed</span>
                  </div>
                  <Progress value={0} className="h-2" />
                </div>

                <div className="space-y-2">
                  <p className="font-medium text-sm">1. What replaces RNNs in Transformers?</p>
                  <div className="grid grid-cols-1 gap-2">
                    <Button
                      variant="outline"
                      className="justify-start h-auto py-3 px-4 text-left font-normal bg-transparent"
                    >
                      A. Convolutional Layers
                    </Button>
                    <Button
                      variant="outline"
                      className="justify-start h-auto py-3 px-4 text-left font-normal bg-transparent"
                    >
                      B. Self-Attention Mechanism
                    </Button>
                  </div>
                </div>

                <Button className="w-full mt-2">Start Full Quiz</Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  )
}
