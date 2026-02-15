export interface Course {
  title: string;
  platform: string;
  url: string;
  type: "free" | "paid";
}

export interface WeekPlan {
  week: number;
  title: string;
  topics: string[];
  project: string;
}

export interface SkillLearningData {
  skill: string;
  description: string;
  courses: Course[];
  roadmap: WeekPlan[];
}

const createLearningData = (
  skill: string,
  description: string,
  courses: Course[],
  weekTopics: { title: string; topics: string[]; project: string }[]
): SkillLearningData => ({
  skill,
  description,
  courses,
  roadmap: weekTopics.map((w, i) => ({ week: i + 1, ...w })),
});

export const learningDatabase: Record<string, SkillLearningData> = {
  Python: createLearningData(
    "Python",
    "A versatile programming language used in web development, data science, automation, and more.",
    [
      { title: "Python for Everybody", platform: "YouTube", url: "https://www.youtube.com/watch?v=8DvywoWv6fI", type: "free" },
      { title: "100 Days of Code - Python", platform: "Udemy", url: "https://www.udemy.com/course/100-days-of-code/", type: "paid" },
      { title: "Automate the Boring Stuff", platform: "YouTube", url: "https://www.youtube.com/watch?v=1F_OgqRuSdI", type: "free" },
    ],
    [
      { title: "Fundamentals", topics: ["Variables", "Data types", "Control flow", "Functions"], project: "Build a calculator CLI" },
      { title: "Data Structures", topics: ["Lists", "Dictionaries", "Sets", "Tuples", "Comprehensions"], project: "Build a contact book" },
      { title: "OOP & Modules", topics: ["Classes", "Inheritance", "Modules", "Packages"], project: "Build a library management system" },
      { title: "File I/O & APIs", topics: ["File handling", "JSON", "HTTP requests", "REST APIs"], project: "Build a weather app" },
      { title: "Testing & Tools", topics: ["Unit testing", "Debugging", "Virtual environments", "pip"], project: "Add tests to previous projects" },
      { title: "Final Project", topics: ["Project planning", "Code review", "Documentation", "Deployment"], project: "Build a full CLI application" },
    ]
  ),
  Java: createLearningData(
    "Java",
    "A robust, object-oriented language widely used in enterprise applications and Android development.",
    [
      { title: "Java Tutorial for Beginners", platform: "YouTube", url: "https://www.youtube.com/watch?v=eIrMbAQSU34", type: "free" },
      { title: "Java Programming Masterclass", platform: "Udemy", url: "https://www.udemy.com/course/java-the-complete-java-developer-course/", type: "paid" },
    ],
    [
      { title: "Basics & Syntax", topics: ["JDK setup", "Variables", "Operators", "Control flow"], project: "Build a number guessing game" },
      { title: "OOP Concepts", topics: ["Classes", "Objects", "Inheritance", "Polymorphism"], project: "Build a student management system" },
      { title: "Collections & Generics", topics: ["ArrayList", "HashMap", "Iterators", "Generics"], project: "Build a to-do list app" },
      { title: "Exception Handling & I/O", topics: ["Try-catch", "File I/O", "Streams", "Serialization"], project: "Build a file processor" },
      { title: "Multithreading & JDBC", topics: ["Threads", "Synchronization", "JDBC", "SQL queries"], project: "Build a database CRUD app" },
      { title: "Final Project", topics: ["Design patterns", "Testing with JUnit", "Maven/Gradle", "Deployment"], project: "Build a complete Java application" },
    ]
  ),
  "Node.js": createLearningData(
    "Node.js",
    "JavaScript runtime for building scalable server-side applications.",
    [
      { title: "Node.js Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=Oe421EPjeBE", type: "free" },
      { title: "The Complete Node.js Developer Course", platform: "Udemy", url: "https://www.udemy.com/course/the-complete-nodejs-developer-course-2/", type: "paid" },
    ],
    [
      { title: "Node Basics", topics: ["Node.js architecture", "Modules", "npm", "Event loop"], project: "Build a CLI tool" },
      { title: "Express.js", topics: ["Routing", "Middleware", "Error handling", "Templates"], project: "Build a basic web server" },
      { title: "Databases", topics: ["MongoDB", "Mongoose", "CRUD operations", "Validation"], project: "Build a REST API" },
      { title: "Authentication", topics: ["JWT", "bcrypt", "Sessions", "OAuth"], project: "Add auth to your API" },
      { title: "Advanced Topics", topics: ["WebSockets", "File uploads", "Caching", "Rate limiting"], project: "Build a real-time chat" },
      { title: "Deployment", topics: ["Docker", "PM2", "Nginx", "CI/CD"], project: "Deploy your application" },
    ]
  ),
  SQL: createLearningData("SQL", "Standard language for managing relational databases.", [
    { title: "SQL Tutorial - Full Course", platform: "YouTube", url: "https://www.youtube.com/watch?v=HXV3zeQKqGY", type: "free" },
    { title: "The Complete SQL Bootcamp", platform: "Udemy", url: "https://www.udemy.com/course/the-complete-sql-bootcamp/", type: "paid" },
  ], [
    { title: "Basics", topics: ["SELECT", "WHERE", "ORDER BY", "LIMIT"], project: "Query a sample database" },
    { title: "Joins & Aggregation", topics: ["INNER JOIN", "LEFT JOIN", "GROUP BY", "HAVING"], project: "Build reports from multiple tables" },
    { title: "Subqueries & Functions", topics: ["Subqueries", "Window functions", "CTEs", "String functions"], project: "Complex data analysis" },
    { title: "Database Design", topics: ["Normalization", "ERD", "Constraints", "Indexes"], project: "Design a schema from scratch" },
    { title: "Advanced SQL", topics: ["Stored procedures", "Triggers", "Views", "Transactions"], project: "Build a stored procedure library" },
    { title: "Performance", topics: ["Query optimization", "Execution plans", "Indexing strategies", "Partitioning"], project: "Optimize slow queries" },
  ]),
  React: createLearningData("React", "A JavaScript library for building user interfaces.", [
    { title: "React Tutorial for Beginners", platform: "YouTube", url: "https://www.youtube.com/watch?v=SqcY0GlETPk", type: "free" },
    { title: "React - The Complete Guide", platform: "Udemy", url: "https://www.udemy.com/course/react-the-complete-guide-incl-redux/", type: "paid" },
  ], [
    { title: "JSX & Components", topics: ["JSX syntax", "Functional components", "Props", "Rendering lists"], project: "Build a profile card" },
    { title: "State & Events", topics: ["useState", "Event handling", "Conditional rendering", "Forms"], project: "Build a counter app" },
    { title: "Effects & Context", topics: ["useEffect", "Context API", "Custom hooks", "Refs"], project: "Build a theme switcher" },
    { title: "Routing & APIs", topics: ["React Router", "Fetch API", "Loading states", "Error handling"], project: "Build a multi-page app" },
    { title: "State Management", topics: ["Redux", "Zustand", "React Query", "Optimistic updates"], project: "Build a shopping cart" },
    { title: "Testing & Deploy", topics: ["Jest", "React Testing Library", "CI/CD", "Vercel/Netlify"], project: "Test and deploy your app" },
  ]),
  Docker: createLearningData("Docker", "Platform for developing, shipping, and running applications in containers.", [
    { title: "Docker Tutorial for Beginners", platform: "YouTube", url: "https://www.youtube.com/watch?v=fqMOX6JJhGo", type: "free" },
    { title: "Docker & Kubernetes: The Practical Guide", platform: "Udemy", url: "https://www.udemy.com/course/docker-kubernetes-the-practical-guide/", type: "paid" },
  ], [
    { title: "Docker Basics", topics: ["Installation", "Images", "Containers", "Docker Hub"], project: "Run your first container" },
    { title: "Dockerfiles", topics: ["FROM", "COPY", "RUN", "CMD", "Multi-stage builds"], project: "Containerize a web app" },
    { title: "Docker Compose", topics: ["Services", "Networks", "Volumes", "Environment variables"], project: "Multi-container setup" },
    { title: "Networking & Storage", topics: ["Bridge networks", "Volumes", "Bind mounts", "Port mapping"], project: "Networked app stack" },
    { title: "Best Practices", topics: ["Image optimization", "Security", "Logging", "Health checks"], project: "Optimize your images" },
    { title: "Production", topics: ["Docker Swarm", "Registry", "CI/CD integration", "Monitoring"], project: "Production deployment pipeline" },
  ]),
  AWS: createLearningData("AWS", "Amazon Web Services - leading cloud computing platform.", [
    { title: "AWS Certified Cloud Practitioner", platform: "YouTube", url: "https://www.youtube.com/watch?v=SOTamWNgDKc", type: "free" },
    { title: "Ultimate AWS Certified Solutions Architect", platform: "Udemy", url: "https://www.udemy.com/course/aws-certified-solutions-architect-associate-saa-c03/", type: "paid" },
  ], [
    { title: "Cloud Fundamentals", topics: ["AWS overview", "IAM", "Regions", "Billing"], project: "Set up your AWS account" },
    { title: "Compute & Storage", topics: ["EC2", "S3", "EBS", "Lambda"], project: "Deploy a static website on S3" },
    { title: "Databases", topics: ["RDS", "DynamoDB", "ElastiCache", "Aurora"], project: "Set up a managed database" },
    { title: "Networking", topics: ["VPC", "Subnets", "Security Groups", "Route 53"], project: "Configure a VPC" },
    { title: "Serverless", topics: ["Lambda", "API Gateway", "SQS", "SNS"], project: "Build a serverless API" },
    { title: "DevOps", topics: ["CloudFormation", "CodePipeline", "ECS", "CloudWatch"], project: "Full CI/CD pipeline on AWS" },
  ]),
  Git: createLearningData("Git", "Distributed version control system for tracking code changes.", [
    { title: "Git and GitHub for Beginners", platform: "YouTube", url: "https://www.youtube.com/watch?v=RGOj5yH7evk", type: "free" },
    { title: "Git Complete", platform: "Udemy", url: "https://www.udemy.com/course/git-complete/", type: "paid" },
  ], [
    { title: "Basics", topics: ["init", "add", "commit", "status", "log"], project: "Track a project with Git" },
    { title: "Branching", topics: ["branch", "checkout", "merge", "rebase"], project: "Feature branch workflow" },
    { title: "Remote Repos", topics: ["clone", "push", "pull", "fetch", "GitHub"], project: "Collaborate on GitHub" },
    { title: "Advanced", topics: ["Interactive rebase", "Cherry-pick", "Stash", "Tags"], project: "Clean up commit history" },
    { title: "Workflows", topics: ["Git Flow", "Trunk-based", "PR reviews", "Conventional commits"], project: "Team workflow simulation" },
    { title: "CI/CD Integration", topics: ["GitHub Actions", "Hooks", "Protected branches", "Release management"], project: "Automated pipeline" },
  ]),
  TypeScript: createLearningData("TypeScript", "Typed superset of JavaScript that compiles to plain JavaScript.", [
    { title: "TypeScript Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=BwuLxPH8IDs", type: "free" },
    { title: "Understanding TypeScript", platform: "Udemy", url: "https://www.udemy.com/course/understanding-typescript/", type: "paid" },
  ], [
    { title: "Type Basics", topics: ["Primitives", "Arrays", "Objects", "Type inference"], project: "Convert a JS file to TS" },
    { title: "Advanced Types", topics: ["Unions", "Intersections", "Generics", "Type guards"], project: "Build a typed utility library" },
    { title: "Interfaces & Classes", topics: ["Interfaces", "Classes", "Abstract classes", "Decorators"], project: "OOP in TypeScript" },
    { title: "Functions & Generics", topics: ["Function types", "Overloads", "Generic constraints", "Utility types"], project: "Typed API client" },
    { title: "Modules & Config", topics: ["tsconfig", "Modules", "Declaration files", "Path aliases"], project: "Configure a TS project" },
    { title: "Real-World TS", topics: ["React + TS", "Node + TS", "Testing", "Best practices"], project: "Full-stack TypeScript app" },
  ]),
  HTML: createLearningData("HTML", "Standard markup language for creating web pages.", [
    { title: "HTML Full Course", platform: "YouTube", url: "https://www.youtube.com/watch?v=kUMe1FH4CHE", type: "free" },
  ], [
    { title: "Basics", topics: ["Document structure", "Tags", "Attributes", "Text formatting"], project: "Build a personal page" },
    { title: "Forms & Media", topics: ["Forms", "Inputs", "Audio", "Video", "Images"], project: "Build a survey form" },
    { title: "Semantic HTML", topics: ["header", "nav", "main", "article", "section"], project: "Semantic blog page" },
    { title: "Tables & Lists", topics: ["Tables", "Ordered lists", "Unordered lists", "Description lists"], project: "Data presentation page" },
    { title: "Accessibility", topics: ["ARIA", "Alt text", "Keyboard navigation", "Screen readers"], project: "Accessible form" },
    { title: "HTML5 APIs", topics: ["Canvas", "Geolocation", "Local Storage", "Web Workers"], project: "Interactive HTML5 app" },
  ]),
  CSS: createLearningData("CSS", "Stylesheet language for describing the presentation of HTML documents.", [
    { title: "CSS Tutorial - Full Course", platform: "YouTube", url: "https://www.youtube.com/watch?v=OXGznpKZ_sA", type: "free" },
    { title: "Advanced CSS and Sass", platform: "Udemy", url: "https://www.udemy.com/course/advanced-css-and-sass/", type: "paid" },
  ], [
    { title: "Selectors & Box Model", topics: ["Selectors", "Box model", "Margin", "Padding", "Border"], project: "Style a card component" },
    { title: "Layout", topics: ["Flexbox", "Grid", "Positioning", "Float"], project: "Build a responsive layout" },
    { title: "Typography & Colors", topics: ["Fonts", "Text properties", "Colors", "Gradients"], project: "Typography showcase" },
    { title: "Responsive Design", topics: ["Media queries", "Mobile-first", "Viewport units", "Container queries"], project: "Responsive landing page" },
    { title: "Animations", topics: ["Transitions", "Keyframes", "Transforms", "Performance"], project: "Animated components" },
    { title: "Modern CSS", topics: ["CSS Variables", "CSS Modules", "PostCSS", "CSS-in-JS"], project: "Modern CSS architecture" },
  ]),
  JavaScript: createLearningData("JavaScript", "The programming language of the web for interactive applications.", [
    { title: "JavaScript Full Course", platform: "YouTube", url: "https://www.youtube.com/watch?v=PkZNo7MFNFg", type: "free" },
    { title: "The Complete JavaScript Course", platform: "Udemy", url: "https://www.udemy.com/course/the-complete-javascript-course/", type: "paid" },
  ], [
    { title: "Fundamentals", topics: ["Variables", "Data types", "Operators", "Control flow"], project: "Interactive calculator" },
    { title: "Functions & Arrays", topics: ["Functions", "Arrow functions", "Array methods", "Destructuring"], project: "To-do list app" },
    { title: "DOM & Events", topics: ["DOM manipulation", "Event listeners", "Event delegation", "Forms"], project: "Interactive quiz" },
    { title: "Async JS", topics: ["Promises", "async/await", "Fetch API", "Error handling"], project: "Weather dashboard" },
    { title: "OOP & Modules", topics: ["Classes", "Prototypes", "ES Modules", "Closures"], project: "Modular app architecture" },
    { title: "Advanced Patterns", topics: ["Design patterns", "Performance", "Security", "Testing"], project: "Production-ready app" },
  ]),
  "REST API": createLearningData("REST API", "Architectural style for designing networked applications.", [
    { title: "REST API Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=-MTSQjw5DrM", type: "free" },
  ], [
    { title: "HTTP Basics", topics: ["Methods", "Status codes", "Headers", "Request/Response"], project: "Explore APIs with Postman" },
    { title: "REST Principles", topics: ["Resources", "URIs", "Statelessness", "HATEOAS"], project: "Design a REST API" },
    { title: "Building APIs", topics: ["Express.js routes", "Controllers", "Middleware", "Validation"], project: "Build a CRUD API" },
    { title: "Auth & Security", topics: ["JWT", "API keys", "CORS", "Rate limiting"], project: "Secure your API" },
    { title: "Documentation", topics: ["Swagger", "OpenAPI", "Versioning", "Error handling"], project: "Document your API" },
    { title: "Testing & Deploy", topics: ["Integration tests", "Load testing", "CI/CD", "Monitoring"], project: "Production API" },
  ]),
  GraphQL: createLearningData("GraphQL", "Query language for APIs providing a complete description of data.", [
    { title: "GraphQL Full Course", platform: "YouTube", url: "https://www.youtube.com/watch?v=ed8SzALpx1Q", type: "free" },
  ], [
    { title: "Basics", topics: ["Queries", "Mutations", "Schema", "Types"], project: "First GraphQL queries" },
    { title: "Schema Design", topics: ["Object types", "Enums", "Interfaces", "Input types"], project: "Design a schema" },
    { title: "Resolvers", topics: ["Query resolvers", "Mutation resolvers", "Context", "Data sources"], project: "Build a GraphQL server" },
    { title: "Client-Side", topics: ["Apollo Client", "useQuery", "useMutation", "Cache"], project: "React + GraphQL app" },
    { title: "Advanced", topics: ["Subscriptions", "Pagination", "Batching", "Error handling"], project: "Real-time features" },
    { title: "Production", topics: ["Performance", "Security", "Monitoring", "Federation"], project: "Production GraphQL API" },
  ]),
  PostgreSQL: createLearningData("PostgreSQL", "Powerful open-source relational database system.", [
    { title: "PostgreSQL Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=qw--VYLpxG4", type: "free" },
  ], [
    { title: "Setup & Basics", topics: ["Installation", "psql", "CREATE DATABASE", "Data types"], project: "Set up your first database" },
    { title: "CRUD & Queries", topics: ["INSERT", "SELECT", "UPDATE", "DELETE", "WHERE"], project: "Data management app" },
    { title: "Relations", topics: ["Foreign keys", "Joins", "Constraints", "Indexes"], project: "Relational schema design" },
    { title: "Advanced Queries", topics: ["CTEs", "Window functions", "JSON operations", "Full-text search"], project: "Advanced data analysis" },
    { title: "Administration", topics: ["Users", "Permissions", "Backups", "Replication"], project: "Database admin tasks" },
    { title: "Performance", topics: ["EXPLAIN ANALYZE", "Index tuning", "Connection pooling", "Partitioning"], project: "Performance optimization" },
  ]),
  MongoDB: createLearningData("MongoDB", "NoSQL document database for modern applications.", [
    { title: "MongoDB Crash Course", platform: "YouTube", url: "https://www.youtube.com/watch?v=-56x56UppqQ", type: "free" },
  ], [
    { title: "Basics", topics: ["Installation", "BSON", "Collections", "Documents"], project: "MongoDB setup" },
    { title: "CRUD", topics: ["insertOne", "find", "updateOne", "deleteOne", "Filters"], project: "Document CRUD app" },
    { title: "Queries", topics: ["Query operators", "Projection", "Sorting", "Aggregation"], project: "Data aggregation pipeline" },
    { title: "Schema Design", topics: ["Embedding", "Referencing", "Indexes", "Validation"], project: "Schema design patterns" },
    { title: "Mongoose", topics: ["Schemas", "Models", "Middleware", "Population"], project: "Node.js + MongoDB app" },
    { title: "Production", topics: ["Replica sets", "Sharding", "Security", "Monitoring"], project: "Production deployment" },
  ]),
  Kubernetes: createLearningData("Kubernetes", "Container orchestration platform for automating deployment and scaling.", [
    { title: "Kubernetes Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=X48VuDVv0do", type: "free" },
  ], [
    { title: "Concepts", topics: ["Pods", "Nodes", "Clusters", "kubectl"], project: "Deploy your first pod" },
    { title: "Workloads", topics: ["Deployments", "ReplicaSets", "DaemonSets", "StatefulSets"], project: "Manage workloads" },
    { title: "Networking", topics: ["Services", "Ingress", "DNS", "Network policies"], project: "Expose an application" },
    { title: "Storage & Config", topics: ["PVs", "PVCs", "ConfigMaps", "Secrets"], project: "Stateful application" },
    { title: "Helm & Operators", topics: ["Helm charts", "Operators", "CRDs", "Kustomize"], project: "Package your app" },
    { title: "Production", topics: ["Monitoring", "Logging", "RBAC", "Autoscaling"], project: "Production cluster" },
  ]),
  Redis: createLearningData("Redis", "In-memory data structure store used as database, cache, and message broker.", [
    { title: "Redis Crash Course", platform: "YouTube", url: "https://www.youtube.com/watch?v=jgpVdJB2sKQ", type: "free" },
  ], [
    { title: "Basics", topics: ["Installation", "CLI", "Strings", "Keys"], project: "Redis CLI exploration" },
    { title: "Data Structures", topics: ["Lists", "Sets", "Hashes", "Sorted Sets"], project: "Leaderboard system" },
    { title: "Caching", topics: ["Cache patterns", "TTL", "Eviction policies", "Cache invalidation"], project: "API response caching" },
    { title: "Pub/Sub", topics: ["Publishers", "Subscribers", "Channels", "Patterns"], project: "Real-time notifications" },
    { title: "Advanced", topics: ["Transactions", "Lua scripting", "Streams", "Modules"], project: "Rate limiter" },
    { title: "Production", topics: ["Persistence", "Replication", "Cluster mode", "Sentinel"], project: "Production Redis setup" },
  ]),
  "CI/CD": createLearningData("CI/CD", "Continuous Integration and Continuous Deployment practices.", [
    { title: "CI/CD Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=scEDHsr3APg", type: "free" },
  ], [
    { title: "Fundamentals", topics: ["CI vs CD", "Pipelines", "Build automation", "Testing"], project: "Manual deployment analysis" },
    { title: "GitHub Actions", topics: ["Workflows", "Jobs", "Steps", "Triggers"], project: "First GitHub Action" },
    { title: "Testing in CI", topics: ["Unit tests", "Integration tests", "Code coverage", "Linting"], project: "Automated test pipeline" },
    { title: "Deployment", topics: ["Staging", "Production", "Blue-green", "Canary"], project: "Multi-environment deploy" },
    { title: "Docker in CI", topics: ["Build images", "Push to registry", "Docker Compose", "Caching"], project: "Containerized pipeline" },
    { title: "Advanced", topics: ["Monitoring", "Rollbacks", "Feature flags", "Security scanning"], project: "Complete CI/CD pipeline" },
  ]),
  Microservices: createLearningData("Microservices", "Architectural style structuring apps as a collection of loosely coupled services.", [
    { title: "Microservices Explained", platform: "YouTube", url: "https://www.youtube.com/watch?v=rv4LlmLmVWk", type: "free" },
  ], [
    { title: "Concepts", topics: ["Monolith vs Microservices", "Domain-driven design", "Bounded contexts", "API contracts"], project: "Decompose a monolith" },
    { title: "Communication", topics: ["REST", "gRPC", "Message queues", "Event-driven"], project: "Service communication" },
    { title: "Data Management", topics: ["Database per service", "Saga pattern", "CQRS", "Event sourcing"], project: "Distributed data management" },
    { title: "Infrastructure", topics: ["Docker", "Kubernetes", "Service mesh", "API Gateway"], project: "Containerized services" },
    { title: "Resilience", topics: ["Circuit breaker", "Retry", "Bulkhead", "Timeout"], project: "Resilient service" },
    { title: "Observability", topics: ["Distributed tracing", "Centralized logging", "Metrics", "Alerting"], project: "Full observability stack" },
  ]),
  Linux: createLearningData("Linux", "Open-source operating system essential for server management.", [
    { title: "Linux for Beginners", platform: "YouTube", url: "https://www.youtube.com/watch?v=sWbUDq4S6Y8", type: "free" },
  ], [
    { title: "Basics", topics: ["Terminal", "File system", "Navigation", "File operations"], project: "Navigate the terminal" },
    { title: "Permissions & Users", topics: ["chmod", "chown", "Users", "Groups"], project: "User management" },
    { title: "Text Processing", topics: ["grep", "sed", "awk", "pipes"], project: "Log file analysis" },
    { title: "System Admin", topics: ["Processes", "Services", "Cron", "systemd"], project: "Automate tasks" },
    { title: "Networking", topics: ["SSH", "curl", "wget", "iptables", "DNS"], project: "Remote server setup" },
    { title: "Shell Scripting", topics: ["Bash scripts", "Variables", "Loops", "Functions"], project: "Automation scripts" },
  ]),
  "Vue.js": createLearningData("Vue.js", "Progressive JavaScript framework for building user interfaces.", [
    { title: "Vue.js Course for Beginners", platform: "YouTube", url: "https://www.youtube.com/watch?v=FXpIoQ_rT_c", type: "free" },
  ], [
    { title: "Basics", topics: ["Vue instance", "Templates", "Directives", "Data binding"], project: "Hello Vue app" },
    { title: "Components", topics: ["Props", "Events", "Slots", "Lifecycle"], project: "Component library" },
    { title: "Composition API", topics: ["ref", "reactive", "computed", "watch"], project: "Composition API app" },
    { title: "Routing", topics: ["Vue Router", "Route guards", "Dynamic routes", "Nested routes"], project: "Multi-page app" },
    { title: "State Management", topics: ["Pinia", "Actions", "Getters", "Plugins"], project: "State-managed app" },
    { title: "Production", topics: ["Testing", "SSR with Nuxt", "Deployment", "Performance"], project: "Production Vue app" },
  ]),
  Angular: createLearningData("Angular", "Platform for building mobile and desktop web applications.", [
    { title: "Angular Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=3qBXWUpoPHo", type: "free" },
  ], [
    { title: "Setup & Basics", topics: ["CLI", "Components", "Templates", "Data binding"], project: "First Angular app" },
    { title: "Directives & Pipes", topics: ["ngIf", "ngFor", "Custom pipes", "Directives"], project: "Dynamic list" },
    { title: "Services & DI", topics: ["Services", "Dependency injection", "HttpClient", "Observables"], project: "API integration" },
    { title: "Routing", topics: ["RouterModule", "Guards", "Lazy loading", "Resolvers"], project: "Multi-page app" },
    { title: "Forms", topics: ["Reactive forms", "Template forms", "Validation", "Custom validators"], project: "Complex form" },
    { title: "Advanced", topics: ["State management", "Testing", "PWA", "Performance"], project: "Production Angular app" },
  ]),
  "Next.js": createLearningData("Next.js", "React framework for production with SSR and static site generation.", [
    { title: "Next.js Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=mTz0GXj8NN0", type: "free" },
  ], [
    { title: "Fundamentals", topics: ["Pages", "Routing", "Layouts", "App Router"], project: "Next.js blog" },
    { title: "Data Fetching", topics: ["Server Components", "Client Components", "fetch", "ISR"], project: "Dynamic data page" },
    { title: "API Routes", topics: ["Route handlers", "Middleware", "Edge functions", "REST APIs"], project: "Full-stack Next.js" },
    { title: "Styling", topics: ["CSS Modules", "Tailwind", "Styled Components", "Themes"], project: "Styled application" },
    { title: "Auth & DB", topics: ["NextAuth", "Prisma", "Database", "Protected routes"], project: "Auth system" },
    { title: "Deployment", topics: ["Vercel", "Docker", "Environment variables", "Performance"], project: "Production deployment" },
  ]),
  "Tailwind CSS": createLearningData("Tailwind CSS", "Utility-first CSS framework for rapid UI development.", [
    { title: "Tailwind CSS Full Course", platform: "YouTube", url: "https://www.youtube.com/watch?v=lCxcTsOHrjo", type: "free" },
  ], [
    { title: "Basics", topics: ["Utility classes", "Spacing", "Colors", "Typography"], project: "Style a page" },
    { title: "Layout", topics: ["Flexbox", "Grid", "Container", "Responsive"], project: "Responsive layout" },
    { title: "Components", topics: ["Cards", "Buttons", "Forms", "Navigation"], project: "Component library" },
    { title: "Customization", topics: ["Config", "Custom colors", "Plugins", "Themes"], project: "Custom design system" },
    { title: "Animations", topics: ["Transitions", "Transforms", "Keyframes", "Motion"], project: "Animated components" },
    { title: "Production", topics: ["Purging", "JIT", "Dark mode", "Best practices"], project: "Production-ready styling" },
  ]),
  "Express.js": createLearningData("Express.js", "Fast, minimalist web framework for Node.js.", [
    { title: "Express.js Crash Course", platform: "YouTube", url: "https://www.youtube.com/watch?v=SccSCuHhOw0", type: "free" },
  ], [
    { title: "Setup", topics: ["Installation", "Hello World", "Nodemon", "Project structure"], project: "Basic Express server" },
    { title: "Routing", topics: ["Route methods", "Route parameters", "Query strings", "Router"], project: "RESTful routes" },
    { title: "Middleware", topics: ["Built-in", "Third-party", "Custom", "Error handling"], project: "Middleware chain" },
    { title: "Data", topics: ["MongoDB", "Mongoose", "CRUD", "Validation"], project: "Database-backed API" },
    { title: "Auth", topics: ["Passport.js", "JWT", "Sessions", "OAuth"], project: "Auth system" },
    { title: "Production", topics: ["Security", "Rate limiting", "CORS", "Deployment"], project: "Production API" },
  ]),
  Django: createLearningData("Django", "High-level Python web framework for rapid development.", [
    { title: "Django Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=F5mRW0jo-U4", type: "free" },
  ], [
    { title: "Setup", topics: ["Installation", "Project structure", "Apps", "Settings"], project: "First Django project" },
    { title: "Models & ORM", topics: ["Models", "Migrations", "QuerySets", "Admin"], project: "Blog models" },
    { title: "Views & Templates", topics: ["Function views", "Class views", "Templates", "Forms"], project: "Dynamic pages" },
    { title: "REST API", topics: ["DRF", "Serializers", "ViewSets", "Authentication"], project: "REST API" },
    { title: "Auth", topics: ["User model", "Login/Logout", "Permissions", "Groups"], project: "Auth system" },
    { title: "Deployment", topics: ["Gunicorn", "Nginx", "Docker", "AWS"], project: "Production deploy" },
  ]),
  Flask: createLearningData("Flask", "Lightweight Python web framework for building web applications.", [
    { title: "Flask Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=Z1RJmh_OqeA", type: "free" },
  ], [
    { title: "Basics", topics: ["Installation", "Routes", "Templates", "Static files"], project: "Hello Flask" },
    { title: "Templates & Forms", topics: ["Jinja2", "WTForms", "Validation", "CSRF"], project: "Form handling" },
    { title: "Database", topics: ["SQLAlchemy", "Migrations", "CRUD", "Relationships"], project: "Database app" },
    { title: "Auth", topics: ["Flask-Login", "Registration", "Sessions", "Hashing"], project: "User auth" },
    { title: "REST API", topics: ["Flask-RESTful", "Marshmallow", "JWT", "Swagger"], project: "REST API" },
    { title: "Deploy", topics: ["Gunicorn", "Docker", "Heroku", "CI/CD"], project: "Production deployment" },
  ]),
  "Spring Boot": createLearningData("Spring Boot", "Java framework for building production-ready applications.", [
    { title: "Spring Boot Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=9SGDpanrc8U", type: "free" },
  ], [
    { title: "Setup", topics: ["Spring Initializr", "Project structure", "Annotations", "Properties"], project: "First Spring Boot app" },
    { title: "REST APIs", topics: ["Controllers", "RequestMapping", "ResponseEntity", "DTOs"], project: "CRUD REST API" },
    { title: "Data Access", topics: ["Spring Data JPA", "Repositories", "Entities", "Relations"], project: "Database integration" },
    { title: "Security", topics: ["Spring Security", "JWT", "OAuth2", "CORS"], project: "Secured API" },
    { title: "Testing", topics: ["JUnit", "Mockito", "MockMvc", "Integration tests"], project: "Test coverage" },
    { title: "Production", topics: ["Actuator", "Docker", "Logging", "Deployment"], project: "Production deployment" },
  ]),
  Sass: createLearningData("Sass", "CSS preprocessor adding variables, nesting, and more.", [
    { title: "Sass Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=_a5j7KoflTs", type: "free" },
  ], [
    { title: "Basics", topics: ["Variables", "Nesting", "Partials", "Import"], project: "Sass-powered page" },
    { title: "Mixins & Functions", topics: ["Mixins", "Functions", "Operators", "Interpolation"], project: "Utility mixins" },
    { title: "Control Flow", topics: ["@if", "@for", "@each", "@while"], project: "Generated utilities" },
    { title: "Architecture", topics: ["BEM", "7-1 pattern", "ITCSS", "Namespacing"], project: "Scalable CSS architecture" },
    { title: "Responsive", topics: ["Media queries", "Breakpoint mixins", "Fluid typography", "Grid systems"], project: "Responsive framework" },
    { title: "Modern Sass", topics: ["Modules", "dart-sass", "PostCSS integration", "Migration"], project: "Modern Sass project" },
  ]),
  Webpack: createLearningData("Webpack", "Module bundler for modern JavaScript applications.", [
    { title: "Webpack 5 Crash Course", platform: "YouTube", url: "https://www.youtube.com/watch?v=IZGNcSuwBZs", type: "free" },
  ], [
    { title: "Basics", topics: ["Entry", "Output", "Loaders", "Plugins"], project: "Basic webpack config" },
    { title: "Loaders", topics: ["babel-loader", "css-loader", "file-loader", "ts-loader"], project: "Multi-file processing" },
    { title: "Plugins", topics: ["HtmlWebpackPlugin", "MiniCssExtract", "DefinePlugin", "CopyPlugin"], project: "Plugin pipeline" },
    { title: "Dev Server", topics: ["webpack-dev-server", "HMR", "Proxy", "Source maps"], project: "Development setup" },
    { title: "Optimization", topics: ["Code splitting", "Tree shaking", "Lazy loading", "Caching"], project: "Optimized build" },
    { title: "Production", topics: ["Production config", "Bundle analysis", "Performance budgets", "CI integration"], project: "Production build" },
  ]),
  Jest: createLearningData("Jest", "Delightful JavaScript testing framework.", [
    { title: "Jest Crash Course", platform: "YouTube", url: "https://www.youtube.com/watch?v=7r4xVDI2vho", type: "free" },
  ], [
    { title: "Basics", topics: ["Setup", "test/it", "expect", "Matchers"], project: "First test suite" },
    { title: "Advanced Matchers", topics: ["toEqual", "toContain", "toThrow", "Asymmetric"], project: "Complex assertions" },
    { title: "Mocking", topics: ["jest.fn", "jest.mock", "spyOn", "Mock implementations"], project: "Mocked module tests" },
    { title: "Async Testing", topics: ["Promises", "async/await", "Timers", "Callbacks"], project: "Async test suite" },
    { title: "React Testing", topics: ["React Testing Library", "Render", "Queries", "User events"], project: "Component tests" },
    { title: "CI Integration", topics: ["Coverage", "Watch mode", "CI config", "Snapshot testing"], project: "Full test pipeline" },
  ]),
  Cypress: createLearningData("Cypress", "End-to-end testing framework for web applications.", [
    { title: "Cypress Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=u8vMu7viCm8", type: "free" },
  ], [
    { title: "Setup", topics: ["Installation", "Test runner", "First test", "Selectors"], project: "First Cypress test" },
    { title: "Commands", topics: ["visit", "get", "click", "type", "Assertions"], project: "Form testing" },
    { title: "Patterns", topics: ["Page objects", "Custom commands", "Fixtures", "Intercept"], project: "Test patterns" },
    { title: "API Testing", topics: ["cy.request", "Intercept", "Stubbing", "Waiting"], project: "API test suite" },
    { title: "Visual Testing", topics: ["Screenshots", "Videos", "Visual regression", "Viewport"], project: "Visual tests" },
    { title: "CI/CD", topics: ["GitHub Actions", "Parallel runs", "Dashboard", "Reporting"], project: "CI integration" },
  ]),
  Figma: createLearningData("Figma", "Collaborative interface design tool.", [
    { title: "Figma Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=FTFaQWZBqQ8", type: "free" },
  ], [
    { title: "Interface", topics: ["Tools", "Layers", "Frames", "Shapes"], project: "Explore Figma" },
    { title: "Design", topics: ["Typography", "Colors", "Effects", "Images"], project: "Design a card" },
    { title: "Components", topics: ["Create components", "Variants", "Auto layout", "Constraints"], project: "Component library" },
    { title: "Prototyping", topics: ["Interactions", "Transitions", "Scrolling", "Overlays"], project: "Interactive prototype" },
    { title: "Design Systems", topics: ["Styles", "Tokens", "Libraries", "Documentation"], project: "Design system" },
    { title: "Collaboration", topics: ["Sharing", "Comments", "Dev mode", "Handoff"], project: "Team workflow" },
  ]),
  "Responsive Design": createLearningData("Responsive Design", "Designing websites that work across all device sizes.", [
    { title: "Responsive Web Design", platform: "YouTube", url: "https://www.youtube.com/watch?v=srvUrASNj0s", type: "free" },
  ], [
    { title: "Foundations", topics: ["Viewport", "Mobile-first", "Fluid grids", "Flexible images"], project: "Responsive page" },
    { title: "CSS Techniques", topics: ["Media queries", "Flexbox", "Grid", "Container queries"], project: "Adaptive layout" },
    { title: "Typography", topics: ["Fluid typography", "clamp()", "Responsive units", "Line length"], project: "Readable text" },
    { title: "Images & Media", topics: ["srcset", "picture", "Lazy loading", "Art direction"], project: "Responsive media" },
    { title: "Patterns", topics: ["Navigation patterns", "Card layouts", "Tables", "Forms"], project: "Pattern library" },
    { title: "Testing", topics: ["Device testing", "Browser tools", "Accessibility", "Performance"], project: "Cross-device testing" },
  ]),
  Accessibility: createLearningData("Accessibility", "Making web content usable by people with disabilities.", [
    { title: "Web Accessibility", platform: "YouTube", url: "https://www.youtube.com/watch?v=e2nkq3h1P68", type: "free" },
  ], [
    { title: "Basics", topics: ["WCAG", "POUR principles", "Assistive tech", "Semantic HTML"], project: "Accessibility audit" },
    { title: "Keyboard", topics: ["Focus management", "Tab order", "Skip links", "Focus traps"], project: "Keyboard navigation" },
    { title: "ARIA", topics: ["Roles", "Properties", "States", "Live regions"], project: "ARIA implementation" },
    { title: "Visual", topics: ["Color contrast", "Text sizing", "Motion", "Dark mode"], project: "Visual accessibility" },
    { title: "Forms", topics: ["Labels", "Error messages", "Validation", "Autocomplete"], project: "Accessible forms" },
    { title: "Testing", topics: ["Screen readers", "axe", "Lighthouse", "Manual testing"], project: "A11y test suite" },
  ]),
  "Performance Optimization": createLearningData("Performance Optimization", "Techniques to make web applications faster.", [
    { title: "Web Performance", platform: "YouTube", url: "https://www.youtube.com/watch?v=AQqFZ5t8uNc", type: "free" },
  ], [
    { title: "Metrics", topics: ["Core Web Vitals", "LCP", "FID", "CLS"], project: "Performance baseline" },
    { title: "Loading", topics: ["Code splitting", "Lazy loading", "Preloading", "Prefetching"], project: "Optimized loading" },
    { title: "Rendering", topics: ["Virtual DOM", "Memoization", "useMemo", "useCallback"], project: "Render optimization" },
    { title: "Assets", topics: ["Image optimization", "Font loading", "CSS optimization", "Bundling"], project: "Asset pipeline" },
    { title: "Network", topics: ["Caching", "CDN", "Compression", "HTTP/2"], project: "Network optimization" },
    { title: "Monitoring", topics: ["Lighthouse", "Web Vitals", "Real User Monitoring", "Budgets"], project: "Performance monitoring" },
  ]),
  Redux: createLearningData("Redux", "Predictable state container for JavaScript apps.", [
    { title: "Redux Toolkit Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=bbkBuqC1rU4", type: "free" },
  ], [
    { title: "Concepts", topics: ["Store", "Actions", "Reducers", "Dispatch"], project: "Counter app" },
    { title: "Redux Toolkit", topics: ["createSlice", "configureStore", "createAsyncThunk", "Immer"], project: "Todo app" },
    { title: "React Redux", topics: ["Provider", "useSelector", "useDispatch", "Connect"], project: "Connected components" },
    { title: "Async", topics: ["Thunks", "createAsyncThunk", "Loading states", "Error handling"], project: "API integration" },
    { title: "Advanced", topics: ["Middleware", "Selectors", "Normalization", "RTK Query"], project: "Advanced patterns" },
    { title: "Testing", topics: ["Testing reducers", "Testing thunks", "Integration tests", "Best practices"], project: "Redux test suite" },
  ]),
  npm: createLearningData("npm", "Package manager for JavaScript.", [
    { title: "npm Crash Course", platform: "YouTube", url: "https://www.youtube.com/watch?v=jHDhaSSKmB0", type: "free" },
  ], [
    { title: "Basics", topics: ["Installation", "init", "install", "package.json"], project: "Initialize a project" },
    { title: "Dependencies", topics: ["Dev dependencies", "Peer deps", "Versioning", "Lock files"], project: "Manage dependencies" },
    { title: "Scripts", topics: ["npm scripts", "Pre/post hooks", "Cross-env", "Concurrently"], project: "Custom scripts" },
    { title: "Publishing", topics: ["npm publish", "Scoped packages", "Versioning", "README"], project: "Publish a package" },
    { title: "Security", topics: ["npm audit", "Vulnerabilities", "Updates", "Overrides"], project: "Security audit" },
    { title: "Advanced", topics: ["Workspaces", "Monorepos", "npx", "Private registry"], project: "Monorepo setup" },
  ]),
  Bootstrap: createLearningData("Bootstrap", "Popular CSS framework for responsive web development.", [
    { title: "Bootstrap 5 Crash Course", platform: "YouTube", url: "https://www.youtube.com/watch?v=-qfEOE4vtxE", type: "free" },
  ], [
    { title: "Setup", topics: ["CDN", "npm", "Grid system", "Containers"], project: "Bootstrap page" },
    { title: "Components", topics: ["Navbar", "Cards", "Buttons", "Forms"], project: "Component showcase" },
    { title: "Layout", topics: ["Grid", "Flexbox", "Spacing", "Responsive breakpoints"], project: "Responsive layout" },
    { title: "Utilities", topics: ["Colors", "Borders", "Shadows", "Display"], project: "Utility classes" },
    { title: "JavaScript", topics: ["Modals", "Tooltips", "Carousel", "Collapse"], project: "Interactive components" },
    { title: "Customization", topics: ["Sass variables", "Themes", "Custom components", "Build tools"], project: "Custom Bootstrap theme" },
  ]),
  "Material UI": createLearningData("Material UI", "React component library implementing Material Design.", [
    { title: "Material UI Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=BHEPVdfBAqE", type: "free" },
  ], [
    { title: "Setup", topics: ["Installation", "ThemeProvider", "CssBaseline", "Typography"], project: "MUI setup" },
    { title: "Components", topics: ["Button", "TextField", "Card", "AppBar"], project: "Component showcase" },
    { title: "Layout", topics: ["Box", "Grid", "Stack", "Container"], project: "MUI layout" },
    { title: "Theming", topics: ["createTheme", "Palette", "Typography", "Breakpoints"], project: "Custom theme" },
    { title: "Data Display", topics: ["Table", "List", "Chip", "Avatar"], project: "Data display page" },
    { title: "Advanced", topics: ["Custom components", "sx prop", "styled()", "Slots"], project: "Advanced MUI app" },
  ]),
  RabbitMQ: createLearningData("RabbitMQ", "Open-source message broker for distributed systems.", [
    { title: "RabbitMQ Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=NQ3fZtyXji0", type: "free" },
  ], [
    { title: "Basics", topics: ["Installation", "Queues", "Exchanges", "Bindings"], project: "Hello World queue" },
    { title: "Patterns", topics: ["Work queues", "Pub/Sub", "Routing", "Topics"], project: "Message routing" },
    { title: "Reliability", topics: ["Acknowledgments", "Persistence", "Publisher confirms", "Dead letters"], project: "Reliable messaging" },
    { title: "Integration", topics: ["Node.js client", "Python client", "Connection management", "Channels"], project: "App integration" },
    { title: "Management", topics: ["Management UI", "Monitoring", "Alerts", "Policies"], project: "Queue management" },
    { title: "Production", topics: ["Clustering", "High availability", "Performance", "Security"], project: "Production setup" },
  ]),
  Elasticsearch: createLearningData("Elasticsearch", "Distributed search and analytics engine.", [
    { title: "Elasticsearch Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=C3tlMqaNSaI", type: "free" },
  ], [
    { title: "Basics", topics: ["Installation", "Indexes", "Documents", "REST API"], project: "First index" },
    { title: "Queries", topics: ["Match", "Term", "Bool", "Range"], project: "Search queries" },
    { title: "Aggregations", topics: ["Metrics", "Bucket", "Pipeline", "Nested"], project: "Data analytics" },
    { title: "Mapping", topics: ["Data types", "Analyzers", "Tokenizers", "Custom mappings"], project: "Custom mappings" },
    { title: "Integration", topics: ["Node.js client", "Bulk API", "Scroll", "Reindex"], project: "App integration" },
    { title: "Production", topics: ["Clusters", "Shards", "Replicas", "Monitoring"], project: "Production cluster" },
  ]),
  Nginx: createLearningData("Nginx", "High-performance web server and reverse proxy.", [
    { title: "Nginx Crash Course", platform: "YouTube", url: "https://www.youtube.com/watch?v=7VAI73roXaY", type: "free" },
  ], [
    { title: "Basics", topics: ["Installation", "Config files", "Directives", "Contexts"], project: "Serve a static site" },
    { title: "Reverse Proxy", topics: ["proxy_pass", "Upstream", "Load balancing", "Headers"], project: "Reverse proxy setup" },
    { title: "SSL/TLS", topics: ["Let's Encrypt", "Certificates", "HTTPS redirect", "HSTS"], project: "HTTPS setup" },
    { title: "Performance", topics: ["Caching", "Gzip", "Static assets", "Connection limits"], project: "Performance tuning" },
    { title: "Security", topics: ["Rate limiting", "Access control", "Headers", "WAF"], project: "Secure configuration" },
    { title: "Advanced", topics: ["Rewrite rules", "Maps", "Lua", "Monitoring"], project: "Advanced config" },
  ]),
  Terraform: createLearningData("Terraform", "Infrastructure as Code tool for building cloud infrastructure.", [
    { title: "Terraform Tutorial", platform: "YouTube", url: "https://www.youtube.com/watch?v=SLB_c_ayRMo", type: "free" },
  ], [
    { title: "Basics", topics: ["Installation", "Providers", "Resources", "terraform init/plan/apply"], project: "First Terraform config" },
    { title: "Variables", topics: ["Input variables", "Output values", "Locals", "Data sources"], project: "Parameterized config" },
    { title: "State", topics: ["State files", "Remote state", "State locking", "Import"], project: "Remote state setup" },
    { title: "Modules", topics: ["Creating modules", "Module registry", "Versioning", "Composition"], project: "Reusable modules" },
    { title: "AWS Resources", topics: ["EC2", "VPC", "S3", "RDS", "IAM"], project: "AWS infrastructure" },
    { title: "Production", topics: ["Workspaces", "CI/CD", "Sentinel", "Best practices"], project: "Production IaC pipeline" },
  ]),
};

// Fallback for skills not in the database
export const getSkillLearningData = (skillName: string): SkillLearningData => {
  if (learningDatabase[skillName]) {
    return learningDatabase[skillName];
  }
  
  return {
    skill: skillName,
    description: `${skillName} is an important technology skill for modern development.`,
    courses: [
      { title: `Learn ${skillName} - Full Course`, platform: "YouTube", url: `https://www.youtube.com/results?search_query=${encodeURIComponent(skillName + " tutorial")}`, type: "free" },
      { title: `${skillName} - The Complete Guide`, platform: "Udemy", url: `https://www.udemy.com/courses/search/?q=${encodeURIComponent(skillName)}`, type: "paid" },
    ],
    roadmap: [
      { week: 1, title: "Fundamentals", topics: ["Core concepts", "Setup & installation", "Basic syntax", "Hello world"], project: "Introductory project" },
      { week: 2, title: "Core Features", topics: ["Key features", "Common patterns", "Best practices", "Documentation"], project: "Practice exercises" },
      { week: 3, title: "Intermediate", topics: ["Advanced concepts", "Real-world patterns", "Error handling", "Testing"], project: "Intermediate project" },
      { week: 4, title: "Integration", topics: ["Third-party tools", "API integration", "Database connection", "Deployment"], project: "Integration project" },
      { week: 5, title: "Advanced Topics", topics: ["Performance optimization", "Security", "Scalability", "Monitoring"], project: "Advanced project" },
      { week: 6, title: "Capstone", topics: ["Project planning", "Implementation", "Code review", "Deployment"], project: "Complete capstone project" },
    ],
  };
};
