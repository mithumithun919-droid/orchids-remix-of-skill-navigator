import { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SplashScreen from "@/components/SplashScreen";
import ResumeUpload from "@/components/ResumeUpload";
import RoleSelector from "@/components/RoleSelector";
import SkillGapResults from "@/components/SkillGapResults";
import { jobRoles } from "@/data/jobRoles";

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [detectedSkills, setDetectedSkills] = useState<string[]>([]);
  const [resumeName, setResumeName] = useState("");
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const handleSkillsDetected = useCallback((skills: string[], name: string) => {
    setDetectedSkills(skills);
    setResumeName(name);
  }, []);

  const analysis = useMemo(() => {
    if (!selectedRole || detectedSkills.length === 0) return null;
    const role = jobRoles.find((r) => r.id === selectedRole);
    if (!role) return null;

    const matched = role.requiredSkills.filter((s) => detectedSkills.includes(s));
    const missing = role.requiredSkills.filter((s) => !detectedSkills.includes(s));
    const readiness = Math.round((matched.length / role.requiredSkills.length) * 100);

    return { matched, missing, readiness, roleTitle: role.title };
  }, [selectedRole, detectedSkills]);

  const isUploaded = detectedSkills.length > 0;

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      <div className="min-h-screen bg-background bg-grid-pattern">
        <div className="mx-auto max-w-4xl px-6 py-12">
          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: showSplash ? 3.2 : 0 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold">
                <span className="text-gradient-primary">SkillGap</span>
                <span className="text-foreground"> Analyzer</span>
              </h1>
            </div>
            <p className="text-muted-foreground text-sm pl-[52px]">
              Upload your resume, choose a role, and discover your path to job readiness.
            </p>
          </motion.header>

          {/* Main content */}
          <div className="space-y-10">
            {/* Step 1: Resume Upload */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">1</span>
                <h2 className="text-sm font-semibold text-foreground uppercase tracking-wider">Upload Resume</h2>
              </div>
              <ResumeUpload
                onSkillsDetected={handleSkillsDetected}
                isUploaded={isUploaded}
                resumeName={resumeName}
              />
              {isUploaded && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-3 text-xs text-muted-foreground"
                >
                  <span className="text-primary font-mono font-semibold">{detectedSkills.length}</span> skills detected from your resume
                </motion.p>
              )}
            </section>

            {/* Step 2: Role Selection */}
            {isUploaded && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">2</span>
                  <h2 className="text-sm font-semibold text-foreground uppercase tracking-wider">Choose Target Role</h2>
                </div>
                <RoleSelector selectedRole={selectedRole} onSelectRole={setSelectedRole} />
              </motion.section>
            )}

            {/* Step 3: Results */}
            {analysis && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">3</span>
                  <h2 className="text-sm font-semibold text-foreground uppercase tracking-wider">Skill Gap Analysis</h2>
                </div>
                <SkillGapResults
                  matchedSkills={analysis.matched}
                  missingSkills={analysis.missing}
                  readinessPercentage={analysis.readiness}
                  roleTitle={analysis.roleTitle}
                />
              </motion.section>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Index;
