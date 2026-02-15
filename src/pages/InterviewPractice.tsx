import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { interviewQuestions, interviewYoutubeLinks } from "@/data/mockData";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, ChevronDown, ChevronUp, Brain, Users } from "lucide-react";

const InterviewPractice = () => {
  const { user } = useAuth();
  const [difficulty, setDifficulty] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!user) return null;

  const courseNames: Record<string, string> = { backend: "Backend Developer", frontend: "Frontend Developer", fullstack: "Full Stack Developer" };
  const userCourseName = courseNames[user.course] || user.course;

  const filterByDifficulty = (items: typeof interviewQuestions) =>
    items.filter(q =>
      (q.course === userCourseName || q.course === "Full Stack Developer") &&
      (difficulty === "all" || q.difficulty === difficulty)
    );

  const technicalQs = filterByDifficulty(interviewQuestions.filter(q => q.type === "technical"));
  const hrQs = filterByDifficulty(interviewQuestions.filter(q => q.type === "hr"));
  const videos = interviewYoutubeLinks.filter(v =>
    v.course === userCourseName || v.course === "Full Stack Developer"
  );

  const difficultyColor = (d: string) =>
    d === "easy" ? "bg-success/10 text-success border-success/20" :
    d === "medium" ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
    "bg-destructive/10 text-destructive border-destructive/20";

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">Interview Practice</h1>
        <p className="text-sm text-muted-foreground mt-1">Prepare for your {userCourseName} interviews</p>
      </motion.div>

      {/* Difficulty filter */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">Difficulty:</span>
        <Select value={difficulty} onValueChange={setDifficulty}>
          <SelectTrigger className="w-[130px] h-8 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="easy">Easy</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="hard">Hard</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="technical" className="space-y-4">
        <TabsList>
          <TabsTrigger value="technical" className="flex items-center gap-2">
            <Brain className="h-4 w-4" /> Technical ({technicalQs.length})
          </TabsTrigger>
          <TabsTrigger value="hr" className="flex items-center gap-2">
            <Users className="h-4 w-4" /> HR / Behavioral ({hrQs.length})
          </TabsTrigger>
          <TabsTrigger value="videos">
            Videos ({videos.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="technical" className="space-y-3">
          {technicalQs.map((q, i) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="rounded-xl border border-border bg-card overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-4 text-left hover:bg-secondary/30 transition-colors"
                onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-muted-foreground">#{i + 1}</span>
                  <p className="text-sm font-medium text-foreground">{q.question}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="outline" className={`text-[10px] ${difficultyColor(q.difficulty)}`}>{q.difficulty}</Badge>
                  {expandedId === q.id ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
                </div>
              </button>
              {expandedId === q.id && (
                <div className="px-4 pb-4 border-t border-border pt-3">
                  <p className="text-sm text-muted-foreground">
                    Take a moment to think about this question. Consider the key concepts involved and structure your answer clearly.
                    Practice explaining your answer out loud as if you're in an actual interview.
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </TabsContent>

        <TabsContent value="hr" className="space-y-3">
          {hrQs.map((q, i) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="rounded-xl border border-border bg-card overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-4 text-left hover:bg-secondary/30 transition-colors"
                onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-muted-foreground">#{i + 1}</span>
                  <p className="text-sm font-medium text-foreground">{q.question}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="outline" className={`text-[10px] ${difficultyColor(q.difficulty)}`}>{q.difficulty}</Badge>
                  {expandedId === q.id ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
                </div>
              </button>
              {expandedId === q.id && (
                <div className="px-4 pb-4 border-t border-border pt-3">
                  <p className="text-sm text-muted-foreground">
                    Use the STAR method (Situation, Task, Action, Result) to structure your response.
                    Be specific and share real examples from your experience.
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </TabsContent>

        <TabsContent value="videos" className="space-y-3">
          {videos.map((video, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-border bg-card p-4 hover:border-primary/40 hover:bg-primary/5 transition-all"
              >
                <div className="flex items-center gap-3">
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{video.title}</p>
                    <p className="text-xs text-muted-foreground">{video.course}</p>
                  </div>
                </div>
                <Badge variant="outline" className={`text-[10px] ${difficultyColor(video.difficulty)}`}>{video.difficulty}</Badge>
              </a>
            </motion.div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default InterviewPractice;
