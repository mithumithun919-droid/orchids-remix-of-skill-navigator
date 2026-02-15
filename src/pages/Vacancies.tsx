import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { vacancies } from "@/data/mockData";
import { Building2, Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const Vacancies = () => {
  const { user } = useAuth();
  const [filterCourse, setFilterCourse] = useState<string>("all");
  const [filterExperience, setFilterExperience] = useState<string>("all");

  if (!user) return null;

  const courseNames: Record<string, string> = { backend: "Backend Developer", frontend: "Frontend Developer", fullstack: "Full Stack Developer" };

  const filtered = vacancies.filter(v => {
    if (filterCourse !== "all" && v.course !== filterCourse) return false;
    if (filterExperience !== "all" && !v.experience.includes(filterExperience)) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">Company Vacancies</h1>
        <p className="text-sm text-muted-foreground mt-1">Browse job openings and required skills</p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-4"
      >
        <Filter className="h-4 w-4 text-muted-foreground" />
        <Select value={filterCourse} onValueChange={setFilterCourse}>
          <SelectTrigger className="w-[180px] h-8 text-xs">
            <SelectValue placeholder="Filter by course" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Courses</SelectItem>
            {Object.entries(courseNames).map(([, name]) => (
              <SelectItem key={name} value={name}>{name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={filterExperience} onValueChange={setFilterExperience}>
          <SelectTrigger className="w-[160px] h-8 text-xs">
            <SelectValue placeholder="Experience" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="1">1+ years</SelectItem>
            <SelectItem value="2">2+ years</SelectItem>
            <SelectItem value="3">3+ years</SelectItem>
          </SelectContent>
        </Select>
        <span className="text-xs text-muted-foreground ml-auto">{filtered.length} results</span>
      </motion.div>

      {/* Listings */}
      <div className="space-y-4">
        {filtered.map((vacancy, i) => (
          <motion.div
            key={vacancy.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-border bg-card p-5"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{vacancy.role}</h3>
                  <p className="text-sm text-muted-foreground">{vacancy.company}</p>
                </div>
              </div>
              <Badge variant="outline" className="text-xs">{vacancy.experience}</Badge>
            </div>

            <div className="mb-3">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1.5">Technical Skills</p>
              <div className="flex flex-wrap gap-1.5">
                {vacancy.technicalSkills.map(skill => (
                  <span key={skill} className="rounded-md bg-primary/10 text-primary px-2 py-0.5 text-xs border border-primary/20">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-3">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1.5">Soft Skills</p>
              <div className="flex flex-wrap gap-1.5">
                {vacancy.softSkills.map(skill => (
                  <span key={skill} className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border">
              <span className="text-xs text-muted-foreground">Course: {vacancy.course}</span>
              {vacancy.course === (courseNames[user.course] || user.course) && (
                <span className="text-xs text-success font-medium">Matches your course</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Vacancies;
