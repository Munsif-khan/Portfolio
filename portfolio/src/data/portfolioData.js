// ────────────────────────────────────────────────────────────────────────
//  PORTFOLIO CONTENT — single source of truth
//  Edit this file to update your name, bio, projects, skills, timeline,
//  and links. No other file needs to change for content updates.
// ────────────────────────────────────────────────────────────────────────

export const profile = {
  name: 'Munsif Khan',
  initials: 'MK',
  title: 'MERN Stack Developer',
  tagline: 'I build real-time, production-grade web apps, from database schema to polished UI.',
  location: 'Landi Kotal, Khyber Pakhtunkhwa, Pakistan',
  status: 'Open to Remote Full-Stack Roles',
  email: 'munsifkhanafg@gmail.com',
  phone: '+92 309 9367750',
  // Your photos — add 1 or more. They'll auto-rotate with a crossfade in
  // the About section. Drop image files into /public (e.g. /public/photos/
  // photo-1.jpg) and list their paths here, in the order they should cycle.
  // Leave the array empty to keep the initials avatar instead.
  photos: ['/photos/profile1.jpeg', '/photos/profile2.jpeg', '/photos/profile3.jpeg'],
  bio: [
    "I'm a full-stack developer working across the MERN stack — React, Node.js, Express, and MongoDB — with a focus on real-time systems and interfaces that feel considered rather than default.",
    "I build complete, working products: a restaurant POS with live order tracking over Socket.io, a service-booking platform, a property-rental dashboard, and more. I work as a freelance MERN stack developer, and I trained and mentored interns at DevBazm through project-based learning.",
    "I care about the details most people skip — route ordering that doesn't break in production, state that stays in sync across screens, and UI that respects the person using it.",
  ],
  resumeUrl: '/cv.html',
}

export const socials = [
  { label: 'GitHub', url: 'https://github.com/MunsifKhanafg', icon: 'github' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/munsifkhan/', icon: 'linkedin' },
  { label: 'Phone', url: 'tel:+923099367750', icon: 'phone' },
  { label: 'WhatsApp', url: 'https://wa.me/923099367750', icon: 'whatsapp' },
  { label: 'Email', url: 'mailto:munsifkhanafg@gmail.com', icon: 'mail' },
]

// ── Proof strip shown under the hero buttons ─────────────────────────────
export const proofStats = [
  { value: 'Deployed', label: 'Live demo for every project' },
  { value: 'MERN', label: 'Full-stack specialist' },
  { value: 'Real-time', label: 'Socket.io apps' },
  { value: 'Remote', label: 'Open to roles' },
]

// ── Logos shown in the scrolling tech strip under the hero ──────────────
// Names must match keys in src/lib/techIcons.js
export const techStrip = [
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'Redux Toolkit',
  'Socket.io',
  'Tailwind CSS',
  'JavaScript',
  'JWT',
  'Stripe',
  'Git',
  'GitHub',
  'Vercel',
  'MySQL',
  'PHP',
  'Flutter',
]

// ── "What I can do for you" — written for people who want to hire ───────
// icon: 'layers' | 'zap' | 'grid' | 'card'
export const services = [
  {
    id: 'fullstack',
    icon: 'layers',
    title: 'Full-stack web apps',
    description:
      'End-to-end MERN products: React front end, Node/Express REST API, MongoDB data models and JWT authentication.',
    example: 'ILMSphere university platform',
  },
  {
    id: 'realtime',
    icon: 'zap',
    title: 'Real-time features',
    description:
      'Live order tracking, kitchen displays and instant updates across screens using Socket.io.',
    example: 'Aurum Dining POS',
  },
  {
    id: 'dashboards',
    icon: 'grid',
    title: 'Admin dashboards',
    description:
      'Role-based dashboards for managers, staff and customers, with clean data tables, forms and overviews.',
    example: 'Property Rental Dashboard',
  },
  {
    id: 'booking',
    icon: 'card',
    title: 'Booking & payments',
    description:
      'Scheduling flows with live availability, confirmations and online payment integration.',
    example: 'Smart Appointment Booking',
  },
]

// ── Bento grid content for the About section ──────────────────────────────
export const bento = {
  stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux Toolkit', 'Tailwind CSS', 'Socket.io'],
  currentlyLearning: ['Flutter', 'Mobile App Development', 'Game Development', 'System Design'],
  stats: [
    { label: 'Focus', value: 'MERN Stack' },
    { label: 'Open to', value: 'Remote roles' },
    { label: 'Experience', value: 'Freelancer' },
  ],
  hobbies: ['Shipping side projects', 'Reading about system design', 'Exploring new frameworks'],
}

// ── Projects ────────────────────────────────────────────────────────────
// Add a new project by copying an existing object below. `images` is an
// array — 1 photo just displays normally, 2+ auto-rotate with a crossfade
// on the card. Leave it empty to use the generated gradient placeholder
// card instead of screenshots.
export const projects = [
  {
    id: 'aurum-dining',
    name: 'Aurum Dining',
    description:
      'A real-time restaurant POS and management system with a live kitchen display, guest ordering with countdown timers, delivery tracking, and admin-configurable digital payments.',
    longDescription:
      'Built from the ground up on the MERN stack with Socket.io powering a real-time kitchen display system. Includes role-based staff access, table management, guest order flows, cook-time estimation with live progress bars, and a full light/dark theme system.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Redux'],
    highlights: [
      'Live kitchen display powered by Socket.io',
      'Role-based staff access and table management',
      'Guest ordering with live cook-time progress bars',
      'Delivery tracking and admin-configurable payments',
    ],
    github: '',
    live: 'https://restaurant-frontend-five-psi.vercel.app/',
    caseStudy: {
      problem:
        'Guests, floor staff and the kitchen all need to see the same order status the moment it changes, without refreshing pages.',
      role: 'Full-stack: database schema, REST API, real-time layer and React UI.',
      decisions: [
        'Socket.io pushes new orders straight to the kitchen display.',
        'Role-based access keeps staff, kitchen and admin screens separate.',
        'Cook-time estimates drive live progress bars for guests.',
      ],
      result: 'Deployed end-to-end ordering, kitchen and delivery flow with a live demo.',
    },
    images: [
      '/projects/aurum-dining-1.PNG',
      '/projects/aurum-dining-2.PNG',
      '/projects/aurum-dining-3.PNG',
      '/projects/aurum-dining-4.PNG',
      '/projects/aurum-dining-5.PNG',
      '/projects/aurum-dining-7.PNG',
      '/projects/aurum-dining-8.PNG',
      '/projects/aurum-dining-9.PNG',
    ],
    featured: true,
  },
  {
    id: 'smart-campus',
    name: 'ILMSphere',
    description:
      'An AI-enhanced university management platform with role-based admin panels for principal, HOD, teachers, finance staff, and students, covering admissions, fees, exams, library, and timetables in one system.',
    longDescription:
      'A large full-stack MERN system with a Node/Express REST API, MongoDB data models, JWT authentication, and role-specific dashboards. Includes admissions with merit lists, online fee payments, automatic timetable generation, attendance, examinations and results, a library desk, and an AI assistant that answers from course material.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux Toolkit', 'JWT', 'Stripe'],
    highlights: [
      'Role-based dashboards: principal, HOD, teacher, finance, student',
      'Admissions with merit lists, plus fee management and online payments',
      'Automatic timetable generation, attendance, exams and results',
      'Library desk and an AI assistant that answers from course material',
      'Automated test suite covering grading, fees, and security rules',
    ],
    github: 'https://github.com/MunsifKhanafg/smart-campus-frontend',
    repoDescription:
      'React front end for ILMSphere, a university management platform with role-based dashboards for principal, HOD, teachers, finance staff and students. Covers admissions, fees, exams, timetables and the library.',
    live: 'https://smart-campus-frontend-brown.vercel.app/',
    caseStudy: {
      problem:
        'Admissions, fees, exams, timetables and the library usually live in separate tools, so staff and students keep switching systems.',
      role: 'Full-stack: REST API, MongoDB models, authentication and role-specific React dashboards.',
      decisions: [
        'JWT authentication with a separate dashboard for each role.',
        'Automatic timetable generation instead of manual scheduling.',
        'Automated tests cover grading, fees and security rules.',
        'AI assistant answers from the uploaded course material.',
      ],
      result: 'One deployed platform covering five roles, from principal to student.',
    },
    images: [
      '/projects/smart-campus-1.PNG',
      '/projects/smart-campus-2.PNG',
      '/projects/smart-campus-3.PNG',
      '/projects/smart-campus-4.PNG',
      '/projects/smart-campus-5.PNG',
    ],
    featured: true,
  },
  {
    id: 'smart-appointment-booking',
    name: 'Smart Appointment Booking',
    description:
      'A booking platform for scheduling appointments with real-time availability, designed to remove the back-and-forth of manual scheduling.',
    longDescription:
      'A streamlined appointment-booking system covering slot availability, booking confirmation, and a clean scheduling flow for both clients and providers.',
    tags: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    highlights: [
      'Real-time slot availability',
      'Booking confirmation flow',
      'Separate client and provider experience',
    ],
    github: 'https://github.com/MunsifKhanafg/smart-appointment-booking',
    repoDescription:
      'Appointment booking app with live slot availability, booking confirmation and separate client and provider flows. Built with React, Node.js, MongoDB and Tailwind CSS.',
    live: 'https://smart-appointment-booking.vercel.app/',
    caseStudy: {
      problem: 'Booking appointments by message means constant back-and-forth about which slots are free.',
      role: 'Full-stack: booking logic, API and the React interface.',
      decisions: [
        'Slot availability is checked live so double bookings are avoided.',
        'Clients and providers get separate experiences.',
      ],
      result: 'A working booking flow from slot selection to confirmation, deployed live.',
    },
    images: [
      '/projects/smart-appointment-booking-1.PNG',
      '/projects/smart-appointment-booking-2.PNG',
      '/projects/smart-appointment-booking-3.PNG',
      '/projects/smart-appointment-booking-4.PNG',
    ],
    featured: true,
  },
  {
    id: 'service-booking-app',
    name: 'Service Booking App',
    description:
      'A platform connecting customers with service providers, handling browsing, booking, and appointment management end-to-end.',
    longDescription:
      'Covers the full booking lifecycle — browsing available services, selecting time slots, and confirming appointments — with a clean, mobile-first interface.',
    tags: ['React', 'JavaScript', 'Tailwind CSS'],
    highlights: [
      'Browse services and pick time slots',
      'Appointment confirmation and management',
      'Mobile-first interface',
    ],
    github: 'https://github.com/MunsifKhanafg/service-booking-app',
    repoDescription:
      'Mobile-first service booking app where customers browse services, pick a time slot and confirm an appointment. Built with React and Tailwind CSS.',
    live: 'https://munsifkhanafg.github.io/service-booking-app/',
    images: [
      '/projects/service-booking-app-1.PNG',
      '/projects/service-booking-app-2.PNG',
      '/projects/service-booking-app-3.PNG',
      '/projects/service-booking-app-4.PNG',
      '/projects/service-booking-app-5.PNG',
    ],
    featured: false,
  },
  {
    id: 'property-rental-dashboard',
    name: 'Property Rental Dashboard',
    description:
      'An admin dashboard for managing property listings, tracking availability, and monitoring rental activity at a glance.',
    longDescription:
      'A dashboard-first interface for property managers to add and edit listings, track occupancy, and get a quick overview of rental performance.',
    tags: ['React', 'JavaScript', 'Tailwind CSS'],
    highlights: [
      'Add and edit property listings',
      'Occupancy and availability tracking',
      'At-a-glance rental overview',
    ],
    github: 'https://github.com/MunsifKhanafg/property-rental-dashboard',
    repoDescription:
      'Admin dashboard for managing property listings, tracking availability and monitoring rental activity at a glance. Built with React and Tailwind CSS.',
    live: 'https://munsifkhanafg.github.io/property-rental-dashboard/',
    images: [
      '/projects/property-rental-dashboard-1.PNG',
      '/projects/property-rental-dashboard-2.PNG',
      '/projects/property-rental-dashboard-3.PNG',
    ],
    featured: false,
  },
]

// ── Experience & Education Timeline ────────────────────────────────────
// type: 'education' | 'experience' | 'milestone'
// `image` is optional — a logo for the institution/company. Drop a file into
// /public/logos (e.g. /public/logos/college.png) and reference it here, e.g.
// image: '/logos/college.png'. Leave it '' to keep the default icon badge.
export const timeline = [
  {
    id: 'freelance',
    type: 'experience',
    title: 'Freelance MERN Stack Developer',
    org: 'Self-employed · Remote',
    period: '',
    description:
      'Designing and building full-stack web applications for clients on the MERN stack (React, Node.js, Express, MongoDB), including real-time features with Socket.io.',
    image: '',
  },
  {
    id: 'devbzam',
    type: 'experience',
    title: 'Internship Trainer',
    org: 'DevBazm',
    period: 'Nov 2025 — Jan 2026',
    description:
      'Designed and delivered training programs, mentored interns through project-based learning, and built assessment tools to evaluate intern performance.',
    image: '',
  },
  {
    id: 'bscs',
    type: 'education',
    title: 'BS Computer Science',
    org: 'Government Post Graduate College, Landi Kotal (affiliated with University of Peshawar)',
    period: '2023 — 2027',
    description:
      'Coursework spans software engineering, mobile development, computer organization, and human-computer interaction.',
    image: '',
  },
  {
    id: 'digiskills',
    type: 'education',
    title: 'Online Certifications',
    org: 'DigiSkills · Coursera',
    period: 'Online',
    description:
      'Full Stack Development with MERN (ID CFJT6D2MK) and Mobile Game and App Development (ID DJGZXU9MK) from DigiSkills, verifiable at digiskills.pk/verify. Introduction to Front-End Development, Programming with JavaScript, and Version Control from Coursera.',
    image: '',
  },
]

// ── Skills matrix ──────────────────────────────────────────────────────
export const skills = {
  Languages: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'PHP', 'SQL'],
  'Frameworks & Libraries': ['React', 'Redux Toolkit', 'Node.js', 'Express', 'Tailwind CSS', 'Flutter'],
  Databases: ['MongoDB', 'MySQL'],
  'Tools & Platforms': ['Git', 'GitHub', 'REST APIs', 'Socket.io', 'Vercel'],
}
