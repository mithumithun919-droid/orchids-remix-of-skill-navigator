import { useState, useCallback } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { Upload, FileText, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const ResumeUploadPage = () => {
  const { user, updateProfile } = useAuth();
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState(user?.resumeFile || "");

  if (!user) return null;

  const handleFile = useCallback((file: File) => {
    const validTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (!validTypes.includes(file.type)) {
      toast.error("Please upload a PDF or Word document");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be under 5MB");
      return;
    }
    setFileName(file.name);
    updateProfile({ resumeFile: file.name });
    toast.success("Resume uploaded successfully!");
  }, [updateProfile]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
  }, [handleFile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) handleFile(e.target.files[0]);
  };

  const removeResume = () => {
    setFileName("");
    updateProfile({ resumeFile: undefined });
    toast.success("Resume removed");
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">Resume Upload</h1>
        <p className="text-sm text-muted-foreground mt-1">Upload your resume for better recommendations</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        {fileName ? (
          <div className="text-center py-8">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-success/10 mb-4">
              <FileText className="h-8 w-8 text-success" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">Resume Uploaded</h3>
            <p className="text-sm text-muted-foreground mb-4">{fileName}</p>
            <div className="flex items-center justify-center gap-3">
              <label className="cursor-pointer">
                <Button variant="outline" size="sm" asChild>
                  <span>Replace</span>
                </Button>
                <input type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={handleChange} />
              </label>
              <Button variant="ghost" size="sm" onClick={removeResume} className="text-destructive hover:text-destructive">
                <X className="h-4 w-4 mr-1" /> Remove
              </Button>
            </div>
          </div>
        ) : (
          <label
            className={`block cursor-pointer rounded-xl border-2 border-dashed p-12 text-center transition-colors ${
              dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
            }`}
            onDragOver={e => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
          >
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-secondary mb-4">
              <Upload className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">Drop your resume here</h3>
            <p className="text-sm text-muted-foreground mb-3">or click to browse</p>
            <p className="text-xs text-muted-foreground">PDF, DOC, or DOCX - Max 5MB</p>
            <input type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={handleChange} />
          </label>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <h2 className="text-lg font-semibold text-foreground mb-3">Tips for a great resume</h2>
        <ul className="space-y-2">
          {[
            "Keep it to 1-2 pages maximum",
            "Include relevant technical skills and projects",
            "Quantify your achievements where possible",
            "Tailor your resume to the role you're applying for",
            "Include links to your GitHub and portfolio",
          ].map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-success shrink-0 mt-0.5" />
              {tip}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
};

export default ResumeUploadPage;
