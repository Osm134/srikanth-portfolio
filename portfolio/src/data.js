// Edit this file to change what the site shows. Screenshots: drop files into public/images with the names below.
const base = import.meta.env.BASE_URL;

export const profile = {
  name: 'Srikanth Jangeti',
  title: 'React.js, Node.js, PostgreSQL | Hyderabad and remote across India',
  location: 'Hyderabad, India',
  availability: 'Open to full-time roles in Hyderabad, hybrid, or remote across India',
  phone: '+91-9951223734',
  whatsapp: 'https://wa.me/919951223734',
  email: 'jangitisrikanthmudhiraj@gmail.com',
  linkedin: 'https://www.linkedin.com/in/srikanth-jangeti-a3196b215/',
  github: 'https://github.com/Osm134',
  resume: `${base}Srikanth_Jangeti_Resume.pdf`,
  photo: `${base}images/srikanth.jpg`,
};

export const stats = [
  { value: 3, label: 'Apps unified behind one SSO login' },
  { value: 5, label: 'Live applications deployed' },
  { value: 8, label: 'Months of production work' },
  { value: 8.57, decimals: 2, label: 'B.Tech CGPA (CSE, AI & ML)' },
];

export const summary = `I build and deploy web applications that real teams use every day. At VJC Overseas I built an HRMS for two branches, joined three separate apps into one portal with SSO, and automated lead capture and assignment. I work across React, Node.js and PostgreSQL, and I'm looking for a full-time role in Hyderabad or remote anywhere in India.`;

export const featured = [
  {
    title: 'VJC Overseas HRMS',
    image: `${base}images/hrms.jpg`,
    desc: 'An HR system for a two-branch company (Hyderabad and Bangalore): employees, attendance, leave, breaks and payroll, with separate Admin, Manager and Employee views.',
    tags: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'RBAC', 'PM2', 'Nginx'],
    part: 'Built it and deployed it end to end: the frontend, the REST APIs, the database, JWT login with role-based access, automatic offer and experience letters as PDFs (Puppeteer), and SSL certification on the live domain.',
    href: 'https://hrms.vjcoverseas.com',
  },
  {
    title: 'VJC Invoice & CRM Platform',
    image: `${base}images/invoice-crm.jpg`,
    desc: 'Invoicing and CRM with lead management and assignment, running inside the HRMS portal.',
    tags: ['React', 'SSO', 'REST APIs', 'Meta Leads', 'Round-robin'],
    part: 'Connected Meta (Facebook/Instagram) leads to the CRM and added round-robin assignment so leads are shared evenly across the team. Built the SSO login and the admin flow that creates an employee\'s access in one click.',
    href: 'https://invoice.vjcoverseas.com',
  },
  {
    title: 'OPS Portal',
    image: `${base}images/ops.jpg`,
    desc: 'The operations portal for leads, audits, cases and reports, now opened from the HRMS with one login.',
    tags: ['React.js', 'SSO', 'Postman', 'Hostinger', 'Git'],
    part: 'Built the complete frontend (leads, audit, cases, reports), connected it to the live backend with SSO token login, tested the APIs in Postman and deployed it on Hostinger.',
    href: 'https://ops.vjcoverseas.com',
  },
];

export const more = [
  {
    title: 'VUTKALA Global Inc.',
    image: `${base}images/vutkala.jpg`,
    desc: 'A technology and recruitment platform with separate experiences for job seekers, recruiters and admins.',
    tags: ['React.js', 'Node.js', 'PostgreSQL'],
    part: 'Built the full stack on my own: pages, REST APIs, role-based access, database, deployment on Hostinger with the domain set up, and SSL certification.',
    href: 'https://vutkalaglobal.com',
    link: 'Visit live site',
  },
  {
    title: 'Elyon Global Technology',
    image: `${base}images/elyon.jpg`,
    desc: 'A responsive consulting website with service and recruitment workflows and Outlook integration.',
    tags: ['React.js', 'Outlook Integration', 'Responsive UI', 'GoDaddy'],
    part: 'Built and deployed the whole site myself: React frontend with reusable components, the workflows, GoDaddy hosting, domain setup, and SSL certification.',
    href: 'https://elyonglobaltech.com',
    link: 'Visit live site',
  },
  {
    title: 'Canada PR Landing Page',
    image: `${base}images/canadaPR.png`,
    desc: 'High-converting Google Ads landing page for Canada PR immigration services with lead capture form and ad-optimized layout.',
    tags: ['React.js', 'Vite', 'CSS', 'Vercel', 'Google Ads', 'Responsive'],
    part: 'Built and deployed the landing page myself: React frontend, conversion-focused copy and layout, and deployment on Vercel.',
    href: 'https://canada-pr-sigma.vercel.app/',
    link: 'Visit live page',
  },
  {
    title: 'HITS AI & ML Department Website',
    image: `${base}images/hits-aiml.jpg`,
    desc: 'College project: a department website where staff can add, edit and remove content.',
    tags: ['React', 'Node.js', 'Express.js'],
    part: 'Built the React pages and the CRUD REST APIs behind the content management.',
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
  ['Languages', ['JavaScript (ES6+)', 'Java', 'SQL', 'Python']],
  ['Frontend', ['React.js', 'HTML5', 'CSS3', 'Responsive Design', 'On-Page SEO']],
  ['Backend & Database', ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO', 'Puppeteer (PDFs)', 'PostgreSQL']],
  ['Authentication & Security', ['JWT', 'SSO', 'bcrypt', 'RBAC']],
  ['Deployment & Tools', ['Hostinger', 'GoDaddy', 'Nginx', 'PM2', 'DNS', 'Git', 'GitHub', 'Postman', 'VS Code', 'Cursor', 'Claude', 'GitHub Copilot']],
];

export const aiTopics = ['Supervised learning', 'Unsupervised learning', 'Neural networks', 'KNN'];

export const tech = ['React', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'SSO', 'Nginx', 'PM2', 'Hostinger', 'GoDaddy', 'Git', 'Postman'];

export const experience = {
  when: 'May 2026 to present',
  role: 'Full Stack Developer Intern',
  org: 'VJC Overseas, Hyderabad',
  bullets: [
    'Built and deployed the HRMS used across the Hyderabad and Bangalore branches: attendance, leave, break tracking and payroll',
    'Joined the HRMS, Invoice/CRM and OPS apps into one portal with JWT-based SSO, so staff sign in once',
    'Connected Meta (Facebook/Instagram) leads to the CRM and added round-robin assignment across the team',
    'Built the complete React frontend of the OPS portal (leads, audit, cases, reports)',
    'Generated offer and experience letters as PDFs automatically with Puppeteer',
    'Updated page content on vjcoverseas.com for on-page SEO, working from the digital marketing team\'s keywords',
    'Deployed and maintain the apps with Hostinger, PM2, Nginx and domain setup',
  ],
  tech: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'SSO', 'RBAC', 'PM2', 'Nginx'],
};

export const education = [
  { when: '2022 to 2026', title: 'B.Tech, Computer Science and Engineering (AI & ML)', org: 'Holy Mary Institute of Technology & Science, Hyderabad', note: 'CGPA 8.57/10' },
  { when: '2020 to 2022', title: 'Intermediate (MPC)', org: 'Sri Gayathri Junior College, Hyderabad', note: '96%' },
];

export const achievements = [
  'Solved 80+ DSA problems in Java and JavaScript',
  'Mentor to junior students in programming fundamentals and projects',
];
