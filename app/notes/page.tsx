import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  FileText,
  Mic,
  Youtube,
  Search,
  Filter,
  MoreHorizontal,
  Star,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"
import Link from "next/link"

const notes = [
  {
    id: 1,
    title: "Natural Language Processing Intro",
    type: "PDF",
    icon: FileText,
    score: 80,
    status: "Good",
    tasks: "5/7 tasks",
    date: "2 days ago",
    starred: true,
  },
  {
    id: 2,
    title: "Lecture 02: Neural Networks",
    type: "Audio",
    icon: Mic,
    score: 62,
    status: "Warning",
    tasks: "3 blindspots",
    date: "3 days ago",
    starred: false,
  },
  {
    id: 3,
    title: "Transformer Architecture",
    type: "YouTube",
    icon: Youtube,
    score: 45,
    status: "Learning",
    tasks: "4/12 blocks",
    date: "1 week ago",
    starred: true,
  },
  {
    id: 4,
    title: "React Server Components",
    type: "PDF",
    icon: FileText,
    score: 92,
    status: "Mastered",
    tasks: "All complete",
    date: "1 week ago",
    starred: false,
  },
  {
    id: 5,
    title: "System Design Interview",
    type: "YouTube",
    icon: Youtube,
    score: 25,
    status: "Learning",
    tasks: "1/10 blocks",
    date: "2 weeks ago",
    starred: false,
  },
  {
    id: 6,
    title: "History of Rome Podcast",
    type: "Audio",
    icon: Mic,
    score: 70,
    status: "Good",
    tasks: "2 blindspots",
    date: "2 weeks ago",
    starred: false,
  },
]

export default function NotesPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <main className="container py-8 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">My Notes</h1>
            <p className="text-muted-foreground mt-1">Manage and review your learning materials</p>
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search notes..." className="pl-9" />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All Notes</TabsTrigger>
            <TabsTrigger value="pdf">PDFs</TabsTrigger>
            <TabsTrigger value="audio">Audio</TabsTrigger>
            <TabsTrigger value="youtube">YouTube</TabsTrigger>
            <TabsTrigger value="favorites">Favorites</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {notes.map((note) => (
                <Link href={`/notes/${note.id}`} key={note.id}>
                  <Card className="h-full hover:shadow-md transition-all hover:border-primary/50 group cursor-pointer">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant="outline" className="bg-background group-hover:bg-secondary transition-colors">
                          <note.icon className="h-3 w-3 mr-1" />
                          {note.type}
                        </Badge>
                        <div className="flex items-center gap-2">
                          {note.starred && <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />}
                          <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <CardTitle className="text-lg line-clamp-1 group-hover:text-primary transition-colors">
                        {note.title}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2 text-xs mt-1">
                        <Clock className="h-3 w-3" />
                        {note.date}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-end justify-between mb-2">
                        <div className="text-sm text-muted-foreground">Mastery</div>
                        <div className="font-bold text-xl text-primary">{note.score}%</div>
                      </div>
                      <div className="w-full bg-secondary h-2 rounded-full overflow-hidden mb-4">
                        <div
                          className="bg-primary h-full rounded-full transition-all"
                          style={{ width: `${note.score}%` }}
                        />
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/50 p-2 rounded-md">
                        {note.status === "Warning" ? (
                          <AlertCircle className="h-4 w-4 text-destructive" />
                        ) : (
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                        )}
                        <span>{note.tasks}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>

          {/* Placeholder content for other tabs */}
          <TabsContent value="pdf">
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <FileText className="h-12 w-12 mb-4 opacity-20" />
              <p>Showing PDF notes only</p>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
