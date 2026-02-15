import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { BookOpen, ClipboardCheck, Award, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { courseRoadmaps } from "@/data/roadmapData";

const Dashboard = () => {
  const { user } = useAuth();
  if (!user) return null;

  const roadmap = courseRoadmaps[user.course];
  const totalWeeks = roadmap?.weeks.length || 6;
  const completedWeeks = Object.values(user.weeklyProgress).filter(s => s === "completed").length;
  const inProgressWeeks = Object.values(user.weeklyProgress).filter(s => s === "in_progress").length;
  const progressPercent = Math.round((completedWeeks / totalWeeks) * 100);
  const avgScore = user.aptitudeScores.length > 0
    ? Math.round(user.aptitudeScores.reduce((a, b) => a + (b.score / b.total) * 100, 0) / user.aptitudeScores.length)
    : 0;

  const courseNames: Record<string, string> = { backend: "Backend Developer", frontend: "Frontend Developer", fullstack: "Full Stack Developer" };

  const stats = [
    { label: "Course Progress", value: `${progressPercent}%`, icon: TrendingUp, color: "text-primary" },
    { label: "Weeks Completed", value: `${completedWeeks}/${totalWeeks}`, icon: BookOpen, color: "text-success" },
    { label: "Tests Taken", value: `${user.aptitudeScores.length}`, icon: ClipboardCheck, color: "text-blue-400" },
    { label: "Avg Test Score", value: `${avgScore}%`, icon: Award, color: "text-yellow-400" },
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">Welcome back, {user.name.split(" ")[0]}!</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {courseNames[user.course] || user.course} &middot; {user.skillLevel} &middot; Track your learning journey
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border bg-card p-4"
          >
            <div className="flex items-center gap-3">
              <div className={`h-10 w-10 rounded-lg bg-secondary flex items-center justify-center ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <h2 className="text-lg font-semibold text-foreground mb-4">Overall Progress</h2>
        <Progress value={progressPercent} className="h-3 mb-2" />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{completedWeeks} completed</span>
          <span>{inProgressWeeks} in progress</span>
          <span>{totalWeeks - completedWeeks - inProgressWeeks} not started</span>
        </div>
      </motion.div>

      {/* Weekly overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <h2 className="text-lg font-semibold text-foreground mb-4">Weekly Overview</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {Array.from({ length: totalWeeks }, (_, i) => i + 1).map(week => {
            const status = user.weeklyProgress[week] || "not_started";
            const score = user.aptitudeScores.find(s => s.week === week);
            return (
              <div
                key={week}
                className={`rounded-lg border p-3 text-center ${
                  status === "completed" ? "border-success/40 bg-success/5" :
                  status === "in_progress" ? "border-primary/40 bg-primary/5" :
                  "border-border bg-secondary/50"
                }`}
              >
                <p className="text-xs text-muted-foreground mb-1">Week {week}</p>
                <p className={`text-xs font-medium ${
                  status === "completed" ? "text-success" :
                  status === "in_progress" ? "text-primary" :
                  "text-muted-foreground"
                }`}>
                  {status === "completed" ? "Done" : status === "in_progress" ? "Active" : "Pending"}
                </p>
                {score && (
                  <p className="text-[10px] text-muted-foreground mt-1">
                    Score: {score.score}/{score.total}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Recent scores */}
      {user.aptitudeScores.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="rounded-xl border border-border bg-card p-6"
        >
          <h2 className="text-lg font-semibold text-foreground mb-4">Recent Test Scores</h2>
          <div className="space-y-2">
            {user.aptitudeScores.slice(-5).reverse().map(score => (
              <div key={score.week} className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-2">
                <span className="text-sm text-foreground">Week {score.week} Aptitude Test</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono font-medium text-primary">{score.score}/{score.total}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    (score.score / score.total) >= 0.7 ? "bg-success/10 text-success" :
                    (score.score / score.total) >= 0.4 ? "bg-yellow-500/10 text-yellow-500" :
                    "bg-destructive/10 text-destructive"
                  }`}>
                    {Math.round((score.score / score.total) * 100)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Dashboard;
