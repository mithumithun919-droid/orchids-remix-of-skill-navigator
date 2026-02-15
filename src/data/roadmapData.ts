export interface RoadmapWeek {
  week: number;
  title: string;
  description: string;
  youtubeLinks: { title: string; url: string }[];
  topics: string[];
}

export interface CourseRoadmap {
  courseId: string;
  courseName: string;
  weeks: RoadmapWeek[];
}

export const courseRoadmaps: Record<string, CourseRoadmap> = {
  backend: {
    courseId: "backend",
    courseName: "Backend Developer",
    weeks: [
      { week: 1, title: "Programming Fundamentals", description: "Learn Python/Java basics, variables, data types, and control flow.", youtubeLinks: [{ title: "Python Full Course for Beginners", url: "https://www.youtube.com/watch?v=8DvywoWv6fI" }, { title: "Java Tutorial for Beginners", url: "https://www.youtube.com/watch?v=eIrMbAQSU34" }], topics: ["Variables", "Data Types", "Control Flow", "Functions"] },
      { week: 2, title: "Database Fundamentals", description: "Master SQL basics, joins, and database design principles.", youtubeLinks: [{ title: "SQL Tutorial - Full Course", url: "https://www.youtube.com/watch?v=HXV3zeQKqGY" }, { title: "PostgreSQL Tutorial", url: "https://www.youtube.com/watch?v=qw--VYLpxG4" }], topics: ["SQL Basics", "Joins", "Database Design", "PostgreSQL"] },
      { week: 3, title: "REST API Development", description: "Build RESTful APIs with Node.js/Express or Python/Django.", youtubeLinks: [{ title: "Node.js & Express Tutorial", url: "https://www.youtube.com/watch?v=Oe421EPjeBE" }, { title: "REST API Design Best Practices", url: "https://www.youtube.com/watch?v=-MTSQjw5DrM" }], topics: ["REST Principles", "Express.js", "Routing", "Middleware"] },
      { week: 4, title: "Authentication & Security", description: "Implement JWT authentication, password hashing, and security best practices.", youtubeLinks: [{ title: "JWT Authentication Tutorial", url: "https://www.youtube.com/watch?v=mbsmsi7l3r4" }, { title: "Web Security Fundamentals", url: "https://www.youtube.com/watch?v=WlmKwIe9z1Q" }], topics: ["JWT", "bcrypt", "CORS", "Rate Limiting"] },
      { week: 5, title: "Docker & Deployment", description: "Containerize applications and deploy to cloud platforms.", youtubeLinks: [{ title: "Docker Tutorial for Beginners", url: "https://www.youtube.com/watch?v=fqMOX6JJhGo" }, { title: "AWS for Beginners", url: "https://www.youtube.com/watch?v=SOTamWNgDKc" }], topics: ["Docker", "Docker Compose", "AWS", "CI/CD"] },
      { week: 6, title: "Advanced Topics & Project", description: "Learn microservices, message queues, and build a capstone project.", youtubeLinks: [{ title: "Microservices Explained", url: "https://www.youtube.com/watch?v=rv4LlmLmVWk" }, { title: "Redis Crash Course", url: "https://www.youtube.com/watch?v=jgpVdJB2sKQ" }], topics: ["Microservices", "Redis", "Message Queues", "Capstone Project"] },
    ],
  },
  frontend: {
    courseId: "frontend",
    courseName: "Frontend Developer",
    weeks: [
      { week: 1, title: "HTML & CSS Fundamentals", description: "Master HTML5 semantic elements and CSS layouts.", youtubeLinks: [{ title: "HTML Full Course", url: "https://www.youtube.com/watch?v=kUMe1FH4CHE" }, { title: "CSS Tutorial", url: "https://www.youtube.com/watch?v=OXGznpKZ_sA" }], topics: ["HTML5", "CSS3", "Flexbox", "Grid"] },
      { week: 2, title: "JavaScript Deep Dive", description: "Learn modern JavaScript, ES6+, async/await, and DOM manipulation.", youtubeLinks: [{ title: "JavaScript Full Course", url: "https://www.youtube.com/watch?v=PkZNo7MFNFg" }, { title: "ES6 Tutorial", url: "https://www.youtube.com/watch?v=NCwa_xi0Uuc" }], topics: ["ES6+", "Promises", "DOM", "Events"] },
      { week: 3, title: "React Fundamentals", description: "Build components, manage state, and handle side effects in React.", youtubeLinks: [{ title: "React Tutorial for Beginners", url: "https://www.youtube.com/watch?v=SqcY0GlETPk" }, { title: "React Hooks Explained", url: "https://www.youtube.com/watch?v=TNhaISOUy6Q" }], topics: ["Components", "Props", "State", "Hooks"] },
      { week: 4, title: "State Management & Routing", description: "Implement complex state management and client-side routing.", youtubeLinks: [{ title: "Redux Toolkit Tutorial", url: "https://www.youtube.com/watch?v=bbkBuqC1rU4" }, { title: "React Router Tutorial", url: "https://www.youtube.com/watch?v=Ul3y1LXxzdU" }], topics: ["Redux", "React Router", "Context API", "Zustand"] },
      { week: 5, title: "Testing & Performance", description: "Write tests with Jest/RTL and optimize performance.", youtubeLinks: [{ title: "React Testing Library Tutorial", url: "https://www.youtube.com/watch?v=7r4xVDI2vho" }, { title: "React Performance", url: "https://www.youtube.com/watch?v=AQqFZ5t8uNc" }], topics: ["Jest", "RTL", "Memoization", "Code Splitting"] },
      { week: 6, title: "Advanced & Capstone", description: "Learn TypeScript with React, Next.js basics, and build a capstone.", youtubeLinks: [{ title: "TypeScript with React", url: "https://www.youtube.com/watch?v=BwuLxPH8IDs" }, { title: "Next.js Tutorial", url: "https://www.youtube.com/watch?v=mTz0GXj8NN0" }], topics: ["TypeScript", "Next.js", "Tailwind CSS", "Deployment"] },
    ],
  },
  fullstack: {
    courseId: "fullstack",
    courseName: "Full Stack Developer",
    weeks: [
      { week: 1, title: "Frontend Foundations", description: "HTML, CSS, JavaScript, and responsive design basics.", youtubeLinks: [{ title: "Web Development Full Course", url: "https://www.youtube.com/watch?v=nu_pCVPKzTk" }, { title: "Responsive Design Tutorial", url: "https://www.youtube.com/watch?v=srvUrASNj0s" }], topics: ["HTML", "CSS", "JavaScript", "Responsive Design"] },
      { week: 2, title: "React & UI Development", description: "Build modern UIs with React components and hooks.", youtubeLinks: [{ title: "React Complete Guide", url: "https://www.youtube.com/watch?v=SqcY0GlETPk" }, { title: "Tailwind CSS Tutorial", url: "https://www.youtube.com/watch?v=lCxcTsOHrjo" }], topics: ["React", "Tailwind CSS", "Component Design", "State"] },
      { week: 3, title: "Backend & APIs", description: "Build a Node.js/Express backend with RESTful APIs.", youtubeLinks: [{ title: "Node.js & Express Crash Course", url: "https://www.youtube.com/watch?v=Oe421EPjeBE" }, { title: "REST API Design", url: "https://www.youtube.com/watch?v=-MTSQjw5DrM" }], topics: ["Node.js", "Express", "REST APIs", "Middleware"] },
      { week: 4, title: "Databases & ORM", description: "Work with SQL and NoSQL databases using ORMs.", youtubeLinks: [{ title: "MongoDB Crash Course", url: "https://www.youtube.com/watch?v=-56x56UppqQ" }, { title: "PostgreSQL Tutorial", url: "https://www.youtube.com/watch?v=qw--VYLpxG4" }], topics: ["PostgreSQL", "MongoDB", "Prisma", "Mongoose"] },
      { week: 5, title: "Auth, Testing & DevOps", description: "Implement authentication, testing, and CI/CD pipelines.", youtubeLinks: [{ title: "JWT Auth Tutorial", url: "https://www.youtube.com/watch?v=mbsmsi7l3r4" }, { title: "Docker for Developers", url: "https://www.youtube.com/watch?v=fqMOX6JJhGo" }], topics: ["JWT", "Testing", "Docker", "CI/CD"] },
      { week: 6, title: "Full Stack Capstone", description: "Build and deploy a complete full-stack application.", youtubeLinks: [{ title: "Full Stack Project Tutorial", url: "https://www.youtube.com/watch?v=O3BUHwfHf84" }, { title: "Deploy Full Stack App", url: "https://www.youtube.com/watch?v=l134cBAJCuc" }], topics: ["Full Stack App", "Deployment", "Performance", "Security"] },
    ],
  },
};
