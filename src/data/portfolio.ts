import { Project, Skill, Experience, ContactInfo, PersonalInfo } from '../types';

export const personalInfo: PersonalInfo = {
  name: "Ibrahim Abdulkhalid",
  title: "Full Stack Developer & UI/UX Designer",
  bio: "Passionate developer with 5+ years of experience creating beautiful, functional web applications. I specialize in React, TypeScript, and modern web technologies, with a keen eye for design and user experience.",
  avatar: "https://images.pexels.com/photos/874158/pexels-photo-874158.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2",
  resume: "/resume.pdf"
};

export const contactInfo: ContactInfo = {
  email: "masterpiekhalid@gmail.com",
  phone: "+1 (555) 123-4567",
  location: "Lagos, NGA",
  social: {
    github: "https://github.com/sibelephant",
    linkedin: "www.linkedin.com/in/khalid-ibrahim-532385288",
    twitter: "https://twitter.com/simplykhalid",
    portfolio: "https://alexrivera.dev"
  }
};

export const skills: Skill[] = [
  { id: '1', name: 'React', level: 95, category: 'frontend', icon: '⚛️' },
  { id: '2', name: 'TypeScript', level: 90, category: 'frontend', icon: '📘' },
  { id: '3', name: 'Node.js', level: 85, category: 'backend', icon: '🟢' },
  { id: '4', name: 'Python', level: 80, category: 'backend', icon: '🐍' },
  { id: '5', name: 'go', level: 88, category: 'design', icon: '🎨' },
  { id: '6', name: 'Docker', level: 75, category: 'tools', icon: '🐳' },
  { id: '7', name: 'AWS', level: 70, category: 'tools', icon: '☁️' },
  { id: '8', name: 'Next.js', level: 92, category: 'frontend', icon: '▲' },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'Modern e-commerce solution with React, Node.js, and Stripe integration',
    longDescription: 'A comprehensive e-commerce platform featuring user authentication, product catalog, shopping cart, payment processing, and admin dashboard. Built with modern technologies and best practices.',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Express'],
    liveUrl: 'https://example-ecommerce.com',
    githubUrl: 'https://github.com/alexrivera/ecommerce',
    category: 'web',
    featured: true
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'Collaborative task management tool with real-time updates',
    longDescription: 'A powerful task management application with drag-and-drop functionality, real-time collaboration, team management, and advanced filtering options.',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
    technologies: ['React', 'TypeScript', 'Socket.io', 'PostgreSQL'],
    liveUrl: 'https://taskflow-app.com',
    githubUrl: 'https://github.com/alexrivera/taskflow',
    category: 'web',
    featured: true
  },
  {
    id: '3',
    title: 'Weather Dashboard',
    description: 'Beautiful weather app with location-based forecasts',
    longDescription: 'An elegant weather dashboard featuring current conditions, 7-day forecasts, weather maps, and customizable widgets. Includes location search and geolocation support.',
    image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
    technologies: ['React', 'OpenWeather API', 'Chart.js', 'Tailwind'],
    liveUrl: 'https://weather-dash.com',
    githubUrl: 'https://github.com/alexrivera/weather-app',
    category: 'web',
    featured: false
  }
];

export const experience: Experience[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechFlow Inc.',
    duration: '2022 - Present',
    description: [
      'Led development of customer-facing web applications serving 100k+ users',
      'Implemented modern React architecture with TypeScript and Next.js',
      'Mentored junior developers and established coding standards'
    ],
    technologies: ['React', 'TypeScript', 'Next.js', 'GraphQL']
  },
  {
    id: '2',
    title: 'Full Stack Developer',
    company: 'StartupXYZ',
    duration: '2020 - 2022',
    description: [
      'Built and maintained multiple client projects from concept to deployment',
      'Developed RESTful APIs and integrated third-party services',
      'Collaborated with design team to create pixel-perfect implementations'
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'AWS']
  }
];