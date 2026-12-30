import { Database, Globe2, Server, Terminal } from 'lucide-react';

const contact = {
  email: 'gemma.rsy@gmail.com',
  github: { username: 'gemmarasya', url: 'https://github.com/gemmarasya' },
  linkedin: { username: 'gemma-rsy', url: 'https://www.linkedin.com/in/gemma-rsy' },
  instagram: { username: 'gemmaryf_', url: 'https://instagram.com/gemmaryf_' },
};

export const portfolio = {
  name: 'Gm.dev',
  fullName: 'Gemma Rasya Alfairis',
  role: 'Information Systems Student & Developer',
  location: 'Surabaya',
  email: contact.email,
  social: {
    github: contact.github.url,
    linkedin: contact.linkedin.url,
    instagram: contact.instagram.url,
  },
  contact,
};

export const personal = { ...portfolio, name: portfolio.fullName };

export const navItems = ['About', 'Skills', 'Projects', 'Licenses', 'Contact'];

export const skills = [
  { label: '01 / INTERFACE', icon: Globe2, items: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive UI', 'TypeScript', 'Next.js', 'Tailwind CSS'] },
  { label: '02 / SERVICES', icon: Server, items: ['Java', 'PHP', 'Laravel', 'Node.js', 'REST API', 'Gemini API'] },
  { label: '03 / DATABASE', icon: Database, items: ['PostgreSQL', 'MySQL', 'Data modeling', 'SQL', 'Supabase'] },
  { label: '04 / TOOLS', icon: Terminal, items: ['Git', 'GitHub', 'VS Code', 'NetBeans', 'Figma', 'Vercel'] },
];

export const projects = [
    {
      title: 'RadarKas',
      type: 'Personal Finance Web App',
      text: 'A personal finance web app for tracking income and expenses in Rupiah, on phone or laptop. Record transactions manually, through AI chat, or by scanning receipts. I came up with the idea, analyzed the system, and worked on full-stack development.',
      features: [
        'Manage cash, bank accounts, and e-wallets by purpose (daily, savings, deposit, investment)',
        'Record income, expenses, and transfers between wallets',
        'Monthly and yearly dashboard and statistics',
        'Category budgets and unusual spending alerts',
        'AI chat and receipt scanning, with results reviewed before saving',
        'Sign in with email or Google',
      ],
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Gemini API', 'Vercel'],
      role: 'Idea Initiator, System Analyst & Full-Stack Developer',
      credits: [
        { label: 'Gm.dev', url: 'https://gemma-r.vercel.app/' },
        { label: 'resteh.code', url: 'https://restehcode.vercel.app/' },
      ],
      tone: 'radarkas',
      cover: '/assets/projects/radarkas-logo.png',
      coverFit: 'contain',
      gallery: [],
      github: '#',
      demo: 'https://radarkas.vercel.app',
      visible: true,
    },
    {
      title: 'StudyMate',
      type: 'UI/UX Design Project',
      text: 'A mobile app design that helps students manage schedules, academic activities, and study progress. I created all the business process diagrams and contributed to the UI/UX design.',
      tags: ['Figma', 'Bizagi Modeler', 'Draw IO'],
      role: 'Process Analyst & UI/UX Support',
      tone: 'studymate',
      cover: '/assets/projects/studymate-sg-home-ui.jpg',
      gallery: [
        { src: '/assets/projects/studymate-sg-home-ui.jpg',    alt: 'StudyMate — Home (UI)' },
        { src: '/assets/projects/studymate-home.png',          alt: 'StudyMate — Home (business process diagram)' },
        { src: '/assets/projects/studymate-sg-login-ui.jpg',   alt: 'StudyMate — Register & Login (UI)' },
        { src: '/assets/projects/studymate-login.png',         alt: 'StudyMate — Register & Login (business process diagram)' },
        { src: '/assets/projects/studymate-sg-fitur-ui.jpg',   alt: 'StudyMate — Habit Tracker & Features (UI)' },
        { src: '/assets/projects/studymate-habit-tracker.png', alt: 'StudyMate — Habit Tracker (business process diagram)' },
        { src: '/assets/projects/studymate-sg-focus-ui.jpg',   alt: 'StudyMate — Study Focus (UI)' },
        { src: '/assets/projects/studymate-study-focus.png',   alt: 'StudyMate — Study Focus (business process diagram)' },
        { src: '/assets/projects/studymate-sg-story-ui.jpg',   alt: 'StudyMate — Story Update (UI)' },
        { src: '/assets/projects/studymate-story-update.png',  alt: 'StudyMate — Story Update (business process diagram)' },
        { src: '/assets/projects/studymate-study-group.png',   alt: 'StudyMate — Study Group (business process diagram)' },
      ],
      github: '#', demo: '#', visible: true,
    },
    {
      title: 'Information Security Audit (ISO/IEC 27001:2022)',
      type: 'Security Audit Project',
      text: 'Analyzed the security of the attendance system and staff data at SMA Wachid Hasyim 1 Surabaya, identified security risks, and prepared improvement recommendations based on ISO/IEC 27001:2022.',
      tags: ['Information Security', 'IT Audit'],
      role: 'Audit Analyst (Risk Assessment)',
      tone: 'audit',
      cover: '/assets/projects/audit-manajemen-risiko.jpg',
      gallery: [
        { src: '/assets/projects/audit-manajemen-risiko.jpg', alt: 'Information Security Audit — Manajemen Risiko Keamanan Informasi, SMA Wachid Hasyim 1 Surabaya' },
      ],
      github: '#', demo: '#', visible: true,
    },
    { title: 'School Management System', type: 'Server-side application', text: 'A structured system for organizing student records, schedules, and everyday administrative workflows.', tags: ['Java', 'SQL', 'Systems'], role: 'Backend development', tone: 'signal', cover: null, gallery: [], github: '#', demo: '#', visible: false },
    { title: 'REST API Project', type: 'REST API / Backend', text: 'A clean service layer for connecting project data, authentication, and future integrations.', tags: ['Node.js', 'Express', 'PostgreSQL'], role: 'API development', tone: 'archive', cover: null, gallery: [], github: '#', demo: '#', visible: false },
    { title: 'Archive Core', type: 'Database system', text: 'A considered data model for turning scattered records into a reliable, searchable workspace.', tags: ['Laravel', 'PHP', 'REST'], role: 'Full-stack practice', tone: 'flow', cover: null, gallery: [], github: '#', demo: '#', visible: false },
    { title: 'Personal Portfolio', type: 'Responsive website', text: 'A cinematic portfolio experience that makes skills, projects, and future direction easy to explore.', tags: ['React', 'JavaScript', 'CSS'], role: 'Design and development', tone: 'northstar', cover: null, gallery: [], github: '#', demo: '#', visible: false },
    { title: 'Dashboard UI', type: 'Interface / Dashboard', text: 'An operational dashboard that makes complex information feel calm, legible, and actionable.', tags: ['React', 'UI', 'Motion'], role: 'Interface development', tone: 'quiet', cover: null, gallery: [], github: '#', demo: '#', visible: false },
    { title: 'Atlas UI', type: 'Design system', text: 'A set of reusable interface patterns for teams building clear digital products at speed.', tags: ['React', 'Figma', 'Tokens'], role: 'UI exploration', tone: 'atlas', cover: null, gallery: [], github: '#', demo: '#', visible: false },
    { title: 'Student Helper', type: 'Mobile application', text: 'A focused companion for keeping track of places, people, and daily campus rhythms.', tags: ['React Native', 'Expo', 'UX'], role: 'Application development', tone: 'campus', cover: null, gallery: [], github: '#', demo: '#', visible: false },
    { title: 'Pocket Brief', type: 'Productivity app', text: 'A mobile-first space for turning a busy day into a few clear next actions.', tags: ['Android', 'Java', 'SQLite'], role: 'Mobile development', tone: 'brief', cover: null, gallery: [], github: '#', demo: '#', visible: false },
    { title: 'Common Ground', type: 'Mobile prototype', text: 'A lightweight prototype exploring how local communities can share useful resources.', tags: ['Mobile', 'Prototype', 'Research'], role: 'Product exploration', tone: 'ground', cover: null, gallery: [], github: '#', demo: '#', visible: false },
];

export const certifications = [
  {
    title: 'Microsoft Office Specialist: Word Associate (Office 2019)',
    organization: 'Microsoft',
    year: '2025',
    description: 'Certified as a Microsoft Office Specialist in Word 2019. Certificate ID: cCPG-uSJS.',
    previewImage: '/assets/certificates/mos-word-2019-associate-preview.jpg',
    pdfFile: '/assets/certificates/mos-word-2019-associate.pdf',
    link: '/assets/certificates/mos-word-2019-associate.pdf',
  },
  {
    title: 'Bootcamp Database',
    organization: 'Fakultas Sains dan Teknologi, UIN Sunan Ampel Surabaya',
    year: '2024',
    description: 'Participated in Mini Bootcamp Database organized by Program Studi Sistem Informasi FST UINSA, Surabaya.',
    previewImage: '/assets/certificates/bootcamp-database-uinsa-2024-preview.jpg',
    pdfFile: '/assets/certificates/bootcamp-database-uinsa-2024.pdf',
    link: '/assets/certificates/bootcamp-database-uinsa-2024.pdf',
  },
];

export const aboutRows = [
  ['Location', personal.location],
  ['Major', 'Information Systems'],
  ['Current focus', 'Full-stack foundations'],
  ['Interests', 'Design, systems, organization'],
];

