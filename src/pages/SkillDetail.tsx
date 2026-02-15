import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, BookOpen, Calendar, Play } from "lucide-react";
import { getSkillLearningData } from "@/data/learningData";

const SkillDetail = () => {
  const { skillName } = useParams<{ skillName: string }>();
  const decodedSkill = decodeURIComponent(skillName || "");
  const data = getSkillLearningData(decodedSkill);

  return (
    <div className="min-h-screen bg-background bg-grid-pattern">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Back button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Analysis
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gap/10 border border-gap/30">
              <BookOpen className="h-6 w-6 text-gap" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{data.skill}</h1>
              <p className="text-sm text-muted-foreground">{data.description}</p>
            </div>
          </div>
        </motion.div>

        {/* Courses */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-10"
        >
          <h2 className="flex items-center gap-2 text-lg font-bold text-foreground mb-4">
            <Play className="h-5 w-5 text-primary" />
            Recommended Courses
          </h2>
          <div className="grid gap-3">
            {data.courses.map((course, i) => (
              <a
                key={i}
                href={course.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-border bg-card p-4 hover:border-primary/40 hover:bg-primary/5 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                    <ExternalLink className="h-4 w-4 text-secondary-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">{course.title}</p>
                    <p className="text-xs text-muted-foreground">{course.platform}</p>
                  </div>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-mono font-medium ${
                  course.type === "free"
                    ? "bg-success/10 text-success border border-success/20"
                    : "bg-primary/10 text-primary border border-primary/20"
                }`}>
                  {course.type}
                </span>
              </a>
            ))}
          </div>
        </motion.section>

        {/* Roadmap */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="flex items-center gap-2 text-lg font-bold text-foreground mb-4">
            <Calendar className="h-5 w-5 text-primary" />
            6-Week Learning Roadmap
          </h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[18px] top-3 bottom-3 w-px bg-border" />

            <div className="space-y-4">
              {data.roadmap.map((week, i) => (
                <motion.div
                  key={week.week}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="relative flex gap-4"
                >
                  {/* Timeline dot */}
                  <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary border border-border">
                    <span className="text-xs font-bold font-mono text-primary">{week.week}</span>
                  </div>

                  <div className="flex-1 rounded-xl border border-border bg-card p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-foreground text-sm">Week {week.week}: {week.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {week.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      <span className="font-medium text-primary">Project:</span> {week.project}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default SkillDetail;
