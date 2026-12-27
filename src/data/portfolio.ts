import type { LucideIcon } from 'lucide-react';
import {
  BarChart3,
  Brain,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Sparkles,
  Terminal,
} from 'lucide-react';

export type ProjectTheme = 'dark' | 'light';

export type BentoVisualType = 'samvidha' | 'docscan' | 'hospital' | 'sih';

export type ProjectCategoryFilter = 'All' | 'AI & ML' | 'Student Tools' | 'Community';

export interface ProjectItem {
  id: string;
  theme: ProjectTheme;
  eyebrow?: string;
  category?: string;
  filterGroup: Exclude<ProjectCategoryFilter, 'All'>;
  title: string;
  tagline?: string;
  subtitle?: string;
  description: string;
  role: string;
  year: string;
  metrics: string[];
  stack: string[];
  githubUrl?: string;
  visualType?: BentoVisualType;
}

export interface HighlightSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  accentClass: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  score: string;
}

export interface ActivityItem {
  period: string;
  role: string;
  org: string;
  summary: string;
}

export interface SkillItem {
  name: string;
  level: string;
  icon: LucideIcon;
}

export const PORTFOLIO_DATA = {
  fullName: 'Kairamkond Maharshi Netha',
  name: 'Maharshi',
  initials: 'KM',
  role: 'Aspiring AI Engineer · B.Tech CSE (AI & ML)',
  tagline: 'Building ideas into intelligent solutions.',
  subTagline:
    'B.Tech CSE (AI & ML) student at IARE, Hyderabad — focused on Artificial Intelligence, Machine Learning, Data Analytics, and Software Development.',
  college: 'Institute of Aeronautical Engineering (IARE), Hyderabad',
  degreeSummary: 'B.Tech CSE (AI & ML) · 3rd Year · Class of 2028 · CGPA 7.05',
  location: 'Hyderabad, Telangana, India',
  availability: 'Open to internships · Class of 2028 · AI & ML',
  email: 'maharshi.netha@example.com',
  socials: {
    github: 'https://github.com/thismaharshier',
    linkedin: 'https://www.linkedin.com/',
    codechef: 'https://www.codechef.com/',
  },
  featuredProjects: [
    {
      id: 'skillgap-ai',
      theme: 'dark' as const,
      eyebrow: 'Featured Project · AI & Data Analytics',
      category: 'AI & Data Analytics',
      filterGroup: 'AI & ML' as const,
      title: 'AI Resume Skill Gap Analysis',
      tagline: 'Analyze resumes, uncover missing skills, and bridge career gaps.',
      description:
        'An AI-powered platform (SkillGap AI) that analyzes candidate resumes against target roles using Sentence-BERT semantic matching, identifies missing technical skills, and visualizes career readiness insights with Streamlit and Power BI.',
      role: 'Student Developer · AI & Analytics',
      year: '2025 – 2026',
      metrics: ['Sentence-BERT NLP', 'Power BI Insights', 'Streamlit Web App'],
      stack: ['Python', 'Sentence-BERT', 'SQL', 'Streamlit', 'Power BI'],
      githubUrl: 'https://github.com/thismaharshier',
    },
    {
      id: 'ai-bullet',
      theme: 'light' as const,
      eyebrow: 'Featured Project · EdTech & AI',
      category: 'EdTech & AI',
      filterGroup: 'Student Tools' as const,
      title: 'AI Bullet',
      tagline: 'Smarter, faster semester exam revision for IARE students.',
      description:
        'An AI-powered student revision platform built to help IARE engineering students prepare for semester examinations with structured, concise revision points and focused productivity tools.',
      role: 'Creator & Student Builder',
      year: '2025 – 2026',
      metrics: ['Built for IARE Students', 'Quick Exam Revision', 'AI-Powered Summaries'],
      stack: ['Artificial Intelligence', 'EdTech', 'Web Development', 'Student Productivity'],
      githubUrl: 'https://github.com/thismaharshier',
    },
  ] satisfies ProjectItem[],
  bentoItems: [
    {
      id: 'samvidha',
      theme: 'dark' as const,
      title: 'Samvidha',
      subtitle: 'A unified student platform for IARE campus info and services.',
      category: 'Student Community · Web App',
      filterGroup: 'Student Tools' as const,
      year: '2025 – 2026',
      role: 'Student Developer',
      description:
        'A student-focused web platform designed to help IARE students easily access useful college-related information, academic resources, and campus services powered by Firebase and AI integration.',
      metrics: ['IARE Focused', 'Firebase Backend', 'AI Integration'],
      stack: ['Web Applications', 'Firebase', 'AI Integration', 'Student Community'],
      githubUrl: 'https://github.com/thismaharshier',
      visualType: 'samvidha' as const,
    },
    {
      id: 'iare-docscan',
      theme: 'light' as const,
      title: 'IARE DocScan',
      subtitle: 'Smart PDF scanning with OCR and multilingual text recognition.',
      category: 'AI · OCR · Mobile Concept',
      filterGroup: 'AI & ML' as const,
      year: '2025 – 2026',
      role: 'Concept & Prototype Builder',
      description:
        'A document-scanning and PDF creation application concept featuring Optical Character Recognition (OCR) and multilingual text extraction tailored for fast academic note digitization.',
      metrics: ['Multilingual OCR', 'Instant PDF Export', 'Android Concept'],
      stack: ['AI', 'OCR', 'Android', 'PDF Processing'],
      githubUrl: 'https://github.com/thismaharshier',
      visualType: 'docscan' as const,
    },
    {
      id: 'ai-hospital',
      theme: 'light' as const,
      title: 'AI Hospital Portal',
      subtitle: 'Streamlining hospital workflows with intelligent web tools.',
      category: 'Healthcare Tech · Team Concept',
      filterGroup: 'AI & ML' as const,
      year: '2025 – 2026',
      role: 'Team Project Contributor',
      description:
        'A team-based project concept focused on leveraging Artificial Intelligence and modern web development to simplify patient records, appointment routing, and hospital management workflows.',
      metrics: ['Team Collaboration', 'Workflow Automation', 'Healthcare UI'],
      stack: ['AI', 'Web Development', 'Healthcare Technology'],
      githubUrl: 'https://github.com/thismaharshier',
      visualType: 'hospital' as const,
    },
    {
      id: 'sih-builder',
      theme: 'dark' as const,
      title: 'Hackathons & GitHub',
      subtitle: 'Learning by building — from Smart India Hackathon to open repos.',
      category: 'Activities & Achievements',
      filterGroup: 'Community' as const,
      year: '2024 – Present',
      role: 'SIH Participant · Student Builder',
      description:
        'Actively participating in hackathons including Smart India Hackathon (SIH), collaborating on practical software ideas, and consistently shipping learning projects on GitHub.',
      metrics: ['SIH Participant', 'Active on GitHub', 'Learn by Building'],
      stack: ['Git & GitHub', 'Problem Solving', 'Team Hackathons', 'AI/ML'],
      githubUrl: 'https://github.com/thismaharshier',
      visualType: 'sih' as const,
    },
  ] satisfies ProjectItem[],
  carouselHighlights: [
    {
      id: 'slide-1',
      tag: 'Career Objective',
      title: 'Aspiring Software & AI Engineer.',
      subtitle:
        'Building strong foundations in computer science, problem-solving, and AI to secure impactful internships and high-growth engineering roles.',
      accentClass: 'from-[#0a2540] via-[#103766] to-[#0b132b]',
      ctaLabel: 'Explore About',
      ctaHref: '#about',
    },
    {
      id: 'slide-2',
      tag: 'Hackathon',
      title: 'Smart India Hackathon (SIH) Participant',
      subtitle:
        'Collaborating with fellow engineers to ideate and prototype practical, real-world technology solutions under pressure.',
      accentClass: 'from-[#18181b] via-[#27272a] to-[#09090b]',
      ctaLabel: 'See Activities',
      ctaHref: '#activities',
    },
    {
      id: 'slide-3',
      tag: 'Philosophy',
      title: '“Learn by building, improve every day, and turn ideas into useful products.”',
      subtitle: 'Kairamkond Maharshi Netha · B.Tech CSE (AI & ML), IARE Hyderabad',
      accentClass: 'from-[#0c4a6e] via-[#1e3a8a] to-[#0f172a]',
      ctaLabel: 'Read Bio',
      ctaHref: '#about',
    },
    {
      id: 'slide-4',
      tag: 'Focus Areas',
      title: 'AI/ML, Data Analytics & Software Development',
      subtitle:
        'Combining Python, SQL, Power BI, and modern web technologies to solve everyday student and industry problems.',
      accentClass: 'from-[#134e4a] via-[#115e59] to-[#0f172a]',
      ctaLabel: 'View Skills',
      ctaHref: '#skills',
    },
  ] satisfies HighlightSlide[],
  bioParagraphs: [
    'I am Maharshi (Kairamkond Maharshi Netha), a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at the Institute of Aeronautical Engineering (IARE), Hyderabad.',
    'I am deeply interested in Artificial Intelligence, Machine Learning, Data Analytics, and Software Development. I have worked on practical projects such as AI Resume Skill Gap Analysis and AI Bullet, and I enjoy building student-focused technology solutions.',
    'My goal is to become a skilled Software / AI Engineer, gain valuable industry experience through internships, and build innovative products that solve real-world problems. I believe in learning by building, improving every day, and turning ideas into useful products.',
  ],
  education: [
    {
      period: '2024 – 2028',
      degree: 'B.Tech — Computer Science & Engineering (AI & ML)',
      institution: 'Institute of Aeronautical Engineering (IARE), Hyderabad',
      score: 'CGPA 7.05 · 3rd Year',
    },
    {
      period: 'Intermediate (12th)',
      degree: 'Higher Secondary Education',
      institution: 'Telangana State Board',
      score: '51.3%',
    },
    {
      period: 'SSC (10th)',
      degree: 'Secondary School Certificate',
      institution: 'Board of Secondary Education',
      score: 'GPA 8.0',
    },
  ] satisfies EducationItem[],
  activities: [
    {
      period: 'Ongoing',
      role: 'Student Developer & AI/ML Builder',
      org: 'Personal & Academic Projects',
      summary:
        'Developing AI-powered applications like SkillGap AI and AI Bullet while building practical software skills through GitHub repositories.',
    },
    {
      period: 'Hackathon',
      role: 'Smart India Hackathon (SIH) Participant',
      org: 'National Hackathon Initiative',
      summary:
        'Collaborated in team brainstorming, problem decomposition, and solution prototyping for real-world problem statements.',
    },
    {
      period: 'Campus Impact',
      role: 'Student Community Solutions Builder',
      org: 'IARE Student Ecosystem',
      summary:
        'Designing and building student-focused tools such as Samvidha, AI Bullet, and IARE DocScan to improve academic workflows.',
    },
  ] satisfies ActivityItem[],
  skills: [
    { name: 'Python', level: 'Beginner', icon: Code2 },
    { name: 'AI / Machine Learning', level: 'Beginner · Projects', icon: Brain },
    { name: 'Power BI', level: 'Project Experience', icon: BarChart3 },
    { name: 'SQL', level: 'Learning', icon: Database },
    { name: 'DBMS', level: 'Basic', icon: Layers },
    { name: 'Git & GitHub', level: 'Learning', icon: Terminal },
    { name: 'DSA', level: 'Starting', icon: Cpu },
    { name: 'OOP', level: 'Starting', icon: Sparkles },
    { name: 'HTML / CSS / JS', level: 'Learning', icon: Globe },
  ] satisfies SkillItem[],
  targetSkills: [
    'Python Programming',
    'Data Structures & Algorithms',
    'SQL & DBMS',
    'Object-Oriented Programming',
    'Machine Learning',
    'Artificial Intelligence',
    'Operating Systems',
    'Computer Networks',
    'Git & GitHub',
    'Problem Solving',
    'Communication',
  ],
};
