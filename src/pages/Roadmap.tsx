import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { courseRoadmaps } from "@/data/roadmapData";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ExternalLink, CheckCircle2, Circle, PlayCircle } from "lucide-react";

const statusOptions = [
  { value: "not_started", label: "Not Started", icon: Circle, color: "text-muted-foreground" },
  { value: "in_progress", label: "In Progress", icon: PlayCircle, color: "text-primary" },
  { value: "completed", label: "Completed", icon: CheckCircle2, color: "text-success" },
] as const;

const Roadmap = () => {
  const { user, updateWeekProgress } = useAuth();
  if (!user) return null;

  const roadmap = courseRoadmaps[user.course];
  if (!roadmap) return <p className="text-muted-foreground">No roadmap available for your course.</p>;

  const totalWeeks = roadmap.weeks.length;
  const completedWeeks = Object.values(user.weeklyProgress).filter(s => s === "completed").length;
  const progressPercent = Math.round((completedWeeks / totalWeeks) * 100);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">Learning Roadmap</h1>
        <p className="text-sm text-muted-foreground mt-1">{roadmap.courseName} - {totalWeeks}-Week Plan</p>
      </motion.div>

      {/* Progress bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border bg-card p-4"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Overall Progress</span>
          <span className="text-sm font-mono text-primary">{progressPercent}%</span>
        </div>
        <Progress value={progressPercent} className="h-2" />
        <p className="text-xs text-muted-foreground mt-2">{completedWeeks} of {totalWeeks} weeks completed</p>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        <div className="absolute left-[18px] top-3 bottom-3 w-px bg-border" />
        <div className="space-y-4">
          {roadmap.weeks.map((week, i) => {
            const status = user.weeklyProgress[week.week] || "not_started";
            const StatusIcon = statusOptions.find(s => s.value === status)!;

            return (
              <motion.div
                key={week.week}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="relative flex gap-4"
              >
                <div className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                  status === "completed" ? "bg-success/10 border-success/40" :
                  status === "in_progress" ? "bg-primary/10 border-primary/40" :
                  "bg-secondary border-border"
                }`}>
                  <span className={`text-xs font-bold font-mono ${StatusIcon.color}`}>{week.week}</span>
                </div>

                <div className={`flex-1 rounded-xl border p-5 ${
                  status === "completed" ? "border-success/30 bg-success/5" :
                  status === "in_progress" ? "border-primary/30 bg-primary/5" :
                  "border-border bg-card"
                }`}>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="font-semibold text-foreground">Week {week.week}: {week.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{week.description}</p>
                    </div>
                    <Select
                      value={status}
                      onValueChange={(v) => updateWeekProgress(week.week, v as "not_started" | "in_progress" | "completed")}
                    >
                      <SelectTrigger className="w-[140px] h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {statusOptions.map(opt => (
                          <SelectItem key={opt.value} value={opt.value}>
                            <span className="flex items-center gap-2">
                              <opt.icon className={`h-3 w-3 ${opt.color}`} />
                              {opt.label}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Topics */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {week.topics.map(topic => (
                      <span key={topic} className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                        {topic}
                      </span>
                    ))}
                  </div>

                  {/* YouTube links */}
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Learning Resources</p>
                    {week.youtubeLinks.map((link, j) => (
                      <a
                        key={j}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-lg bg-secondary/50 px-3 py-2 text-sm text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        {link.title}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
