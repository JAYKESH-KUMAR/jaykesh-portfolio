// ==============================
// Skills Section Logos
// ==============================

// Frontend
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import reduxLogo from './assets/tech_logo/redux.png';

// Backend & Databases
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import postgreLogo from './assets/tech_logo/postgre.png';

// Programming Languages
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';

// Tools & Platforms

import vscodeLogo from './assets/tech_logo/vscode.png';
import vercelLogo from './assets/tech_logo/vercel.png';

// Advanced Stack / Integrations
import prismaLogo from './assets/work_logo/prisma.png';
import clerkLogo from './assets/work_logo/clerk.png';
import socketioLogo from './assets/work_logo/socketio.png';
import cloudinaryLogo from './assets/work_logo/cloudinary.png';
import inngestLogo from './assets/work_logo/inngest.png';


// ==============================
// Experience Section Logos
// ==============================

import grootLogo from './assets/company_logo/groot-logo.png';
import ngoLogo from './assets/company_logo/ngo-logo.png';


// ==============================
// Education Section Logos
// ==============================

import mmmutLogo from './assets/education_logo/mmmut-logo.png';
import rbseLogo from './assets/education_logo/rbse-logo.png';


// ==============================
// Project Section Images
// ==============================

import projectManagementLogo from './assets/work_logo/project-management.png';
import gocartLogo from './assets/work_logo/gocart.png';
import quickchatLogo from './assets/work_logo/quickchat.png';
import getMeAChaiLogo from './assets/work_logo/get-me-a-chai.png';


// ==============================
// Skills Data
// ==============================

export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5', logo: htmlLogo },
      { name: 'CSS3', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React.js', logo: reactjsLogo },
      { name: 'Next.js', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Redux Toolkit', logo: reduxLogo },
    ],
  },
  {
    title: 'Backend & Databases',
    skills: [
      { name: 'Node.js', logo: nodejsLogo },
      { name: 'Express.js', logo: expressjsLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
      { name: 'Prisma ORM', logo: prismaLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools & Integrations',
    skills: [
      
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Clerk', logo: clerkLogo },
      { name: 'Socket.IO', logo: socketioLogo },
      { name: 'Cloudinary', logo: cloudinaryLogo },
      { name: 'Inngest', logo: inngestLogo },
    ],
  },
];


// ==============================
// Experience Data
// ==============================

export const experiences = [
  {
    id: 0,
    img: grootLogo,
    role: 'Full Stack Development Intern',
    company: 'Groot Software, Jaipur',
    date: 'May 2026 - Jun 2026',
    desc: 'Assisted in developing responsive web applications using modern frontend and backend technologies. Worked on database integration, testing, debugging, and performance optimization while collaborating on real-world software development tasks.',
    skills: [
      'Full Stack Development',
      'Frontend Development',
      'Backend Development',
      'Database Integration',
      'Testing',
      'Debugging',
    ],
  },
  {
    id: 1,
    img: ngoLogo,
    role: 'Social Internship Volunteer',
    company: 'Mahila Evam Bal Vikas NGO',
    date: 'Jun 2025 - Jul 2025',
    desc: 'Participated in community outreach and women and child welfare initiatives, contributing to social awareness activities and collaborative community-focused work.',
    skills: [
      'Community Outreach',
      'Teamwork',
      'Communication',
      'Social Awareness',
    ],
  },
];


// ==============================
// Education Data
// ==============================

export const education = [
  {
    id: 0,
    img: mmmutLogo,
    school: 'Madan Mohan Malaviya University of Technology',
    date: '2024 - 2028',
    grade: 'CGPA: 8.0',
    desc: 'Pursuing a Bachelor of Technology in Computer Science and Engineering, with a focus on Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, and full-stack software development.',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
  },
  {
    id: 1,
    img: rbseLogo,
    school: 'Rajasthan Board of Secondary Education',
    date: '2022',
    grade: '91.80%',
    desc: 'Completed Class XII under the Rajasthan Board of Secondary Education with an overall percentage of 91.80%.',
    degree: 'Class XII',
  },
  {
    id: 2,
    img: rbseLogo,
    school: 'Rajasthan Board of Secondary Education',
    date: '2020',
    grade: '82.17%',
    desc: 'Completed Class X under the Rajasthan Board of Secondary Education with an overall percentage of 82.17%.',
    degree: 'Class X',
  },
];


// ==============================
// Projects Data
// ==============================

export const projects = [
  {
    id: 0,
    title: 'Project Management SaaS',
    description:
      'A full-stack multi-workspace project management platform for managing organizations, projects, tasks, member invitations, and team collaboration. Features Clerk authentication, role-based authorization, project-lead access controls, task workflows, due-date tracking, Redux state synchronization, and Inngest-powered email notifications.',
    image: projectManagementLogo,
    tags: [
      'React.js',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Prisma',
      'Clerk',
      'Inngest',
      'Redux Toolkit',
    ],
    github:
      'https://github.com/JAYKESH-KUMAR/project-management-saas',
    webapp:
      'https://project-mgt-eight-sandy.vercel.app/',
  },
  {
    id: 1,
    title: 'GoCart - Multi Vendor E-Commerce',
    description:
      'A full-stack multi-vendor e-commerce platform supporting customer, seller, and admin workflows. Features product browsing, cart and order management, seller inventory workflows, store approval, coupon management, AI-powered product information generation, secure authentication, and Stripe payment integration.',
    image: gocartLogo,
    tags: [
      'Next.js',
      'React.js',
      'Tailwind CSS',
      'Prisma',
      'PostgreSQL',
      'Clerk',
      'Stripe',
      'OpenAI API',
    ],
    github:
      'https://github.com/JAYKESH-KUMAR/gocart',
    webapp:
      'https://gocart-one-cyan.vercel.app/',
  },
  {
    id: 2,
    title: 'QuickChat Pro',
    description:
      'A full-stack real-time chat application built with the MERN stack and Socket.IO. Features JWT-based authentication, protected routes, instant user-to-user messaging, persistent conversation history, real-time online user tracking, profile management, and Cloudinary-based image storage.',
    image: quickchatLogo,
    tags: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'JWT',
      'Cloudinary',
    ],
    github:
      'https://github.com/JAYKESH-KUMAR/QuickChat-Pro',
    webapp:
      'https://chat-app-tau-inky-63.vercel.app/',
  },
  {
    id: 3,
    title: 'Get Me A Chai',
    description:
      'A full-stack creator support platform where creators can receive financial contributions from their audience through secure online payments. Features GitHub OAuth authentication, personalized creator dashboards, dynamic public support pages, Razorpay integration, payment verification, and supporter contribution messages.',
    image: getMeAChaiLogo,
    tags: [
      'Next.js',
      'React.js',
      'Tailwind CSS',
      'NextAuth.js',
      'MongoDB',
      'Mongoose',
      'Razorpay',
    ],
    github:
      'https://github.com/JAYKESH-KUMAR/get-me-a-chai',
    webapp:
      'https://get-me-a-chai-one-jade.vercel.app/',
  },
];