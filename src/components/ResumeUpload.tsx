import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Upload, FileText, Loader2, CheckCircle2 } from "lucide-react";
import { extractTextFromFile, extractSkills } from "@/lib/skillExtractor";

interface ResumeUploadProps {
  onSkillsDetected: (skills: string[], resumeName: string) => void;
  isUploaded: boolean;
  resumeName: string;
}

const ResumeUpload = ({ onSkillsDetected, isUploaded, resumeName }: ResumeUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = useCallback(async (file: File) => {
    setError(null);
    setIsProcessing(true);
    try {
      const text = await extractTextFromFile(file);
      const skills = extractSkills(text);
      if (skills.length === 0) {
        setError("No technical skills detected. Please try a different resume.");
        setIsProcessing(false);
        return;
      }
      onSkillsDetected(skills, file.name);
    } catch (err: any) {
      setError(err.message || "Failed to process file.");
    } finally {
      setIsProcessing(false);
    }
  }, [onSkillsDetected]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  }, [processFile]);

  if (isUploaded) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-3 rounded-xl border border-success/30 bg-success/5 px-5 py-4"
      >
        <CheckCircle2 className="h-5 w-5 text-success" />
        <div>
          <p className="text-sm font-medium text-foreground">Resume uploaded</p>
          <p className="text-xs text-muted-foreground font-mono">{resumeName}</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <label
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed p-12 cursor-pointer transition-all duration-300 ${
          isDragging
            ? "border-primary bg-primary/5 glow-primary"
            : "border-border hover:border-primary/50 hover:bg-primary/5"
        }`}
      >
        <input
          type="file"
          accept=".pdf,.docx,.txt"
          onChange={handleFileSelect}
          className="hidden"
          disabled={isProcessing}
        />

        {isProcessing ? (
          <>
            <Loader2 className="h-12 w-12 text-primary animate-spin" />
            <p className="text-foreground font-medium">Analyzing your resume...</p>
            <p className="text-sm text-muted-foreground">Extracting skills from your document</p>
          </>
        ) : (
          <>
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20">
              <Upload className="h-7 w-7 text-primary" />
            </div>
            <div className="text-center">
              <p className="text-foreground font-semibold text-lg">Drop your resume here</p>
              <p className="text-sm text-muted-foreground mt-1">
                or <span className="text-primary font-medium">browse files</span>
              </p>
            </div>
            <div className="flex gap-2">
              {["PDF", "DOCX", "TXT"].map((fmt) => (
                <span key={fmt} className="rounded-full bg-secondary px-3 py-1 text-xs font-mono text-secondary-foreground">
                  {fmt}
                </span>
              ))}
            </div>
          </>
        )}
      </label>

      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-3 text-sm text-gap text-center"
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
};

export default ResumeUpload;
