export const CURRENT_SEED_VERSION = 5;

export const DEFAULT_PORTFOLIO_SEED = {
  slug: 'main',
  seedVersion: CURRENT_SEED_VERSION,
  brand: {
    logoFirst: 'CodeWith',
    logoSecond: 'AJAY',
    footerFirst: 'Ajay',
    footerSecond: 'Sharma',
  },
  sectionVisibility: {
    hero: true,
    about: true,
    skills: true,
    experience: true,
    projects: true,
    education: true,
    certifications: true,
    contact: true,
  },
  hero: {
    badgeText: 'Available for Internships & Full-Time Roles',
    greeting: "Hi, I'm",
    name: 'Ajay Sharma',
    headline: 'Software Developer & Full Stack MERN Developer',
    description:
      'Computer Science Engineering undergraduate (7.57 CGPA) with hands-on industry experience building scalable SaaS platforms, RESTful APIs, role-based auth systems, and production deployments on Linux servers.',
    githubUrl: 'https://github.com/ajaySharma2208',
    linkedinUrl: 'https://www.linkedin.com/in/ajay-sharma-15b5a7298',
    email: 'ajaysharmaji6232@gmail.com',
    phone: '+91 6232655535',
    profileImage: '/images/ajay_profile.jpg',
    resumeDataUrl: '',
    resumeFileName: 'Ajay_Sharma_Resume.pdf',
    codeSnippet: `{
  "name": "Ajay Sharma",
  "role": "Software Developer",
  "stack": ["React", "Node.js", "Express", "MongoDB", "MySQL"],
  "cgpa": 7.57,
  "experience": "TechnoVani Pvt. Ltd.",
  "dsa": ["Java", "150+ Problems Solved"],
  "loc": "Bhopal, India"
}`,
  },
  about: {
    title: 'Software Developer & Full Stack Engineer (MERN / Java)',
    paragraphs: [
      'Computer Science Engineering undergraduate (7.57 CGPA) with hands-on industry experience in full-stack web development using Java, JavaScript (ES6+), React.js, Node.js, Express.js, and MySQL.',
      'Proven ability to build scalable enterprise-grade SaaS platforms, design RESTful APIs, implement secure role-based authentication (JWT & RBAC), integrate payment gateways like Razorpay, and deploy production applications on Linux servers.',
      'Grounded in Data Structures & Algorithms, OOP, DBMS, Operating Systems, and Agile SDLC practices — alongside strong leadership and team coordination as Cultural Club Head and a 1st-prize collegiate volleyball player.',
    ],
    softSkills: [
      'Problem-solving',
      'Teamwork',
      'Time management',
      'Adaptability',
      'Leadership',
      'Public Speaking',
    ],
    stats: [
      { id: 'stat-1', iconKey: 'academic', label: 'Education', value: 'B.Tech CSE (7.57 CGPA)' },
      { id: 'stat-2', iconKey: 'code', label: 'Experience', value: 'TechnoVani Pvt. Ltd.' },
      { id: 'stat-3', iconKey: 'bulb', label: 'DSA Practice', value: '150+ Problems Solved' },
      { id: 'stat-4', iconKey: 'globe', label: 'Specialty', value: 'Scalable SaaS & APIs' },
    ],
  },
  skills: [
    {
      id: 'cat-lang',
      title: 'Programming Languages',
      skills: [
        { id: 'sk-java', name: 'Java', iconKey: 'java' },
        { id: 'sk-js', name: 'JavaScript (ES6+)', iconKey: 'javascript' },
        { id: 'sk-sql', name: 'SQL', iconKey: 'sql' },
        { id: 'sk-html', name: 'HTML5', iconKey: 'html5' },
        { id: 'sk-css', name: 'CSS3', iconKey: 'css3' },
      ],
    },
    {
      id: 'cat-fe',
      title: 'Frontend Development',
      skills: [
        { id: 'sk-react', name: 'React.js', iconKey: 'react' },
        { id: 'sk-tw', name: 'Tailwind CSS', iconKey: 'tailwind' },
        { id: 'sk-resp', name: 'Responsive UI Design', iconKey: 'responsive' },
      ],
    },
    {
      id: 'cat-be',
      title: 'Backend Development',
      skills: [
        { id: 'sk-node', name: 'Node.js', iconKey: 'nodejs' },
        { id: 'sk-exp', name: 'Express.js', iconKey: 'express' },
        { id: 'sk-sock', name: 'Socket.io', iconKey: 'socketio' },
        { id: 'sk-api', name: 'RESTful APIs', iconKey: 'api' },
      ],
    },
    {
      id: 'cat-db',
      title: 'Databases',
      skills: [
        { id: 'sk-mongo', name: 'MongoDB', iconKey: 'mongodb' },
        { id: 'sk-mysql', name: 'MySQL', iconKey: 'mysql' },
      ],
    },
    {
      id: 'cat-cs',
      title: 'Core CS Concepts',
      skills: [
        { id: 'sk-dsa', name: 'Data Structures & Algorithms', iconKey: 'dsa' },
        { id: 'sk-oop', name: 'Object-Oriented Programming', iconKey: 'oop' },
        { id: 'sk-dbms', name: 'DBMS', iconKey: 'dbms' },
        { id: 'sk-os', name: 'Operating Systems', iconKey: 'os' },
        { id: 'sk-agile', name: 'Agile SDLC', iconKey: 'agile' },
      ],
    },
    {
      id: 'cat-tools',
      title: 'Tools & DevOps',
      skills: [
        { id: 'sk-git', name: 'Git', iconKey: 'git' },
        { id: 'sk-gh', name: 'GitHub', iconKey: 'github' },
        { id: 'sk-vsc', name: 'VS Code', iconKey: 'vscode' },
        { id: 'sk-post', name: 'Postman', iconKey: 'postman' },
        { id: 'sk-burp', name: 'Burp Suite', iconKey: 'burpsuite' },
        { id: 'sk-doc', name: 'Docker', iconKey: 'docker' },
        { id: 'sk-linux', name: 'Linux (Ubuntu)', iconKey: 'linux' },
      ],
    },
  ],
  experience: [
    {
      id: 'exp-1',
      role: 'Software Developer Intern',
      company: 'TechnoVani Pvt. Ltd.',
      type: 'Industry Internship',
      duration: 'Present',
      description:
        'Contributing to full-stack web application development using React.js, Node.js, and Express.js. Developing and integrating RESTful APIs for frontend-backend communication, working with MySQL for database integration and application data management, and using Git, GitHub, and Postman for version control, API testing, and team collaboration.',
    },
  ],
  projects: [
    {
      id: 'tiffinflow',
      title: 'TiffinFlow — Tiffin Logistics & Subscription System',
      category: 'MERN SaaS Platform',
      image: '/images/tiffinflow_dashboard.jpg',
      imageCaption:
        'Figure 1: TiffinFlow live web application showcasing daily meal plans, pause-on-demand controls, and delivery rider sync.',
      description:
        'Engineered a multi-role meal subscription and logistics platform for Admins, Kitchen Owners, Delivery Riders, and Customers with Razorpay webhooks, automated cron dispatches, JWT/RBAC, and MongoDB geospatial indexing.',
      fullOverview:
        'TiffinFlow is an end-to-end multi-role Tiffin Logistics & Subscription SaaS platform connecting Customers, Kitchen Owners, Delivery Riders, and Platform Admins.\n\nThe system automates recurring meal subscriptions, handles Razorpay payment gateways with webhook verification, executes automated daily dispatch cron jobs, and supports dynamic meal skipping, vacation pause scheduling, and real-time delivery status tracking. The backend is hardened using JWT authentication, Role-Based Access Control (RBAC), IP rate limiting, and MongoDB geospatial indexing for rider-kitchen matching.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay API', 'Tailwind CSS'],
      features: [
        {
          title: 'Multi-Role RBAC Architecture',
          desc: 'Dedicated dashboards and permissions for Admins, Kitchen Owners, Delivery Riders, and Customers.',
        },
        {
          title: 'Razorpay Subscriptions & Webhooks',
          desc: 'Secure online payments with verified webhook callbacks and automated daily dispatch cron jobs.',
        },
        {
          title: 'Flexible Meal & Vacation Controls',
          desc: 'Dynamic meal skipping, vacation pause scheduling, and live order delivery status tracking.',
        },
        {
          title: 'Security & Geospatial Indexing',
          desc: 'JWT authentication, IP rate limiting, and MongoDB 2dsphere geospatial queries.',
        },
      ],
      techStack: [
        {
          name: 'React.js & Tailwind CSS',
          desc: 'Responsive multi-role user interfaces for subscription management, rider tracking, and admin controls.',
        },
        {
          name: 'Node.js & Express.js',
          desc: 'RESTful backend architecture with JWT auth, RBAC middleware, IP rate limiting, and scheduled cron jobs.',
        },
        {
          name: 'MongoDB & Geospatial Index',
          desc: 'Stores users, meal plans, orders, and location coordinates for fast proximity queries.',
        },
        {
          name: 'Razorpay API & Webhooks',
          desc: 'Handles subscription billing, payment verification, and automated invoice/order triggers.',
        },
      ],
      github: 'https://github.com/ajaySharma2208',
      demo: 'https://tiffin-flow-5yve.vercel.app/',
      link: '/projects/tiffinflow',
    },
    {
      id: 'stock-management-system',
      title: 'Stock Management System',
      category: 'Cloud Multi-Tenant SaaS',
      image: '/images/stock_dashboard.jpg',
      imageCaption:
        'Figure 1: Cloud Stock Management SaaS interface displaying inventory levels, low-stock alerts, and sales analytics.',
      description:
        'Developed a cloud-based multi-tenant Stock Management SaaS application for inventory, products, suppliers, purchases, and sales with real-time stock tracking, role-based access control, and low-stock alerts.',
      fullOverview:
        'Stock Management System is a scalable cloud-based SaaS platform built for businesses to manage inventory, products, suppliers, purchase orders, and sales transactions in real time.\n\nDesigned with a multi-tenant architecture to isolate and support multiple independent business accounts, the platform enforces role-based authentication and secure access control while equipping managers with interactive dashboards and automated low-stock alerts.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
      features: [
        {
          title: 'Real-Time Inventory & Orders',
          desc: 'Tracks products, suppliers, purchases, and sales with instant stock level reconciliation.',
        },
        {
          title: 'Multi-Tenant SaaS Architecture',
          desc: 'Scalable isolated workspace design supporting multiple independent business users.',
        },
        {
          title: 'Role-Based Access & Dashboards',
          desc: 'Secure role-based authentication with interactive analytics charts for inventory insights.',
        },
        {
          title: 'Automated Low-Stock Alerts',
          desc: 'Proactive threshold monitoring to flag low inventory before stockouts occur.',
        },
      ],
      techStack: [
        {
          name: 'React.js',
          desc: 'Interactive SaaS dashboard for product catalogs, purchase/sale entries, and analytics visualizations.',
        },
        {
          name: 'Node.js & Express.js',
          desc: 'Modular REST APIs enforcing multi-tenant data isolation and role-based access control.',
        },
        {
          name: 'MySQL',
          desc: 'Relational schema ensuring ACID-compliant stock updates across purchases, sales, and suppliers.',
        },
      ],
      github: 'https://github.com/ajaySharma2208',
      demo: '',
      link: '/projects/stock-management-system',
    },
    {
      id: 'banking-system',
      title: 'Banking System',
      category: 'Java Desktop Application',
      image: '/images/banking_dashboard.png',
      imageCaption:
        'Figure 1: Custom desktop interface demonstrating active account balances, savings logs, and transaction tables.',
      description:
        'Developed a desktop-based banking system for managing user accounts and transactions. Implemented balance inquiry, fund transfer, transaction management, and an interactive GUI using Java Swing.',
      fullOverview:
        'The Banking System is a desktop-based application developed to simulate standard bank transactions and account operations. Built entirely in Java, the application utilizes the Swing framework to construct an interactive graphical user interface (GUI) designed for entry-level bank tellers and clients.\n\nThis project focuses heavily on implementing robust logic for validation, file parsing, and error safety. Users can log in, perform real-time deposits, check balances, perform account transfers, and audit logs of previous transactions.',
      tech: ['Java', 'Java Swing', 'AWT', 'File Handling'],
      features: [
        {
          title: 'Secure Account Management',
          desc: 'Allows creation of multiple bank account types, storage of password credentials, and account validation rules.',
        },
        {
          title: 'Interactive Desktop GUI',
          desc: 'Clean panels for login, deposits, withdrawals, and dashboard menus using customized Swing UI layouts.',
        },
        {
          title: 'Fund Transfer Mechanics',
          desc: 'Handles transfer procedures validation (confirming target accounts, check balance values) to execute safely.',
        },
        {
          title: 'Detailed Transaction Audit Logs',
          desc: 'Every credit and debit generates transaction histories written with custom timestamps.',
        },
      ],
      techStack: [
        {
          name: 'Java Standard Edition',
          desc: 'Core programming language providing OOPS concepts and class hierarchies.',
        },
        {
          name: 'Java Swing',
          desc: 'GUI widget toolkit to construct windows, panels, buttons, and user interaction panels.',
        },
        {
          name: 'Java AWT',
          desc: 'Abstract Window Toolkit used for handling user event triggers, layouts, and frame colors.',
        },
        {
          name: 'File Handling & Serialization',
          desc: 'Data persistence storage mapping accounts, balances, and history entries into secure text files.',
        },
      ],
      github: 'https://github.com/ajaySharma2208',
      demo: '',
      link: '/projects/banking-system',
    },
    {
      id: 'weather-app',
      title: 'Weather Forecast Application',
      category: 'Web Application',
      image: '/images/weather_dashboard.png',
      imageCaption:
        'Figure 1: Responsive mobile and desktop glassmorphic panels visualizing temperature trends, humidity readings, and search widgets.',
      description:
        'Built a responsive weather forecasting application that fetches real-time weather information using the OpenWeather API. Users can search cities and view weather conditions based on location.',
      fullOverview:
        'The Weather Forecast Application is a modern responsive web portal built to supply instant, real-time meteorological metrics. Communicating directly with the OpenWeather API service, it delivers accurate stats on current air temperatures, humidity percentages, and wind speeds.\n\nThe core focus of this application was asynchronous JavaScript execution, REST API communications, error payload handling (e.g. invalid city names), and clean visual styling that updates the browser display without layout reloads.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'OpenWeather API'],
      features: [
        {
          title: 'Real-Time Location Queries',
          desc: 'Recruiters can search any city globally to fetch live temperature readings, humidity logs, and weather details instantly.',
        },
        {
          title: 'GPS Location Autoload',
          desc: 'With a single click, users can permit location coordinates access to load local temperature updates immediately.',
        },
        {
          title: 'Detailed Wind & Humidity Tracking',
          desc: 'Displays comprehensive wind speed vectors, atmospheric humidity percentages, and visual icons representing current conditions.',
        },
        {
          title: 'Responsive Mobile UI',
          desc: 'Polished layouts that adjust fluidly between mobile viewport screens, tablets, and desktop displays.',
        },
      ],
      techStack: [
        {
          name: 'JavaScript ES6+',
          desc: 'Handles async API fetch requests, parses returned JSON payloads, and manipulates the DOM dynamically.',
        },
        {
          name: 'OpenWeather API',
          desc: 'External RESTful service queried to retrieve real-time location metrics, temperatures, wind, and forecast conditions.',
        },
        {
          name: 'CSS3 & Flexbox/Grid',
          desc: 'Styles custom card nodes, colorizes status cards based on weather condition variables, and controls element spacing.',
        },
        {
          name: 'HTML5 Geolocation',
          desc: 'Queries the user device GPS coordinates locally to fetch local weather without manual search text entry.',
        },
      ],
      github: 'https://github.com/ajaySharma2208',
      demo: '',
      link: '/projects/weather-app',
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'Bachelor of Technology (Computer Science & Engineering)',
      school: 'Bansal College of Engineering, Mandideep (RGPV)',
      duration: '2023 - 2027',
      score: 'CGPA: 7.57 / 10 (Current)',
      description:
        'Building a strong foundation in Data Structures & Algorithms, Object-Oriented Programming, DBMS, Operating Systems, and Agile SDLC alongside full-stack SaaS engineering.',
    },
    {
      id: 'edu-2',
      degree: 'Higher Secondary School (Class 12)',
      school: 'M.P. Board',
      duration: '2023',
      score: 'Percentage: 74%',
      description: 'Focused studies in Physics, Chemistry, and Mathematics (PCM).',
    },
    {
      id: 'edu-3',
      degree: 'High School (Class 10)',
      school: 'M.P. Board',
      duration: '2021',
      score: 'Percentage: 69%',
      description: 'Studied General Science, Mathematics, Social Sciences, and languages.',
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      title: 'Internet of Things (IoT)',
      issuer: 'Cisco | NASSCOM Foundation',
      date: 'September 2025',
      iconKey: 'cisco',
      detail: 'Foundational training on connected IoT architectures, network protocols, and data analytics.',
      verifiedLabel: 'Verified Credential',
    },
    {
      id: 'cert-2',
      title: 'Technology Job Simulation',
      issuer: 'Deloitte',
      date: 'August 2025',
      iconKey: 'certificate',
      detail:
        'Hands-on project tasks mirroring real-world software engineering roles, system testing, and client communication.',
      verifiedLabel: 'Verified Credential',
    },
    {
      id: 'cert-3',
      title: 'Generative AI',
      issuer: 'Simplilearn | SkillUp',
      date: 'May 2025',
      iconKey: 'check',
      detail:
        'Practical introduction to Large Language Models, prompt engineering, and generative AI applications.',
      verifiedLabel: 'Verified Credential',
    },
    {
      id: 'cert-4',
      title: 'Java (Basic) Certification',
      issuer: 'HackerRank',
      date: '',
      iconKey: 'hackerrank',
      detail:
        'Verified proficiency in core Java programming concepts, object-oriented parameters, and control flow.',
      verifiedLabel: 'Verified Credential',
    },
  ],
  achievements: [
    {
      id: 'ach-1',
      title: '150+ Coding Problems Solved',
      category: 'Algorithmic Practice',
      description:
        'Solved 150+ coding problems across platforms like LeetCode and HackerRank, focusing on Data Structures and algorithmic optimization.',
      iconKey: 'code',
    },
    {
      id: 'ach-2',
      title: '1st Prize in Volleyball Tournament',
      category: 'Sports & Team Dynamics',
      description:
        'Won 1st Prize in the Volleyball Tournament, demonstrating strong teamwork, leadership, and competitive performance.',
      iconKey: 'trophy',
    },
    {
      id: 'ach-3',
      title: 'Cultural Club Head — BCE',
      category: 'Leadership & Coordination',
      description:
        'Served as Cultural Club Head at Bansal College of Engineering — led event planning, public speaking, and cross-team coordination.',
      iconKey: 'mic',
    },
  ],
  contact: {
    heading: "Let's connect and build something meaningful together.",
    subtext:
      "I am actively seeking software engineering internships and full-stack developer roles. Whether you have a project idea, an open role on your team, or want to collaborate on scalable web apps, feel free to reach out!",
    infoItems: [
      {
        id: 'ci-1',
        iconKey: 'email',
        label: 'Email',
        value: 'ajaysharmaji6232@gmail.com',
        href: 'mailto:ajaysharmaji6232@gmail.com',
      },
      {
        id: 'ci-2',
        iconKey: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/ajay-sharma-15b5a7298',
        href: 'https://www.linkedin.com/in/ajay-sharma-15b5a7298',
      },
      {
        id: 'ci-3',
        iconKey: 'github',
        label: 'GitHub',
        value: 'github.com/ajaySharma2208',
        href: 'https://github.com/ajaySharma2208',
      },
      {
        id: 'ci-4',
        iconKey: 'phone',
        label: 'Phone',
        value: '+91 6232655535',
        href: 'tel:+916232655535',
      },
      {
        id: 'ci-5',
        iconKey: 'location',
        label: 'Location',
        value: 'Bhopal, Madhya Pradesh, India',
        href: '#',
      },
    ],
  },
  footer: {
    roleSubtitle: 'Software Developer & MERN Stack Engineer',
    copyrightName: 'Ajay Sharma',
    builtWithText: 'Built with passion using MERN Stack & Tailwind CSS.',
  },
};
