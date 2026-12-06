// Edit this file to change what the site shows. Screenshots: drop files into public/images with the names below.
const base = import.meta.env.BASE_URL;

export const profile = {
  name: 'Srikanth Jangeti',
  title: 'Full Stack Developer | React.js & Node.js | CSE (AI & ML)',
  location: 'Hyderabad, India',
  phone: '+91-9951223734',
  whatsapp: 'https://wa.me/919951223734',
  email: 'jangitisrikanthmudhiraj@gmail.com',
  linkedin: 'https://www.linkedin.com/in/srikanth-jangeti-a3196b215/',
  github: 'https://github.com/Osm134',
  resume: `${base}Srikanth_Jangeti_Resume.pdf`,
  photo: `${base}images/srikanth_portfolio_photo.jpg`,
};

export const stats = [
  { value: 5, label: 'Production applications deployed' },
  { value: 8.57, decimals: 2, label: 'B.Tech CGPA' },
  { value: 80, suffix: '+', label: 'DSA problems solved' },
  { value: 96, suffix: '%', label: 'Intermediate (MPC)' },
];

export const summary = `Full Stack Developer with 8 months of hands-on experience building and deploying production web applications using React.js, Node.js, Express.js, and PostgreSQL. Built an HRMS, unified HRMS, Invoice, and OPS applications through JWT-based SSO and RBAC, and developed Meta lead integration with round-robin assignment. Skilled in responsive UI development, on-page SEO, and deployment with Nginx and PM2.`;

export const featured = [
  {
    title: 'VJC Overseas HRMS',
    image: `${base}images/hrms.jpg`,
    desc: 'Production HRMS for a multi-branch organization (Hyderabad and Bangalore) covering employee management, attendance, leave, break tracking, and payroll. Unified 3 applications (HRMS, Invoice, OPS) into a single portal using JWT-based SSO.',
    tags: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'SSO', 'RBAC', 'PM2', 'Nginx'],
    part: 'Developed and deployed the production HRMS, unified the HRMS, Invoice, and OPS applications into a single portal with JWT-based SSO, built automated PDF generation (offer and experience letters) with Puppeteer, and deployed and maintained it with Hostinger, PM2, and Nginx.',
    href: 'https://hrms.vjcoverseas.com',
  },
  {
    title: 'VJC Invoice & CRM Platform',
    image: `${base}images/invoice-crm.jpg`,
    desc: 'Invoicing and CRM system with lead management and assignment, integrated within the HRMS portal for unified operations.',
    tags: ['React', 'SSO', 'REST APIs', 'Token auth', 'Meta Leads', 'Round-robin'],
    part: 'Integrated Meta (Facebook/Instagram) lead sources into the CRM and implemented round-robin lead assignment across team members. Developed the frontend inside the HRMS, implemented SSO token authentication connecting to the live backend, and built admin workflows for one-click employee creation matched by email and employee ID.',
    href: 'https://invoice.vjcoverseas.com',
  },
  {
    title: 'OPS Portal Integration',
    image: `${base}images/ops.jpg`,
    desc: 'Operations portal handling leads, audit trails, cases, and reports with frontend embedded in HRMS.',
    tags: ['SSO', 'Frontend', 'Postman', 'Hostinger', 'Git'],
    part: 'Built the complete React.js frontend (leads, audit, cases, and reports) with SSO token login, implemented admin one-click employee access, tested APIs using Postman, and deployed on Hostinger with Git version control.',
    href: 'https://ops.vjcoverseas.com',
  },
];

export const more = [
  {
    title: 'VUTKALA Global',
    image: `${base}images/vutkala.jpg`,
    desc: 'Full-stack recruitment platform with dedicated experiences for Job Seekers, Recruiters, and Administrators. Developed REST APIs and deployed independently on Hostinger with domain configuration.',
    tags: ['React.js', 'Node.js', 'PostgreSQL'],
    part: 'Built full-stack recruitment platform, developed REST APIs, deployed independently on Hostinger with domain configuration. Developed Technology Services, Solutions, and Jobs & Recruitment pages with role-based access.',
    href: 'https://vutkalaglobal.com',
    link: 'Visit live site',
  },
  {
    title: 'Elyon Global Technology Platform',
    image: `${base}images/elyon.jpg`,
    desc: 'Responsive technology and workforce consulting website with service and recruitment workflows and Outlook integration. Deployed on GoDaddy.',
    tags: ['React.js', 'Outlook Integration', 'Responsive UI', 'GoDaddy'],
    part: 'Developed the responsive frontend with reusable React.js components, built the service and recruitment workflows and Outlook integration, and deployed and maintained the live website on GoDaddy.',
    href: 'https://elyonglobaltech.com',
    link: 'Visit live site',
  },
  {
    title: 'HITS AI & ML Department Website',
    image: `${base}images/hits-aiml.jpg`,
    desc: 'Academic project: full-featured department website for Holy Mary Institute of Technology & Sciences with complete CRUD operations for content management.',
    tags: ['React', 'Node.js', 'Express.js', 'PostgreSQL'],
    part: 'React component development, CRUD REST API implementation, and PostgreSQL database integration.',
  },
];

export const steps = [
  ['Frontend', 'React.js, Vite'],
  ['Backend', 'Node.js, Express'],
  ['Authentication', 'JWT, bcrypt, RBAC, SSO'],
  ['APIs', 'REST APIs, Socket.IO'],
  ['Database', 'PostgreSQL'],
  ['Deployment', 'Nginx, PM2, Hostinger, GoDaddy'],
];

export const skills = [
  ['Languages', ['Java', 'JavaScript (ES6+)', 'SQL', 'Python']],
  ['Frontend', ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive Web Design', 'On-Page SEO']],
  ['Backend & Database', ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO', 'Puppeteer (PDF Generation)', 'PostgreSQL']],
  ['Authentication & Security', ['JWT', 'SSO Integration', 'bcrypt', 'RBAC']],
  ['Deployment & Tools', ['Hostinger', 'GoDaddy', 'Nginx', 'PM2', 'DNS Configuration', 'Git', 'GitHub', 'Postman', 'VS Code', 'Cursor', 'Claude', 'GitHub Copilot']],
];

export const aiTopics = ['Supervised learning', 'Unsupervised learning', 'Neural networks', 'KNN'];

export const tech = ['React', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'Nginx', 'PM2', 'Hostinger', 'Git', 'Postman'];

export const experience = {
  when: 'May 2026 to present',
  role: 'Full Stack Developer Intern',
  org: 'VJC Overseas – Unified HRMS Platform Live Application',
  text: 'Developed and deployed a production HRMS for a multi-branch organization (Hyderabad and Bangalore) covering employee management, attendance, leave, break tracking, and payroll. Unified 3 applications (HRMS, Invoice, OPS) into a single portal using JWT-based SSO with secure token exchange, user access validation, and role-based permissions. Integrated Meta (Facebook/Instagram) lead sources into the Invoice/CRM application and implemented round-robin lead assignment to distribute leads evenly across team members. Built the complete React.js frontend of the OPS portal (leads, audit, cases, and reports) and integrated it with the HRMS. Implemented on-page SEO on the company website (vjcoverseas.com), updating page content based on keyword and content inputs from the digital marketing team. Built automated PDF generation (offer and experience letters) using Puppeteer, reducing manual document preparation. Built REST APIs integrating React.js, Node.js/Express.js, and PostgreSQL; deployed and maintained production apps using Hostinger, PM2, Nginx, and domain configuration.',
  bullets: [
    'Developed and deployed a production HRMS for a multi-branch organization (Hyderabad and Bangalore) covering employee management, attendance, leave, break tracking, and payroll',
    'Unified 3 applications (HRMS, Invoice, OPS) into a single portal using JWT-based SSO with secure token exchange, user access validation, and role-based permissions',
    'Integrated Meta (Facebook/Instagram) lead sources into the Invoice/CRM application and implemented round-robin lead assignment to distribute leads evenly across team members',
    'Built the complete React.js frontend of the OPS portal (leads, audit, cases, and reports) and integrated it with the HRMS',
    'Implemented on-page SEO on the company website (vjcoverseas.com), updating page content based on keyword and content inputs from the digital marketing team',
    'Built automated PDF generation (offer and experience letters) using Puppeteer, reducing manual document preparation',
    'Built REST APIs integrating React.js, Node.js/Express.js, and PostgreSQL; deployed and maintained production apps using Hostinger, PM2, Nginx, and domain configuration',
  ],
  tech: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'SSO', 'RBAC', 'PM2', 'Nginx'],
};

export const education = [
  { when: '2022 to 2026', title: 'B.Tech – Computer Science and Engineering (AI & ML)', org: 'Holy Mary Institute of Technology & Science, Hyderabad', note: 'CGPA: 8.57/10' },
  { when: '2020 to 2022', title: 'Intermediate (MPC)', org: 'Sri Gayathri Junior College, Hyderabad', note: 'Percentage: 96%' },
];

export const achievements = [
  'Solved 80+ DSA problems using Java and JavaScript',
  'Mentored junior students in programming fundamentals and project development',
];
