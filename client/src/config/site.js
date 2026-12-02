export const site = {
  name: 'Md. Shahriar Chy Shajid',
  githubUsername: 'Mr-Shajid',

    // Profile photo 
  photoFile: '/profile.jpg',
  photoAvailable: true, // change to true once the file is in place

  // Your public LinkedIn profile address. Leave empty to show the photo without a link.
  linkedinUrl: 'https://www.linkedin.com/in/shahriar-shajid-b511ab255/',

  // Status line in the hero. Edit it so it is true for you, or set it to '' to hide it.
  availability: 'Open to junior full-stack and SQA roles',

  // Technologies shown under the hero buttons (keep only what you can back up)
  heroStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Postman'],

  // Hero text 
  eyebrow: 'CSE Graduate',
  headline: 'Software Quality Assurance & Full-Stack Developer',
  intro:
    'I build web applications with a focus on clean implementation, practical problem-solving, and software quality.',

  // Résumé settings
  resumeFile: '/Md-Shahriar-Chy-Shajid-CV.pdf',
  resumeAvailable: true,

  // About section 
  aboutParagraphs: [
    'I am a Computer Science and Engineering graduate with an interest in building software that works reliably.',
    'I enjoy full-stack development, from designing the interface to building the API and database behind it. I am also interested in software quality assurance, because I like finding problems early and making sure features behave the way they should.',
    'I learn by building projects, reading error messages carefully, and improving things step by step. My goal is to start my career as an SQA or full-stack developer and keep growing from there.',
  ],
  aboutFacts: [
    { label: 'Education', value: 'B.Sc. in Computer Science and Engineering (CSE)', institution: 'American International University-Bangladesh' },
    { label: 'Focus', value: 'Full-stack development, software quality assurance' },
    { label: 'Main stack', value: 'MongoDB, Express, React, Node.js' },
    { label: 'Looking for', value: 'full-stack web developer roles' },
  ],

  // Skills section
  skillCategories: [
    {
      title: 'Frontend development',
      items: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'],
    },
    {
      title: 'Backend development',
      items: ['Node.js', 'Express.js', 'NestJS'],
    },
    {
      title: 'Databases',
      items: ['MongoDB', 'Mongoose', 'PostgreSQL', 'TypeORM'],
    },
    {
      title: 'API development and testing',
      items: ['REST APIs', 'Postman'],
    },
    {
      title: 'Development tools',
      items: ['Git', 'GitHub'],
    },
    {
      title: 'Software quality assurance',
      items: ['SDLC Methodologies', 'Software Testing Fundamentals'],
    },
  ],

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
}

export const githubUrl = `https://github.com/${site.githubUsername}`