/**
 * Skills section data, grouped the same way as the CV.
 * level: "Advanced" | "Intermediate" | "Basic", shown as a badge on each card.
 */
export const skillsData = {
  frontend: [
    { name: "Next.js", icon: "devicon:nextjs", level: "Intermediate" },
    { name: "React", icon: "devicon:react", level: "Intermediate" },
    { name: "TypeScript", icon: "devicon:typescript", level: "Intermediate" },
    { name: "JavaScript", icon: "devicon:javascript", level: "Intermediate" },
    { name: "HTML", icon: "devicon:html5", level: "Advanced" },
    { name: "CSS", icon: "devicon:css3", level: "Advanced" },
    { name: "Bootstrap", icon: "devicon:bootstrap", level: "Intermediate" },
    {
      name: "Tailwind CSS",
      icon: "devicon:tailwindcss",
      level: "Intermediate",
    },
    { name: "shadcn/ui", icon: "simple-icons:shadcnui", level: "Intermediate" },
  ],
  backend: [
    { name: "Node.js", icon: "logos:nodejs-icon", level: "Intermediate" },
    {
      name: "Express.js",
      icon: "skill-icons:expressjs-dark",
      level: "Intermediate",
    },
    { name: "NestJS", icon: "logos:nestjs", level: "Basic" },
    { name: "Python", icon: "devicon:python", level: "Intermediate" },
    { name: "FastAPI", icon: "logos:fastapi-icon", level: "Intermediate" },
    { name: "Django", icon: "logos:django-icon", level: "Basic" },
    { name: "C#", icon: "devicon:csharp", level: "Intermediate" },
    { name: ".NET", icon: "logos:dotnet", level: "Intermediate" },
  ],
  aiMl: [
    { name: "OpenAI API", icon: "logos:openai-icon", level: "Intermediate" },
    { name: "Claude API", icon: "logos:claude-icon", level: "Intermediate" },
    { name: "Gemini API", icon: "logos:google-gemini", level: "Intermediate" },
    {
      name: "OpenRouter",
      icon: "simple-icons:openrouter",
      level: "Intermediate",
    },
    { name: "RAG", icon: "mdi:database-search", level: "Intermediate" },
    {
      name: "MCP",
      icon: "simple-icons:modelcontextprotocol",
      level: "Intermediate",
    },
    {
      name: "Local LLMs (Ollama)",
      icon: "simple-icons:ollama",
      level: "Intermediate",
    },
    {
      name: "Scikit-learn",
      icon: "devicon:scikitlearn",
      level: "Intermediate",
    },
    { name: "TensorFlow", icon: "logos:tensorflow", level: "Basic" },
  ],
  database: [
    { name: "SQLite", icon: "simple-icons:sqlite", level: "Intermediate" },
    {
      name: "SQL Server",
      icon: "devicon:microsoftsqlserver",
      level: "Intermediate",
    },
    { name: "MySQL", icon: "lineicons:mysql", level: "Intermediate" },
    { name: "PostgreSQL", icon: "devicon:postgresql", level: "Intermediate" },
    { name: "Firebase", icon: "logos:firebase", level: "Basic" },
    { name: "Supabase", icon: "devicon:supabase", level: "Intermediate" },
    { name: "Neon", icon: "logos:neon-icon", level: "Intermediate" },
    { name: "Redis", icon: "logos:redis", level: "Intermediate" },
    { name: "MongoDB", icon: "skill-icons:mongodb", level: "Basic" },
    { name: "Mongoose", icon: "simple-icons:mongoose", level: "Basic" },
    {
      name: "Prisma ORM",
      icon: "material-icon-theme:prisma",
      level: "Intermediate",
    },
    { name: "Drizzle ORM", icon: "logos:drizzle-icon", level: "Intermediate" },
  ],
  cloud: [
    { name: "AWS", icon: "logos:aws", level: "Intermediate" },
    {
      name: "Google Cloud Platform",
      icon: "logos:google-cloud",
      level: "Intermediate",
    },
    {
      name: "DigitalOcean",
      icon: "logos:digital-ocean",
      level: "Intermediate",
    },
    { name: "Docker", icon: "logos:docker-icon", level: "Intermediate" },
    { name: "Ansible", icon: "simple-icons:ansible", level: "Basic" },
    { name: "Terraform", icon: "logos:terraform-icon", level: "Basic" },
    { name: "Linux Server", icon: "logos:linux-tux", level: "Intermediate" },
    { name: "Nginx", icon: "logos:nginx", level: "Intermediate" },
    { name: "VMware", icon: "simple-icons:vmware", level: "Intermediate" },
    { name: "Vercel", icon: "devicon:vercel", level: "Intermediate" },
    { name: "Netlify", icon: "devicon:netlify", level: "Intermediate" },
    {
      name: "Cloudflare",
      icon: "logos:cloudflare-icon",
      level: "Intermediate",
    },
  ],
  automation: [
    { name: "PowerShell", icon: "devicon:powershell", level: "Intermediate" },
    { name: "Bash", icon: "devicon:bash", level: "Intermediate" },
    { name: "n8n", icon: "simple-icons:n8n", level: "Intermediate" },
    { name: "Zapier", icon: "logos:zapier-icon", level: "Basic" },
    {
      name: "Power Automate",
      icon: "simple-icons:powerautomate",
      level: "Intermediate",
    },
    { name: "UiPath", icon: "simple-icons:uipath", level: "Basic" },
  ],
  tools: [
    { name: "Git", icon: "devicon:git", level: "Intermediate" },
    {
      name: "GitHub Actions",
      icon: "devicon:githubactions",
      level: "Intermediate",
    },
    { name: "Playwright", icon: "logos:playwright", level: "Intermediate" },
    { name: "Postman", icon: "logos:postman-icon", level: "Intermediate" },
    { name: "DBeaver", icon: "devicon:dbeaver", level: "Intermediate" },
    { name: "Jira (Agile/Scrum)", icon: "logos:jira", level: "Intermediate" },
    { name: "Figma", icon: "devicon:figma", level: "Intermediate" },
    { name: "Excel", icon: "vscode-icons:file-type-excel", level: "Advanced" },
    {
      name: "Power BI",
      icon: "logos:microsoft-power-bi",
      level: "Intermediate",
    },
  ],
};

export const tabLabels = {
  frontend: "Frontend",
  backend: "Backend",
  aiMl: "AI & Machine Learning",
  database: "Database",
  cloud: "Cloud & Infrastructure",
  automation: "Automation",
  tools: "Tools & Workflows",
};
