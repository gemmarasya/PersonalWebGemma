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
  { label: '01 / INTERFACE', icon: Globe2, items: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive UI'] },
  { label: '02 / SERVICES', icon: Server, items: ['Java', 'PHP', 'Laravel', 'Node.js', 'REST API'] },
  { label: '03 / DATABASE', icon: Database, items: ['PostgreSQL', 'MySQL', 'Data modeling', 'SQL'] },
  { label: '04 / TOOLS', icon: Terminal, items: ['Git', 'GitHub', 'VS Code', 'NetBeans', 'Figma'] },
];

export const projects = [
    { title: 'School Management System', type: 'Server-side application', text: 'A structured system for organizing student records, schedules, and everyday administrative workflows.', tags: ['Java', 'SQL', 'Systems'], role: 'Backend development', tone: 'signal', github: '#', demo: '#' },
    { title: 'REST API Project', type: 'REST API / Backend', text: 'A clean service layer for connecting project data, authentication, and future integrations.', tags: ['Node.js', 'Express', 'PostgreSQL'], role: 'API development', tone: 'archive', github: '#', demo: '#' },
    { title: 'Archive Core', type: 'Database system', text: 'A considered data model for turning scattered records into a reliable, searchable workspace.', tags: ['Laravel', 'PHP', 'REST'], role: 'Full-stack practice', tone: 'flow', github: '#', demo: '#' },
    { title: 'Personal Portfolio', type: 'Responsive website', text: 'A cinematic portfolio experience that makes skills, projects, and future direction easy to explore.', tags: ['React', 'JavaScript', 'CSS'], role: 'Design and development', tone: 'northstar', github: '#', demo: '#' },
    { title: 'Dashboard UI', type: 'Interface / Dashboard', text: 'An operational dashboard that makes complex information feel calm, legible, and actionable.', tags: ['React', 'UI', 'Motion'], role: 'Interface development', tone: 'quiet', github: '#', demo: '#' },
    { title: 'Atlas UI', type: 'Design system', text: 'A set of reusable interface patterns for teams building clear digital products at speed.', tags: ['React', 'Figma', 'Tokens'], role: 'UI exploration', tone: 'atlas', github: '#', demo: '#' },
    { title: 'Student Helper', type: 'Mobile application', text: 'A focused companion for keeping track of places, people, and daily campus rhythms.', tags: ['React Native', 'Expo', 'UX'], role: 'Application development', tone: 'campus', github: '#', demo: '#' },
    { title: 'Pocket Brief', type: 'Productivity app', text: 'A mobile-first space for turning a busy day into a few clear next actions.', tags: ['Android', 'Java', 'SQLite'], role: 'Mobile development', tone: 'brief', github: '#', demo: '#' },
    { title: 'Common Ground', type: 'Mobile prototype', text: 'A lightweight prototype exploring how local communities can share useful resources.', tags: ['Mobile', 'Prototype', 'Research'], role: 'Product exploration', tone: 'ground', github: '#', demo: '#' },
];

export const certifications = [
  { title: 'Sample License', organization: 'Issuing Organization', year: '2026', description: 'Short description of this license or learning milestone.', image: '/assets/certificates/certificate-1.jpg', link: '#' },
  { title: 'Technology License', organization: 'Issuing Organization', year: '2026', description: 'Add the relevant license details and achievement here.', image: '/assets/certificates/certificate-2.jpg', link: '#' },
];

export const aboutRows = [
  ['Location', personal.location],
  ['Major', 'Information Systems'],
  ['Current focus', 'Full-stack foundations'],
  ['Interests', 'Design, systems, organization'],
];

