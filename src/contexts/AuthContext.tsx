import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { supabase } from "@/lib/supabase";

export interface WeeklyScore {
  week: number;
  score: number;
  total: number;
  date: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  course: string;
  skillLevel: "Beginner" | "Intermediate" | "Advanced";
  weeklyProgress: Record<number, "not_started" | "in_progress" | "completed">;
  aptitudeScores: WeeklyScore[];
  resumeFile?: string;
}

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string, course: string, skillLevel: "Beginner" | "Intermediate" | "Advanced") => Promise<boolean>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  updateWeekProgress: (week: number, status: "not_started" | "in_progress" | "completed") => Promise<void>;
  addAptitudeScore: (score: WeeklyScore) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

async function fetchUserProfile(userId: string): Promise<UserProfile | null> {
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (!profile) return null;

  const { data: weekStatuses } = await supabase
    .from("week_statuses")
    .select("week, status")
    .eq("user_id", userId);

  const { data: scores } = await supabase
    .from("aptitude_scores")
    .select("week, score, total, date")
    .eq("user_id", userId)
    .order("date", { ascending: true });

  const weeklyProgress: Record<number, "not_started" | "in_progress" | "completed"> = {};
  (weekStatuses || []).forEach((ws: { week: number; status: string }) => {
    weeklyProgress[ws.week] = ws.status as "not_started" | "in_progress" | "completed";
  });

  return {
    id: profile.id,
    name: profile.name,
    email: profile.email,
    course: profile.course,
    skillLevel: profile.skill_level as "Beginner" | "Intermediate" | "Advanced",
    weeklyProgress,
    aptitudeScores: (scores || []).map((s: { week: number; score: number; total: number; date: string }) => ({
      week: s.week,
      score: s.score,
      total: s.total,
      date: s.date,
    })),
    resumeFile: profile.resume_file || undefined,
  };
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check current session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        const profile = await fetchUserProfile(session.user.id);
        setUser(profile);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_OUT") {
        setUser(null);
      } else if (session?.user && (event === "SIGNED_IN" || event === "TOKEN_REFRESHED")) {
        const profile = await fetchUserProfile(session.user.id);
        setUser(profile);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return !error;
  };

  const signup = async (
    name: string,
    email: string,
    password: string,
    course: string,
    skillLevel: "Beginner" | "Intermediate" | "Advanced"
  ): Promise<boolean> => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name, course, skill_level: skillLevel } },
    });
    if (error || !data.user) return false;

    const { error: profileError } = await supabase.from("profiles").insert({
      id: data.user.id,
      name,
      email,
      course,
      skill_level: skillLevel,
    });

    if (profileError) return false;

    // If email confirmation is required, sign in immediately
    if (!data.session) {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) {
        // Email confirmation might be required - still set user from profile
        const profile = await fetchUserProfile(data.user.id);
        setUser(profile);
        return true;
      }
    }

    const profile = await fetchUserProfile(data.user.id);
    setUser(profile);
    return true;
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return;

    const dbUpdates: Record<string, unknown> = {};
    if (updates.name !== undefined) dbUpdates.name = updates.name;
    if (updates.course !== undefined) dbUpdates.course = updates.course;
    if (updates.skillLevel !== undefined) dbUpdates.skill_level = updates.skillLevel;
    if (updates.resumeFile !== undefined) dbUpdates.resume_file = updates.resumeFile;
    if ("resumeFile" in updates && updates.resumeFile === undefined) dbUpdates.resume_file = null;

    if (Object.keys(dbUpdates).length > 0) {
      await supabase.from("profiles").update(dbUpdates).eq("id", user.id);
    }

    setUser(prev => prev ? { ...prev, ...updates } : null);
  };

  const updateWeekProgress = async (week: number, status: "not_started" | "in_progress" | "completed") => {
    if (!user) return;

    await supabase.from("week_statuses").upsert(
      { user_id: user.id, week, status, updated_at: new Date().toISOString() },
      { onConflict: "user_id,week" }
    );

    setUser(prev => prev ? {
      ...prev,
      weeklyProgress: { ...prev.weeklyProgress, [week]: status },
    } : null);
  };

  const addAptitudeScore = async (score: WeeklyScore) => {
    if (!user) return;

    await supabase.from("aptitude_scores").upsert(
      { user_id: user.id, week: score.week, score: score.score, total: score.total, date: score.date },
      { onConflict: "user_id,week" }
    );

    setUser(prev => {
      if (!prev) return null;
      const existing = prev.aptitudeScores.filter(s => s.week !== score.week);
      return { ...prev, aptitudeScores: [...existing, score] };
    });
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, loading, login, signup, logout, updateProfile, updateWeekProgress, addAptitudeScore }}>
      {children}
    </AuthContext.Provider>
  );
};
