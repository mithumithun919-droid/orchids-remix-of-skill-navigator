export interface Internship {
  id: string;
  company: string;
  role: string;
  requiredSkills: string[];
  duration: string;
  applyLink: string;
  course: string;
  minLevel: "Beginner" | "Intermediate" | "Advanced";
  minCompletedWeeks: number;
}

export const internships: Internship[] = [
  { id: "i1", company: "Google", role: "Software Engineering Intern", requiredSkills: ["Python", "Java", "Data Structures", "Algorithms"], duration: "3 months", applyLink: "https://careers.google.com", course: "Backend Developer", minLevel: "Intermediate", minCompletedWeeks: 3 },
  { id: "i2", company: "Microsoft", role: "Frontend Developer Intern", requiredSkills: ["React", "TypeScript", "CSS", "JavaScript"], duration: "6 months", applyLink: "https://careers.microsoft.com", course: "Frontend Developer", minLevel: "Beginner", minCompletedWeeks: 2 },
  { id: "i3", company: "Amazon", role: "Full Stack Intern", requiredSkills: ["Node.js", "React", "AWS", "SQL"], duration: "3 months", applyLink: "https://amazon.jobs", course: "Full Stack Developer", minLevel: "Intermediate", minCompletedWeeks: 4 },
  { id: "i4", company: "Meta", role: "React Developer Intern", requiredSkills: ["React", "JavaScript", "GraphQL", "CSS"], duration: "4 months", applyLink: "https://metacareers.com", course: "Frontend Developer", minLevel: "Beginner", minCompletedWeeks: 2 },
  { id: "i5", company: "Netflix", role: "Backend Intern", requiredSkills: ["Java", "Microservices", "Docker", "Kubernetes"], duration: "6 months", applyLink: "https://jobs.netflix.com", course: "Backend Developer", minLevel: "Advanced", minCompletedWeeks: 5 },
  { id: "i6", company: "Stripe", role: "API Developer Intern", requiredSkills: ["Python", "REST API", "SQL", "Git"], duration: "3 months", applyLink: "https://stripe.com/jobs", course: "Backend Developer", minLevel: "Intermediate", minCompletedWeeks: 3 },
  { id: "i7", company: "Shopify", role: "Full Stack Developer Intern", requiredSkills: ["React", "Node.js", "GraphQL", "TypeScript"], duration: "4 months", applyLink: "https://shopify.com/careers", course: "Full Stack Developer", minLevel: "Intermediate", minCompletedWeeks: 3 },
  { id: "i8", company: "Spotify", role: "Frontend Intern", requiredSkills: ["React", "TypeScript", "CSS", "REST API"], duration: "3 months", applyLink: "https://lifeatspotify.com", course: "Frontend Developer", minLevel: "Beginner", minCompletedWeeks: 2 },
  { id: "i9", company: "Uber", role: "Backend Engineering Intern", requiredSkills: ["Go", "Python", "Docker", "PostgreSQL"], duration: "6 months", applyLink: "https://uber.com/careers", course: "Backend Developer", minLevel: "Intermediate", minCompletedWeeks: 4 },
  { id: "i10", company: "Airbnb", role: "Full Stack Intern", requiredSkills: ["React", "Node.js", "MongoDB", "TypeScript"], duration: "3 months", applyLink: "https://careers.airbnb.com", course: "Full Stack Developer", minLevel: "Beginner", minCompletedWeeks: 2 },
  { id: "i11", company: "Twitter/X", role: "Frontend Engineer Intern", requiredSkills: ["React", "JavaScript", "Redux", "CSS"], duration: "4 months", applyLink: "https://careers.twitter.com", course: "Frontend Developer", minLevel: "Intermediate", minCompletedWeeks: 3 },
  { id: "i12", company: "Atlassian", role: "Software Intern", requiredSkills: ["Java", "React", "REST API", "Git"], duration: "3 months", applyLink: "https://atlassian.com/careers", course: "Full Stack Developer", minLevel: "Beginner", minCompletedWeeks: 2 },
];

export interface Vacancy {
  id: string;
  company: string;
  role: string;
  technicalSkills: string[];
  softSkills: string[];
  experience: string;
  course: string;
}

export const vacancies: Vacancy[] = [
  { id: "v1", company: "Google", role: "Senior Software Engineer", technicalSkills: ["Python", "Go", "Distributed Systems", "Kubernetes"], softSkills: ["Leadership", "Communication", "Problem Solving"], experience: "3-5 years", course: "Backend Developer" },
  { id: "v2", company: "Microsoft", role: "Frontend Engineer", technicalSkills: ["React", "TypeScript", "Azure", "GraphQL"], softSkills: ["Teamwork", "Creativity", "Attention to Detail"], experience: "2-4 years", course: "Frontend Developer" },
  { id: "v3", company: "Amazon", role: "Full Stack Developer", technicalSkills: ["Java", "React", "AWS", "DynamoDB"], softSkills: ["Ownership", "Problem Solving", "Communication"], experience: "2-5 years", course: "Full Stack Developer" },
  { id: "v4", company: "Meta", role: "React Engineer", technicalSkills: ["React", "GraphQL", "JavaScript", "Jest"], softSkills: ["Collaboration", "Innovation", "Communication"], experience: "1-3 years", course: "Frontend Developer" },
  { id: "v5", company: "Netflix", role: "Backend Engineer", technicalSkills: ["Java", "Spring Boot", "Cassandra", "Kafka"], softSkills: ["Independence", "Curiosity", "Judgment"], experience: "3-6 years", course: "Backend Developer" },
  { id: "v6", company: "Apple", role: "iOS/Full Stack Developer", technicalSkills: ["Swift", "React", "Node.js", "PostgreSQL"], softSkills: ["Attention to Detail", "Passion", "Collaboration"], experience: "2-4 years", course: "Full Stack Developer" },
  { id: "v7", company: "Salesforce", role: "Platform Engineer", technicalSkills: ["Java", "REST API", "SQL", "Docker"], softSkills: ["Customer Focus", "Teamwork", "Adaptability"], experience: "2-5 years", course: "Backend Developer" },
  { id: "v8", company: "LinkedIn", role: "Frontend Developer", technicalSkills: ["JavaScript", "Ember.js", "React", "CSS"], softSkills: ["Empathy", "Collaboration", "Learning Agility"], experience: "1-3 years", course: "Frontend Developer" },
  { id: "v9", company: "Twilio", role: "API Engineer", technicalSkills: ["Node.js", "REST API", "Python", "Redis"], softSkills: ["Communication", "Problem Solving", "Initiative"], experience: "2-4 years", course: "Backend Developer" },
  { id: "v10", company: "Figma", role: "Full Stack Engineer", technicalSkills: ["TypeScript", "React", "Node.js", "PostgreSQL"], softSkills: ["Design Thinking", "Collaboration", "Curiosity"], experience: "2-5 years", course: "Full Stack Developer" },
  { id: "v11", company: "Vercel", role: "Frontend Engineer", technicalSkills: ["Next.js", "React", "TypeScript", "Tailwind CSS"], softSkills: ["Self-Starter", "Communication", "Detail-Oriented"], experience: "1-3 years", course: "Frontend Developer" },
  { id: "v12", company: "Datadog", role: "Backend Engineer", technicalSkills: ["Go", "Python", "Kubernetes", "Elasticsearch"], softSkills: ["Analytical Thinking", "Teamwork", "Ownership"], experience: "3-5 years", course: "Backend Developer" },
];

export interface InterviewQuestion {
  id: string;
  question: string;
  type: "technical" | "hr";
  difficulty: "easy" | "medium" | "hard";
  course: string;
  youtubeLink?: string;
}

export const interviewQuestions: InterviewQuestion[] = [
  // Backend
  { id: "iq1", question: "Explain the difference between SQL and NoSQL databases.", type: "technical", difficulty: "easy", course: "Backend Developer" },
  { id: "iq2", question: "What is the CAP theorem?", type: "technical", difficulty: "medium", course: "Backend Developer" },
  { id: "iq3", question: "Design a rate limiter for an API.", type: "technical", difficulty: "hard", course: "Backend Developer" },
  { id: "iq4", question: "Explain REST API design best practices.", type: "technical", difficulty: "easy", course: "Backend Developer" },
  { id: "iq5", question: "What are microservices and when should you use them?", type: "technical", difficulty: "medium", course: "Backend Developer" },
  // Frontend
  { id: "iq6", question: "What is the Virtual DOM and how does it work?", type: "technical", difficulty: "easy", course: "Frontend Developer" },
  { id: "iq7", question: "Explain the difference between useEffect and useLayoutEffect.", type: "technical", difficulty: "medium", course: "Frontend Developer" },
  { id: "iq8", question: "How would you optimize a React application's performance?", type: "technical", difficulty: "hard", course: "Frontend Developer" },
  { id: "iq9", question: "What is CSS specificity?", type: "technical", difficulty: "easy", course: "Frontend Developer" },
  { id: "iq10", question: "Explain client-side routing vs server-side routing.", type: "technical", difficulty: "medium", course: "Frontend Developer" },
  // Full Stack
  { id: "iq11", question: "How do you handle authentication in a full-stack app?", type: "technical", difficulty: "medium", course: "Full Stack Developer" },
  { id: "iq12", question: "Explain the concept of Server-Side Rendering.", type: "technical", difficulty: "easy", course: "Full Stack Developer" },
  { id: "iq13", question: "Design a real-time notification system.", type: "technical", difficulty: "hard", course: "Full Stack Developer" },
  { id: "iq14", question: "What is GraphQL and how does it differ from REST?", type: "technical", difficulty: "medium", course: "Full Stack Developer" },
  { id: "iq15", question: "Explain database indexing and when to use it.", type: "technical", difficulty: "medium", course: "Full Stack Developer" },
  // HR questions for all
  { id: "iq16", question: "Tell me about yourself and your journey into tech.", type: "hr", difficulty: "easy", course: "Backend Developer" },
  { id: "iq17", question: "Describe a challenging project and how you handled it.", type: "hr", difficulty: "medium", course: "Backend Developer" },
  { id: "iq18", question: "Where do you see yourself in 5 years?", type: "hr", difficulty: "easy", course: "Frontend Developer" },
  { id: "iq19", question: "How do you handle disagreements in a team?", type: "hr", difficulty: "medium", course: "Frontend Developer" },
  { id: "iq20", question: "What motivates you to be a developer?", type: "hr", difficulty: "easy", course: "Full Stack Developer" },
  { id: "iq21", question: "Describe a time you had to learn a new technology quickly.", type: "hr", difficulty: "medium", course: "Full Stack Developer" },
  { id: "iq22", question: "How do you prioritize tasks when working on multiple features?", type: "hr", difficulty: "medium", course: "Full Stack Developer" },
];

export const interviewYoutubeLinks: { title: string; url: string; course: string; difficulty: "easy" | "medium" | "hard" }[] = [
  { title: "Backend Interview Questions - Top 50", url: "https://www.youtube.com/watch?v=1Z1Y1Q1Z1Z1", course: "Backend Developer", difficulty: "easy" },
  { title: "System Design Interview Prep", url: "https://www.youtube.com/watch?v=2Z2Y2Q2Z2Z2", course: "Backend Developer", difficulty: "hard" },
  { title: "React Interview Questions 2024", url: "https://www.youtube.com/watch?v=3Z3Y3Q3Z3Z3", course: "Frontend Developer", difficulty: "medium" },
  { title: "CSS & JavaScript Interview Prep", url: "https://www.youtube.com/watch?v=4Z4Y4Q4Z4Z4", course: "Frontend Developer", difficulty: "easy" },
  { title: "Full Stack Interview Guide", url: "https://www.youtube.com/watch?v=5Z5Y5Q5Z5Z5", course: "Full Stack Developer", difficulty: "medium" },
  { title: "HR Interview Tips for Developers", url: "https://www.youtube.com/watch?v=6Z6Y6Q6Z6Z6", course: "Full Stack Developer", difficulty: "easy" },
];
