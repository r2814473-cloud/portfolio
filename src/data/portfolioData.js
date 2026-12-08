export const personalInfo = {
  name: 'R. Saran',
  initials: 'RS',
  role: 'AI & ML Engineering Student',
  titles: [
    'Full-Stack Developer',
    'Aspiring Software Engineer',
    'Problem Solver',
    'Tech Enthusiast',
  ],
  typingRoles: [
    'AI & ML Engineer in the Making',
    'Full-Stack Developer',
    'Software Engineering Aspirant',
    'Problem Solver',
    'Technology Enthusiast',
  ],
  college: 'Sri Eshwar College of Engineering, Coimbatore',
  degree: 'B.E. Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
  academicPeriod: '2025–2029',
  location: 'Tamil Nadu, India',
  tagline: 'Turning Ideas into Code and Code into Impact.',
  heroDescription:
    'I am a passionate Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. I enjoy building innovative applications, solving challenging problems and exploring emerging technologies.',
  resumeUrl: '/resume.pdf',
  profileImage: '', // Optional: set to '/images/profile.jpg' when available
  social: {
    github: 'https://github.com/r2814473-cloud',
    // Configure your personal links below when ready:
    linkedin: '', // e.g. 'https://linkedin.com/in/your-handle'
    leetcode: '', // e.g. 'https://leetcode.com/u/your-handle'
    email: '', // e.g. 'your.email@example.com'
  },
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const aboutContent = {
  paragraphs: [
    'I am a passionate Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Sri Eshwar College of Engineering, Coimbatore.',
    'I have a strong interest in full-stack development, artificial intelligence, problem-solving and emerging technologies. I enjoy transforming innovative ideas into real-world applications while continuously expanding my technical knowledge.',
    'I have hands-on learning experience with Java, C, C++, Python, MERN Stack, Spring Boot, MySQL and MongoDB. I am actively strengthening my Data Structures and Algorithms skills and exploring Docker, Linux and modern software development practices.',
    'Participating in technical competitions, workshops and project presentations has helped me develop my teamwork, creativity and analytical thinking abilities.',
    'My ambition is to become a skilled software engineer who creates innovative, scalable and impactful technological solutions.',
  ],
  counters: [
    { label: 'Competition Awards', value: 2, suffix: '', prefix: '' },
    { label: 'Competition Prize Money', value: 8000, suffix: '', prefix: '₹' },
    { label: 'Higher Secondary Score', value: 95, suffix: '%', prefix: '' },
    { label: 'NPTEL Certification Score', value: 85, suffix: '%', prefix: '' },
    { label: 'Technical Workshops', value: 3, suffix: '', prefix: '' },
  ],
};

export const skillCategories = [
  {
    id: 'languages',
    label: 'Programming Languages',
    skills: [
      { name: 'C', iconKey: 'c', status: 'familiar' },
      { name: 'C++', iconKey: 'cpp', status: 'familiar' },
      { name: 'Java', iconKey: 'java', status: 'familiar' },
      { name: 'Python', iconKey: 'python', status: 'familiar' },
      { name: 'JavaScript', iconKey: 'javascript', status: 'familiar' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend Development',
    skills: [
      { name: 'HTML5', iconKey: 'html5', status: 'familiar' },
      { name: 'CSS3', iconKey: 'css3', status: 'familiar' },
      { name: 'React.js', iconKey: 'react', status: 'learning' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    skills: [
      { name: 'Node.js', iconKey: 'nodejs', status: 'learning' },
      { name: 'Express.js', iconKey: 'express', status: 'learning' },
      { name: 'Spring Boot', iconKey: 'springboot', status: 'familiar' },
      { name: 'REST APIs', iconKey: 'api', status: 'familiar' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    skills: [
      { name: 'MySQL', iconKey: 'mysql', status: 'familiar' },
      { name: 'MongoDB', iconKey: 'mongodb', status: 'learning' },
    ],
  },
  {
    id: 'tools',
    label: 'Developer Tools',
    skills: [
      { name: 'Git', iconKey: 'git', status: 'familiar' },
      { name: 'GitHub', iconKey: 'github', status: 'familiar' },
      { name: 'Docker', iconKey: 'docker', status: 'learning' },
      { name: 'Linux', iconKey: 'linux', status: 'learning' },
      { name: 'Postman', iconKey: 'postman', status: 'familiar' },
      { name: 'VS Code', iconKey: 'vscode', status: 'familiar' },
      { name: 'XAMPP', iconKey: 'xampp', status: 'familiar' },
      { name: 'Nginx', iconKey: 'nginx', status: 'learning' },
    ],
  },
  {
    id: 'fundamentals',
    label: 'CS Fundamentals',
    skills: [
      { name: 'Data Structures & Algorithms', iconKey: 'dsa', status: 'learning' },
      { name: 'Object-Oriented Programming', iconKey: 'oop', status: 'familiar' },
      { name: 'Database Management Systems', iconKey: 'dbms', status: 'familiar' },
      { name: 'Artificial Intelligence', iconKey: 'ai', status: 'learning' },
      { name: 'Machine Learning Fundamentals', iconKey: 'ml', status: 'learning' },
      { name: 'Problem-Solving', iconKey: 'problem', status: 'familiar' },
    ],
  },
];

export const educationTimeline = [
  {
    id: 'sece',
    institution: 'Sri Eshwar College of Engineering',
    degree: 'B.E. Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
    period: '2025–2029',
    location: 'Coimbatore, Tamil Nadu',
    status: 'Currently Pursuing',
    highlights: [
      'Specializing in Artificial Intelligence and Machine Learning',
      'Active participant in technical competitions, workshops, and project presentations',
    ],
  },
  {
    id: 'hsc',
    institution: 'Higher Secondary Education',
    degree: 'Higher Secondary Certificate (HSC)',
    period: 'Completed in 2024',
    location: 'Tamil Nadu, India',
    status: 'Academic Score: 95%',
    highlights: [
      'Graduated with strong academic foundation in Mathematics and Science',
    ],
  },
];

export const projects = [
  {
    id: 'rural-health-clinic',
    title: 'Rural Health Clinic Immunization Management System',
    featured: true,
    shortDescription:
      'A full-stack healthcare management application designed to simplify vaccination records, patient management, vaccine inventory and administrative operations in rural health clinics.',
    fullDescription:
      'A comprehensive full-stack healthcare management application built to modernize and streamline daily clinical workflows in rural health centers. The system centralizes patient registration, immunization tracking, cold-chain vaccine storage, supplier procurement, and financial billing into a unified, reliable platform powered by Spring Boot REST APIs and MySQL.',
    features: [
      'Patient registration and management',
      'Immunization records',
      'Vaccine inventory management',
      'Cold storage management',
      'Supplier management',
      'Purchase order management',
      'Insurance claims',
      'Patient billing',
      'Financial records and reporting',
      'REST APIs and CRUD operations',
    ],
    techStack: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'MySQL',
      'HTML',
      'CSS',
      'JavaScript',
      'Postman',
    ],
    // Add real URLs when available; buttons render only when non-empty
    githubUrl: '',
    liveUrl: '',
    screenshots: [], // Optional: add paths like '/images/rhcims-1.png'
  },
];

export const achievements = [
  {
    id: 'ignitrron-project',
    rank: 'First Prize',
    category: 'Project Presentation',
    event: "IGNITRRON'26",
    institution: 'KPR Institute of Technology',
    prize: '₹5,000',
    description:
      'Recognized for technical innovation, project presentation and collaborative problem-solving.',
    certificateImage: '', // Optional: '/certificates/ignitrron-first.jpg'
  },
  {
    id: 'ignitrron-legacy',
    rank: 'Second Prize',
    category: 'Legacy Code Rescue Challenge',
    event: "IGNITRRON'26",
    institution: 'KPR Institute of Technology',
    prize: '₹3,000',
    description:
      'Demonstrated programming, debugging and logical problem-solving abilities.',
    certificateImage: '', // Optional: '/certificates/ignitrron-second.jpg'
  },
];

export const certifications = [
  {
    id: 'nptel-python',
    title: 'The Joy of Computing Using Python',
    provider: 'NPTEL – IIT Madras',
    duration: '12 weeks',
    score: '85%',
    focus: 'Python programming fundamentals, algorithmic thinking, and problem-solving.',
    image: '', // Optional: '/certificates/nptel-python.jpg'
    verificationUrl: '', // Add real verification URL when available
  },
  {
    id: 'incubation-entrepreneurship',
    title: 'Understanding Incubation and Entrepreneurship',
    provider: 'Issuing Organization (Pending Update)',
    duration: '',
    score: '',
    focus: 'Startup ecosystems, entrepreneurship and innovation',
    image: '',
    verificationUrl: '',
  },
  {
    id: 'design-thinking',
    title: 'Design Thinking Primer',
    provider: 'Issuing Organization (Pending Update)',
    duration: '',
    score: '',
    focus: 'User-centric innovation and creative problem-solving',
    image: '',
    verificationUrl: '',
  },
];

export const workshopsSection = {
  organizer: 'Funobotz',
  count: 3,
  description:
    'Actively participated in hands-on technical workshops, gaining practical exposure to technology, innovation, collaborative learning and engineering problem-solving.',
  workshops: [
    {
      id: 'funobotz-1',
      title: 'Technical Workshop I — Funobotz',
      organizer: 'Funobotz',
      summary:
        'Hands-on session exploring core engineering concepts, rapid prototyping, and collaborative problem-solving.',
      images: [], // Optional: ['/images/workshop-1.jpg']
    },
    {
      id: 'funobotz-2',
      title: 'Technical Workshop II — Funobotz',
      organizer: 'Funobotz',
      summary:
        'Practical technical training focused on applied innovation, teamwork, and structured engineering workflows.',
      images: [],
    },
    {
      id: 'funobotz-3',
      title: 'Technical Workshop III — Funobotz',
      organizer: 'Funobotz',
      summary:
        'Interactive engineering workshop strengthening analytical thinking and real-world implementation skills.',
      images: [],
    },
  ],
};

export const learningRoadmap = [
  {
    id: 'dsa',
    topic: 'Advanced Data Structures and Algorithms',
    status: 'In Progress',
    category: 'Core CS',
  },
  {
    id: 'mern',
    topic: 'MERN Stack Development',
    status: 'Building Projects',
    category: 'Full-Stack',
  },
  {
    id: 'aiml',
    topic: 'Artificial Intelligence and Machine Learning',
    status: 'Active Study',
    category: 'Specialization',
  },
  {
    id: 'docker',
    topic: 'Docker and Containerization',
    status: 'Exploring',
    category: 'DevOps',
  },
  {
    id: 'linux',
    topic: 'Linux and DevOps Fundamentals',
    status: 'Practicing',
    category: 'Infrastructure',
  },
  {
    id: 'backend',
    topic: 'Backend Development',
    status: 'Strengthening',
    category: 'Architecture',
  },
  {
    id: 'nginx',
    topic: 'Nginx',
    status: 'Exploring',
    category: 'Web Servers',
  },
  {
    id: 'system-design',
    topic: 'System Design Fundamentals',
    status: 'Learning',
    category: 'Scalability',
  },
];

export const careerObjective = {
  paragraphs: [
    'My goal is to become a highly skilled software engineer with expertise in full-stack development, artificial intelligence and scalable software systems.',
    'I aspire to work on challenging projects, collaborate with innovative teams and contribute to technological solutions that create meaningful real-world impact. I believe continuous learning, consistency and curiosity are the foundations of professional excellence.',
  ],
};
