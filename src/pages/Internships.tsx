import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { internships } from "@/data/mockData";
import { ExternalLink, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const Internships = () => {
  const { user } = useAuth();
  if (!user) return null;

  const courseNames: Record<string, string> = { backend: "Backend Developer", frontend: "Frontend Developer", fullstack: "Full Stack Developer" };
  const userCourseName = courseNames[user.course] || user.course;
  const completedWeeks = Object.values(user.weeklyProgress).filter(s => s === "completed").length;
  const levelOrder = { Beginner: 1, Intermediate: 2, Advanced: 3 };

  const scored = internships.map(internship => {
    let matchScore = 0;
    // Course match
    if (internship.course === userCourseName) matchScore += 40;
    // Level match
    if (levelOrder[user.skillLevel] >= levelOrder[internship.minLevel]) matchScore += 30;
    // Week completion
    if (completedWeeks >= internship.minCompletedWeeks) matchScore += 30;
    else matchScore += Math.round((completedWeeks / internship.minCompletedWeeks) * 30);

    return { ...internship, matchScore };
  }).sort((a, b) => b.matchScore - a.matchScore);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">Internship Recommendations</h1>
        <p className="text-sm text-muted-foreground mt-1">Based on your course, skills, and progress</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {scored.map((intern, i) => (
          <motion.div
            key={intern.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-border bg-card p-5 hover:border-primary/30 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-foreground">{intern.role}</h3>
                <p className="text-sm text-muted-foreground">{intern.company}</p>
              </div>
              <div className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-mono font-medium ${
                intern.matchScore >= 80 ? "bg-success/10 text-success border border-success/20" :
                intern.matchScore >= 50 ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20" :
                "bg-muted text-muted-foreground border border-border"
              }`}>
                <Star className="h-3 w-3" />
                {intern.matchScore}% Match
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-3">
              {intern.requiredSkills.map(skill => (
                <span key={skill} className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Duration: {intern.duration}</span>
              <Button size="sm" variant="outline" asChild>
                <a href={intern.applyLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5">
                  Apply <ExternalLink className="h-3 w-3" />
                </a>
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Internships;
