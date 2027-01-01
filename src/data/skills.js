// Keep in step with public/resume.pdf. GSAP is not in the resume; this site uses it.
export const skillGroups = [
  { id: 'languages', label: 'Languages', skills: ['JavaScript', 'TypeScript', 'Python', 'SQL'] },
  { id: 'build', label: 'Frontend', skills: ['React', 'Next.js', 'HTML / CSS', 'Tailwind CSS', 'GSAP'] },
  { id: 'backend', label: 'Backend & Data', skills: ['Node.js / Express', 'NestJS', 'FastAPI', 'REST APIs', 'PostgreSQL', 'Prisma', 'Drizzle ORM', 'MongoDB / Mongoose'] },
  { id: 'intelligence', label: 'AI & Realtime', skills: ['OpenAI API', 'Claude API', 'LiveKit'] },
  { id: 'systems', label: 'Delivery & Testing', skills: ['Git', 'Docker', 'GitHub Actions', 'Playwright'] },
  { id: 'automation', label: 'Automation', skills: ['PowerShell', 'Bash', 'Python'] },
]

export const skills = skillGroups.flatMap((group) => group.skills.map((name) => ({ name, group: group.label })))
