import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { CheckCircle, XCircle, TrendingUp } from "lucide-react";

interface SkillGapResultsProps {
  matchedSkills: string[];
  missingSkills: string[];
  readinessPercentage: number;
  roleTitle: string;
}

const SkillGapResults = ({ matchedSkills, missingSkills, readinessPercentage, roleTitle }: SkillGapResultsProps) => {
  const navigate = useNavigate();

  const getReadinessColor = () => {
    if (readinessPercentage >= 75) return "text-success";
    if (readinessPercentage >= 50) return "text-primary";
    return "text-gap";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="space-y-8"
    >
      {/* Readiness score */}
      <div className="flex items-center gap-6 rounded-2xl border border-border bg-card p-6">
        <div className="relative flex h-24 w-24 items-center justify-center">
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke="hsl(var(--border))" strokeWidth="8" />
            <motion.circle
              cx="50" cy="50" r="42"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={264}
              initial={{ strokeDashoffset: 264 }}
              animate={{ strokeDashoffset: 264 - (264 * readinessPercentage) / 100 }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
            />
          </svg>
          <motion.span
            className={`text-2xl font-bold font-mono ${getReadinessColor()}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {readinessPercentage}%
          </motion.span>
        </div>
        <div>
          <h3 className="text-lg font-bold text-foreground">Job Readiness Score</h3>
          <p className="text-sm text-muted-foreground mt-1">
            For <span className="text-primary font-medium">{roleTitle}</span>
          </p>
          <div className="flex items-center gap-4 mt-3 text-xs">
            <span className="flex items-center gap-1 text-success">
              <CheckCircle className="h-3.5 w-3.5" /> {matchedSkills.length} matched
            </span>
            <span className="flex items-center gap-1 text-gap">
              <XCircle className="h-3.5 w-3.5" /> {missingSkills.length} gaps
            </span>
          </div>
        </div>
      </div>

      {/* Matched Skills */}
      {matchedSkills.length > 0 && (
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold text-success mb-3">
            <CheckCircle className="h-4 w-4" />
            Skills You Have ({matchedSkills.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {matchedSkills.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 * i }}
                className="rounded-lg border border-success/30 bg-success/10 px-3 py-1.5 text-sm font-medium text-success"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      )}

      {/* Missing Skills */}
      {missingSkills.length > 0 && (
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold text-gap mb-3">
            <TrendingUp className="h-4 w-4" />
            Skills to Learn ({missingSkills.length})
          </h3>
          <p className="text-xs text-muted-foreground mb-3">Click a skill to see a learning roadmap</p>
          <div className="flex flex-wrap gap-2">
            {missingSkills.map((skill, i) => (
              <motion.button
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 * i }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(`/skill/${encodeURIComponent(skill)}`)}
                className="rounded-lg border border-gap/30 bg-gap/10 px-3 py-1.5 text-sm font-medium text-gap hover:bg-gap/20 hover:glow-gap transition-all cursor-pointer"
              >
                {skill}
              </motion.button>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default SkillGapResults;
