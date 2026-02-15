export interface JobRole {
  id: string;
  title: string;
  description: string;
  requiredSkills: string[];
}

export const jobRoles: JobRole[] = [
  {
    id: "backend",
    title: "Backend Developer",
    description: "Server-side logic, databases, and API development",
    requiredSkills: [
      "Python", "Java", "Node.js", "SQL", "PostgreSQL", "MongoDB",
      "REST API", "GraphQL", "Docker", "Kubernetes", "AWS", "Git",
      "Redis", "Linux", "CI/CD", "Microservices", "TypeScript",
      "Express.js", "Django", "Flask", "Spring Boot", "RabbitMQ",
      "Elasticsearch", "Nginx", "Terraform"
    ],
  },
  {
    id: "frontend",
    title: "Frontend Developer",
    description: "User interfaces, responsive design, and browser technologies",
    requiredSkills: [
      "HTML", "CSS", "JavaScript", "TypeScript", "React", "Vue.js",
      "Angular", "Next.js", "Tailwind CSS", "Sass", "Webpack", "Git",
      "REST API", "GraphQL", "Jest", "Cypress", "Figma", "Responsive Design",
      "Accessibility", "Performance Optimization", "Redux", "Node.js",
      "npm", "Bootstrap", "Material UI"
    ],
  },
  {
    id: "fullstack",
    title: "Full Stack Developer",
    description: "End-to-end development across frontend and backend",
    requiredSkills: [
      "HTML", "CSS", "JavaScript", "TypeScript", "React", "Node.js",
      "Python", "SQL", "PostgreSQL", "MongoDB", "REST API", "GraphQL",
      "Docker", "AWS", "Git", "CI/CD", "Next.js", "Tailwind CSS",
      "Express.js", "Redis", "Linux", "Jest", "Webpack", "Kubernetes",
      "Microservices", "Figma", "Responsive Design", "Nginx"
    ],
  },
];
