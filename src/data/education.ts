import type { Education } from '../types/content'

export const education: Education = {
  institution: 'Worcester Polytechnic Institute',
  shortName: 'WPI',
  degree: 'Bachelor of Science in Computer Science',
  degreeShort: 'B.S. Computer Science',
  minor: 'Financial Technology',
  location: 'Worcester, Massachusetts',
  expectedGraduation: 'May 2027',
  gpa: { value: '3.83', scale: '4.00' },
  credentials: [
    'Presidential Scholarship Recipient',
    "Dean's List — Multiple Academic Terms",
  ],
  journeyTitle: 'My Academic Journey',
  journey: [
    'My interest in computer science began in high school when I took AP Computer Science and became fascinated by the logic behind programming. Having studied Italian for six years, I also found similarities between learning a foreign language and learning to program. Both involve understanding structure, syntax, and different ways of expressing ideas.',
    'I chose Worcester Polytechnic Institute because of its project-based curriculum and strong emphasis on technology. I wanted an education where I could apply what I was learning outside the classroom while building relationships with people who shared similar technical interests.',
    'My decision to pursue a minor in Financial Technology grew out of an interest in personal finance and investing that began at a young age. I wanted to better understand how financial decisions shape businesses and individuals, and how technology can improve the way those decisions are made.',
  ],
  featuredCourses: [
    {
      title: 'Software Engineering',
      paragraphs: [
        'One of my favorite courses at WPI was Software Engineering, where I collaborated with a team to develop a web application for Mass General Brigham. The experience gave me a better understanding of software architecture, collaborative development, and the challenges of building a large application beyond individual programming assignments.',
      ],
      projectLink: {
        label: 'Mass General Brigham project',
        to: '/projects/mass-general-brigham',
      },
    },
    {
      title: 'Introduction to Artificial Intelligence',
      paragraphs: [
        'I was particularly interested in learning about the logic behind artificial intelligence beyond large language models. Exploring intelligent agents, search algorithms, competitive decision-making, and machine learning gave me a deeper understanding of how machines approach problems and make decisions.',
      ],
    },
    {
      title: 'Business Applications of Blockchain',
      paragraphs: [
        'This course introduced me to the business applications of decentralized technologies beyond cryptocurrency. I found it particularly interesting to examine where blockchain can provide meaningful advantages over conventional systems and where traditional approaches remain more practical.',
      ],
    },
  ],
  courseCategories: [
    {
      title: 'Computer Science',
      courses: [
        'Software Engineering',
        'Operating Systems',
        'Database Systems',
        'Computer Networks',
      ],
    },
    {
      title: 'Artificial Intelligence & Machine Learning',
      courses: [
        'Introduction to Artificial Intelligence',
        'Machine Learning',
        'Deep Learning',
      ],
    },
    {
      title: 'Finance & Business',
      courses: [
        'Financial Technology',
        'Fundamentals of Finance',
        'Accounting',
        'Business Applications of Blockchain',
      ],
    },
  ],
  academicProjectsIntro:
    "WPI's project-based curriculum includes two major qualifying projects that allow students to apply their academic knowledge to interdisciplinary research and industry-sponsored problems.",
  academicProjects: [
    {
      program: 'Interactive Qualifying Project (IQP)',
      title: 'Agricultural Robotics & AI Research in Morocco',
      context: 'Research collaboration with Mohammed VI Polytechnic University (UM6P)',
      summary:
        'Collaborated with university researchers and an interdisciplinary team to investigate agricultural challenges faced by small-scale Moroccan farmers. My technical contributions included developing a computer vision model, deploying machine learning on embedded hardware, integrating automated camera tracking, and developing backend functionality for an agricultural monitoring application.',
      thumbnail: {
        src: '/experience/prototype-iqp.png',
        alt: 'AI-powered robotic prototype developed for agricultural monitoring.',
        width: 1260,
        height: 686,
      },
      projectLink: {
        label: 'View Project',
        to: '/projects/agricultural-robotics-ai-research-morocco',
      },
      publicationLink: {
        label: 'Published Research',
        href: 'https://digital.wpi.edu/concern/student_works/6w924h574?locale=en',
      },
    },
    {
      program: 'Major Qualifying Project (MQP)',
      title: 'Agent Architecture Evaluation Framework',
      context: 'Industry-sponsored research with MassMutual',
      summary:
        'Worked with an interdisciplinary team and MassMutual data scientists to develop a framework for evaluating single-agent and multi-agent AI systems. My contributions focused on developing the evaluation platform, researching evaluation methodologies, and implementing metrics for assessing agent behavior.',
    },
  ],
  leadership: [
    {
      organization: 'Alpha Tau Omega',
      role: 'Comptroller & Treasurer',
      paragraphs: [
        "I joined Alpha Tau Omega during my freshman year at WPI and became increasingly involved in the chapter's financial operations. I served as comptroller before transitioning into the treasurer position, taking on greater responsibility for the organization's finances.",
        "As treasurer, I was responsible for overseeing an annual budget exceeding $300,000. These roles gave me practical experience in financial planning, budgeting, accountability, and organizational leadership, allowing me to apply my interest in finance outside the classroom.",
      ],
      highlight: {
        value: '$300,000+',
        label: 'Annual organizational budget overseen',
      },
      progression: 'Member → Comptroller → Treasurer',
    },
    {
      organization: 'WPI Investing Association',
      paragraphs: [
        'Through my involvement in the Investing Association, I pursued my interests in financial markets and investment analysis alongside other students interested in finance.',
      ],
      compact: true,
    },
  ],
  earlyExperience: {
    school: 'Huntington High School',
    location: 'Huntington, New York',
    organization: 'Huntington Robotics — FIRST Robotics Competition Team 5016',
    role: 'Team Captain | Senior Year',
    paragraphs: [
      'I joined Huntington Robotics during my junior year of high school, building upon my existing interest in computer science through hands-on engineering. I became team captain the following year, taking on both technical and organizational responsibilities.',
      'Throughout my time on the team, I contributed to mechanical design, CAD modeling, electrical systems, programming, fundraising, and business operations. Working across these different areas gave me a broad understanding of the engineering process and helped me become a more effective leader.',
      'As captain, I focused on expanding student involvement, securing additional resources, and delegating responsibilities across the team. During my tenure, participation approximately doubled, and I helped raise over $5,000 in new donations.',
      'Robotics reinforced my interest in technology while teaching me the importance of collaboration, adaptability, and understanding how different technical disciplines contribute to a larger system.',
    ],
    highlights: [
      { value: '$5,000+', label: 'New donations raised' },
      { value: '~2×', label: 'Growth in team participation' },
    ],
    skills: [
      'Mechanical Design',
      'CAD Modeling',
      'Programming',
      'Electrical Systems',
      'Fundraising',
      'Team Leadership',
    ],
  },
}