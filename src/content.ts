// All business content lives here. Edit freely. Replace every [PLACEHOLDER] before launch.
export const site = {
  name: 'Your Agency Name',
  email: '[YOUR_EMAIL]',
  phone: '[YOUR_PHONE]',
  linkedin: '[YOUR_LINKEDIN_URL]',
  // Form endpoint (e.g. Formspree). Set VITE_FORM_ENDPOINT or paste the URL here.
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ?? '',
}

export const nav = [
  { id: 'about', label: 'About' }, { id: 'industries', label: 'Industries' }, { id: 'ai', label: 'AI' },
  { id: 'services', label: 'Services' }, { id: 'approach', label: 'Approach' }, { id: 'contact', label: 'Contact' },
]

// Replace values with real figures. Placeholders are shown as-is until you do.
export const stats = [
  { value: '[XX]', label: 'Years of combined engineering experience' },
  { value: '[XX]', label: 'Enterprise projects delivered' },
  { value: '3', label: 'Regulated industries we specialise in' },
]

export const highlights = [
  ['Domain-specific engineering', 'We learn your workflows and regulations before we design anything.'],
  ['Enterprise applications', 'Platforms built to run for years, with the integrations real organisations need.'],
  ['AI-driven innovation', 'AI that supports your people and processes, with humans in the loop.'],
  ['Cloud-native architecture', 'Modern, observable, maintainable systems that scale with demand.'],
  ['Security-first development', 'Privacy, access control and auditability designed in from day one.'],
  ['End-to-end product engineering', 'From discovery and design to release and ongoing improvement.'],
]

export const industries = [
  { kind: 'bank', title: 'Banking & Financial Services', icon: 'Landmark',
    desc: 'We develop secure, scalable, and intelligent financial technology solutions that modernize banking operations and improve customer experiences.',
    items: ['Digital Banking Platforms', 'Loan Management Systems', 'Payment & Transaction Processing', 'Financial Workflow Automation', 'Risk Assessment & Fraud Detection', 'AI-Powered Financial Analytics', 'Customer Onboarding & KYC Workflows', 'Banking API Integrations'] },
  { kind: 'health', title: 'Healthcare & Medical Technology', icon: 'HeartPulse',
    desc: 'We build intelligent healthcare applications that streamline clinical workflows, improve operational efficiency, and enable data-driven healthcare experiences.',
    items: ['Hospital Management Systems', 'Electronic Health Records (EHR)', 'Patient Management Platforms', 'Appointment & Scheduling Systems', 'Healthcare Workflow Automation', 'AI-Assisted Clinical Workflows', 'Medical Data Analytics', 'Healthcare API Integrations'] },
  { kind: 'gov', title: 'Government & Public Sector', icon: 'Building2',
    desc: 'We help government organizations modernize public services through secure, accessible, scalable, and intelligent digital platforms.',
    items: ['E-Governance Platforms', 'Citizen Service Portals', 'Government Workflow Automation', 'Document Management Systems', 'Digital Service Delivery', 'Public Data Management', 'AI-Powered Document Processing', 'Enterprise System Integrations'] },
]

export const ai = ['Generative AI Applications', 'AI Chatbots & Virtual Assistants', 'Retrieval-Augmented Generation (RAG)', 'LLM Integrations', 'Intelligent Document Processing', 'AI Workflow Automation', 'Predictive Analytics', 'AI-Powered Search', 'Natural Language Processing', 'Enterprise AI Integrations']

export const services = [
  ['Code2', 'Custom Software Development', 'Software shaped around your processes, not the other way round.'],
  ['Layers', 'Enterprise Application Development', 'Robust multi-user systems with roles, audit trails and integrations.'],
  ['Globe', 'Web Application Development', 'Fast, accessible web apps for customers, staff and partners.'],
  ['Brain', 'AI & Machine Learning Solutions', 'Practical models and LLM features that fit into existing workflows.'],
  ['RefreshCw', 'Legacy System Modernization', 'Move aging systems forward in stages, without disrupting operations.'],
  ['Plug', 'API Development & Integration', 'Clean, documented APIs that connect your systems and partners.'],
  ['Cloud', 'Cloud-Native Application Development', 'Containerised, observable services built for resilience.'],
  ['Workflow', 'Business Process Automation', 'Remove manual hand-offs and keep people on higher-value work.'],
  ['PenTool', 'UI/UX Design & Prototyping', 'Interfaces validated with prototypes before engineering begins.'],
  ['Compass', 'Technical Consulting & Architecture', 'Independent guidance on architecture, technology and delivery risk.'],
]

export const tech: Record<string, string[]> = {
  Frontend: ['React', 'Next.js', 'TypeScript', 'JavaScript'],
  Backend: ['Node.js', 'Python', 'Java', '.NET'],
  'AI & Data': ['Python', 'LLMs', 'RAG', 'Vector Databases', 'Machine Learning'],
  'Cloud & Infrastructure': ['Cloudflare', 'AWS', 'Azure', 'Docker', 'CI/CD'],
  Databases: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  Architecture: ['Microservices', 'REST APIs', 'Event-Driven Architecture', 'Distributed Systems'],
}

export const steps = [
  ['Understand', 'Understand business requirements, industry workflows, and challenges.'],
  ['Architect', 'Design scalable architecture with security, performance, and maintainability in mind.'],
  ['Engineer', 'Build modern applications using the right technologies and engineering practices.'],
  ['Integrate Intelligence', 'Introduce AI, automation, and intelligent capabilities wherever they add measurable value.'],
  ['Deliver & Evolve', 'Test, deploy, optimize, and continuously improve the solution.'],
]

export const why = [
  ['BookOpen', 'Domain-Specific Knowledge', 'We speak the language of your industry.'],
  ['Sparkles', 'AI-First Thinking', 'We look for where AI genuinely helps, and say so when it does not.'],
  ['Layers', 'Enterprise-Grade Engineering', 'Testing, observability and maintainability as standard.'],
  ['ShieldCheck', 'Security & Privacy Focus', 'Sensitive data handled with care at every layer.'],
  ['Expand', 'Scalable Architecture', 'Designed to grow with users, data and scope.'],
  ['Handshake', 'Flexible Engagement Models', 'Project, team extension or advisory: whatever fits.'],
  ['MessagesSquare', 'Direct Communication', 'You talk to the engineers building your product.'],
  ['KeyRound', 'End-to-End Ownership', 'One accountable team from first workshop to production.'],
]
