import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { User, Mail, BookOpen, TrendingUp } from "lucide-react";

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [course, setCourse] = useState(user?.course || "");
  const [skillLevel, setSkillLevel] = useState(user?.skillLevel || "Beginner");

  if (!user) return null;

  const courseNames: Record<string, string> = { backend: "Backend Developer", frontend: "Frontend Developer", fullstack: "Full Stack Developer" };

  const handleSave = () => {
    updateProfile({ name, course, skillLevel: skillLevel as "Beginner" | "Intermediate" | "Advanced" });
    toast.success("Profile updated successfully!");
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">User Profile</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your account settings</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        {/* Avatar */}
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
          <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center text-primary text-2xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-foreground">{user.name}</p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            <p className="text-xs text-primary mt-1">{courseNames[user.course] || user.course} &middot; {user.skillLevel}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="flex items-center gap-2"><User className="h-3.5 w-3.5" /> Full Name</Label>
            <Input value={name} onChange={e => setName(e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> Email</Label>
            <Input value={user.email} disabled className="opacity-50" />
            <p className="text-xs text-muted-foreground">Email cannot be changed</p>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2"><BookOpen className="h-3.5 w-3.5" /> Course / Skill Domain</Label>
            <Select value={course} onValueChange={setCourse}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="backend">Backend Developer</SelectItem>
                <SelectItem value="frontend">Frontend Developer</SelectItem>
                <SelectItem value="fullstack">Full Stack Developer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2"><TrendingUp className="h-3.5 w-3.5" /> Skill Level</Label>
            <Select value={skillLevel} onValueChange={setSkillLevel}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Beginner">Beginner</SelectItem>
                <SelectItem value="Intermediate">Intermediate</SelectItem>
                <SelectItem value="Advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={handleSave} className="w-full mt-2">Save Changes</Button>
        </div>
      </motion.div>

      {/* Stats summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <h2 className="text-lg font-semibold text-foreground mb-4">Learning Stats</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg bg-secondary/50 p-3">
            <p className="text-xs text-muted-foreground">Weeks Completed</p>
            <p className="text-xl font-bold text-foreground">{Object.values(user.weeklyProgress).filter(s => s === "completed").length}</p>
          </div>
          <div className="rounded-lg bg-secondary/50 p-3">
            <p className="text-xs text-muted-foreground">Tests Taken</p>
            <p className="text-xl font-bold text-foreground">{user.aptitudeScores.length}</p>
          </div>
          <div className="rounded-lg bg-secondary/50 p-3">
            <p className="text-xs text-muted-foreground">Best Score</p>
            <p className="text-xl font-bold text-foreground">
              {user.aptitudeScores.length > 0
                ? `${Math.max(...user.aptitudeScores.map(s => Math.round((s.score / s.total) * 100)))}%`
                : "N/A"}
            </p>
          </div>
          <div className="rounded-lg bg-secondary/50 p-3">
            <p className="text-xs text-muted-foreground">Resume</p>
            <p className="text-xl font-bold text-foreground">{user.resumeFile ? "Uploaded" : "None"}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
