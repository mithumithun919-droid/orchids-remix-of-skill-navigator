const SKILL_DICTIONARY: string[] = [
  "Python", "Java", "JavaScript", "TypeScript", "C++", "C#", "Go", "Rust", "Ruby", "PHP", "Swift", "Kotlin",
  "HTML", "CSS", "React", "Vue.js", "Angular", "Next.js", "Svelte", "jQuery",
  "Node.js", "Express.js", "Django", "Flask", "Spring Boot", "FastAPI", "Rails",
  "SQL", "PostgreSQL", "MongoDB", "MySQL", "Redis", "SQLite", "DynamoDB", "Cassandra", "Elasticsearch",
  "REST API", "GraphQL", "gRPC", "WebSocket",
  "Docker", "Kubernetes", "AWS", "Azure", "GCP", "Terraform", "Ansible",
  "Git", "GitHub", "GitLab", "Bitbucket",
  "CI/CD", "Jenkins", "GitHub Actions", "CircleCI",
  "Linux", "Bash", "Shell",
  "Nginx", "Apache",
  "Microservices", "Serverless",
  "Jest", "Cypress", "Selenium", "Mocha",
  "Webpack", "Vite", "Babel", "ESLint",
  "Tailwind CSS", "Bootstrap", "Sass", "Material UI", "Styled Components",
  "Redux", "Zustand", "MobX",
  "Figma", "Sketch", "Adobe XD",
  "Responsive Design", "Accessibility", "Performance Optimization",
  "npm", "yarn", "pnpm",
  "RabbitMQ", "Kafka", "Apache Kafka",
  "Machine Learning", "TensorFlow", "PyTorch",
  "Agile", "Scrum", "Jira",
];

// Aliases for common resume text patterns
const SKILL_ALIASES: Record<string, string> = {
  "react.js": "React",
  "reactjs": "React",
  "vue": "Vue.js",
  "vuejs": "Vue.js",
  "angular.js": "Angular",
  "angularjs": "Angular",
  "node": "Node.js",
  "nodejs": "Node.js",
  "express": "Express.js",
  "expressjs": "Express.js",
  "next": "Next.js",
  "nextjs": "Next.js",
  "postgres": "PostgreSQL",
  "mongo": "MongoDB",
  "tailwind": "Tailwind CSS",
  "springboot": "Spring Boot",
  "spring": "Spring Boot",
  "k8s": "Kubernetes",
  "amazon web services": "AWS",
  "google cloud": "GCP",
  "google cloud platform": "GCP",
  "continuous integration": "CI/CD",
  "continuous deployment": "CI/CD",
  "rest": "REST API",
  "restful": "REST API",
  "material-ui": "Material UI",
  "mui": "Material UI",
  "scss": "Sass",
  "rabbitmq": "RabbitMQ",
  "elastic search": "Elasticsearch",
};

export function extractSkills(text: string): string[] {
  const normalizedText = text.toLowerCase();
  const detectedSkills = new Set<string>();

  // Check aliases first
  for (const [alias, skill] of Object.entries(SKILL_ALIASES)) {
    if (normalizedText.includes(alias.toLowerCase())) {
      detectedSkills.add(skill);
    }
  }

  // Check dictionary
  for (const skill of SKILL_DICTIONARY) {
    const searchTerm = skill.toLowerCase();
    // Word boundary-ish check
    const regex = new RegExp(`(?:^|[\\s,;.|/()\\[\\]])${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:$|[\\s,;.|/()\\[\\]])`, 'i');
    if (regex.test(` ${normalizedText} `)) {
      detectedSkills.add(skill);
    }
  }

  return Array.from(detectedSkills).sort();
}

export async function extractTextFromFile(file: File): Promise<string> {
  const extension = file.name.split('.').pop()?.toLowerCase();

  if (extension === 'pdf') {
    return extractTextFromPDF(file);
  } else if (extension === 'docx') {
    return extractTextFromDOCX(file);
  } else if (extension === 'txt') {
    return file.text();
  }

  throw new Error('Unsupported file format. Please upload a PDF, DOCX, or TXT file.');
}

async function extractTextFromPDF(file: File): Promise<string> {
  const pdfjsLib = await import('pdfjs-dist');
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  let text = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    text += content.items.map((item: any) => item.str).join(' ') + '\n';
  }

  return text;
}

async function extractTextFromDOCX(file: File): Promise<string> {
  const mammoth = await import('mammoth');
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
}
