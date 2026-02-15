import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { aptitudeQuestions } from "@/data/aptitudeData";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Lock, CheckCircle2, Clock, Brain, Calculator, MessageCircle } from "lucide-react";

const AptitudeTest = () => {
  const { user, addAptitudeScore } = useAuth();
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  if (!user) return null;

  const totalWeeks = 6;
  const completedWeeks = Object.entries(user.weeklyProgress)
    .filter(([, s]) => s === "completed")
    .map(([w]) => Number(w));

  const handleSubmit = () => {
    if (!selectedWeek) return;
    const questions = aptitudeQuestions[selectedWeek] || [];
    let correct = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) correct++;
    });
    setScore(correct);
    setSubmitted(true);
    addAptitudeScore({ week: selectedWeek, score: correct, total: questions.length, date: new Date().toISOString() });
    toast.success(`Test completed! You scored ${correct}/${questions.length}`);
  };

  const resetTest = () => {
    setSelectedWeek(null);
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  const categoryIcons = { logical: Brain, quantitative: Calculator, verbal: MessageCircle };

  if (!selectedWeek) {
    return (
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-foreground">Weekly Aptitude Tests</h1>
          <p className="text-sm text-muted-foreground mt-1">Complete a week's roadmap to unlock its aptitude test</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: totalWeeks }, (_, i) => i + 1).map(week => {
            const isUnlocked = completedWeeks.includes(week);
            const previousScore = user.aptitudeScores.find(s => s.week === week);

            return (
              <motion.div
                key={week}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: week * 0.05 }}
                className={`rounded-xl border p-5 ${
                  isUnlocked ? "border-primary/30 bg-card cursor-pointer hover:border-primary/60 transition-colors" : "border-border bg-secondary/30 opacity-60"
                }`}
                onClick={() => isUnlocked && setSelectedWeek(week)}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-foreground">Week {week}</h3>
                  {isUnlocked ? (
                    previousScore ? <CheckCircle2 className="h-5 w-5 text-success" /> : <Clock className="h-5 w-5 text-primary" />
                  ) : (
                    <Lock className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  {isUnlocked ? "10 questions - Logical, Quantitative & Verbal" : "Complete Week " + week + " roadmap to unlock"}
                </p>
                {previousScore && (
                  <div className={`text-sm font-mono font-medium ${
                    (previousScore.score / previousScore.total) >= 0.7 ? "text-success" :
                    (previousScore.score / previousScore.total) >= 0.4 ? "text-yellow-500" :
                    "text-destructive"
                  }`}>
                    Last score: {previousScore.score}/{previousScore.total} ({Math.round((previousScore.score / previousScore.total) * 100)}%)
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  const questions = aptitudeQuestions[selectedWeek] || [];

  if (submitted) {
    return (
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
          <div className={`inline-flex h-20 w-20 items-center justify-center rounded-full mb-4 ${
            (score / questions.length) >= 0.7 ? "bg-success/10 text-success" :
            (score / questions.length) >= 0.4 ? "bg-yellow-500/10 text-yellow-500" :
            "bg-destructive/10 text-destructive"
          }`}>
            <span className="text-3xl font-bold font-mono">{score}</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground">Week {selectedWeek} Test Results</h1>
          <p className="text-muted-foreground mt-2">You scored {score} out of {questions.length} ({Math.round((score / questions.length) * 100)}%)</p>
        </motion.div>

        {/* Review */}
        <div className="space-y-3">
          {questions.map((q, i) => {
            const userAnswer = answers[q.id];
            const isCorrect = userAnswer === q.correctAnswer;
            const CatIcon = categoryIcons[q.category];
            return (
              <div key={q.id} className={`rounded-xl border p-4 ${isCorrect ? "border-success/30 bg-success/5" : "border-destructive/30 bg-destructive/5"}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-mono text-muted-foreground">Q{i + 1}</span>
                  <CatIcon className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground capitalize">{q.category}</span>
                </div>
                <p className="text-sm font-medium text-foreground mb-2">{q.question}</p>
                <div className="space-y-1">
                  {q.options.map((opt, j) => (
                    <div key={j} className={`text-xs px-3 py-1.5 rounded ${
                      j === q.correctAnswer ? "bg-success/20 text-success font-medium" :
                      j === userAnswer && !isCorrect ? "bg-destructive/20 text-destructive" :
                      "text-muted-foreground"
                    }`}>
                      {opt} {j === q.correctAnswer && " (Correct)"} {j === userAnswer && j !== q.correctAnswer && " (Your answer)"}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex gap-3">
          <Button onClick={resetTest} variant="outline">Back to Tests</Button>
          <Button onClick={() => { setSubmitted(false); setAnswers({}); }}>Retake Test</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Week {selectedWeek} Aptitude Test</h1>
            <p className="text-sm text-muted-foreground mt-1">{questions.length} questions - Answer all to submit</p>
          </div>
          <Button variant="ghost" onClick={resetTest}>Back</Button>
        </div>
      </motion.div>

      <div className="space-y-6">
        {questions.map((q, i) => {
          const CatIcon = categoryIcons[q.category];
          return (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border bg-card p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-mono font-bold text-primary">Q{i + 1}</span>
                <CatIcon className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground capitalize">{q.category}</span>
              </div>
              <p className="text-sm font-medium text-foreground mb-4">{q.question}</p>
              <RadioGroup
                value={answers[q.id]?.toString()}
                onValueChange={v => setAnswers(prev => ({ ...prev, [q.id]: parseInt(v) }))}
              >
                {q.options.map((opt, j) => (
                  <div key={j} className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-secondary/50 transition-colors">
                    <RadioGroupItem value={j.toString()} id={`${q.id}-${j}`} />
                    <Label htmlFor={`${q.id}-${j}`} className="text-sm text-foreground cursor-pointer flex-1">{opt}</Label>
                  </div>
                ))}
              </RadioGroup>
            </motion.div>
          );
        })}
      </div>

      <Button
        onClick={handleSubmit}
        disabled={Object.keys(answers).length < questions.length}
        className="w-full"
        size="lg"
      >
        Submit Test ({Object.keys(answers).length}/{questions.length} answered)
      </Button>
    </div>
  );
};

export default AptitudeTest;
