// Keep in step with public/resume.pdf.
export const experiencePath = [
  {
    id: 'enterprise-systems',
    label: 'Enterprise IT & Systems',
    summary: 'Deploying and supporting production exam systems, and solving workstation, network and platform issues.',
  },
  {
    id: 'automation',
    label: 'Automation',
    summary: 'Turning repeated operational work into reliable Python, PowerShell and Bash scripts.',
  },
  {
    id: 'software-engineering',
    label: 'Software Engineering',
    summary: 'Building full-stack web projects with React, Next.js, Node.js, Python and PostgreSQL.',
  },
  {
    id: 'intelligent-products',
    label: 'AI / Intelligent Products',
    summary: 'Adding AI agents and realtime voice to products, with people reviewing what matters.',
  },
]

export const profile = {
  name: 'Avraham Stato',
  title: 'Junior Full Stack Developer',
  focus: 'React · Node.js · Python',
  location: 'Petah Tikva, Israel',
  contact: {
    email: 'statto3@gmail.com',
    linkedin: 'https://www.linkedin.com/in/avrahamstato',
    linkedinLabel: 'linkedin.com/in/avrahamstato',
    github: 'https://github.com/stato10',
    githubLabel: 'github.com/stato10',
    portfolio: 'https://stato10.github.io/portfolio',
  },
  education: {
    credential: 'Practical Software Engineer Diploma',
    specialization: 'Full Stack Specialization',
    institution: 'ORT Singalovski College',
    period: '2025',
    capstone: 'Play-CV',
    capstoneGrade: '100/100',
  },
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  resumeFileName: 'Avraham-Stato-Resume.pdf',
  headline: 'I build full-stack web apps with React, Next.js, Node.js, Python and PostgreSQL.',
  summary: 'I build full-stack web projects with React, Next.js, Node.js, Python and PostgreSQL. I also bring production troubleshooting and automation experience from computerized government examination systems.',
}

export const workExperience = [
  {
    company: 'One Taldor',
    role: 'IT Infrastructure & Automation',
    period: '2018–Present',
    summary: 'Automation and production support for computerized examination environments.',
    achievements: [
      'Automate workstation configuration and troubleshooting with Python, PowerShell, Bash and SQL.',
      'Automated a 40-workstation migration with PowerShell, including software installation and configuration.',
      'Deploy and support production examination systems for government programs, and diagnose workstation, network and platform issues during exam delivery.',
    ],
  },
  {
    company: 'Ivory Computers',
    role: 'Store Manager',
    period: '2017–2018',
    summary: 'Managed store operations and advised customers on custom PC builds and hardware troubleshooting.',
  },
]

export const resumeHighlights = [
  ...workExperience.map((item) => `${item.role} · ${item.company} · ${item.period}`),
  `${profile.education.credential} · ${profile.education.institution} · ${profile.education.period}`,
  `${profile.education.capstone} capstone · ${profile.education.capstoneGrade}`,
]
