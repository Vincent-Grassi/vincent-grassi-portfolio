import { todo, type Project } from '../types/content'

/**
 * PLACEHOLDER DATA — replace each entry with a real project.
 * The first three entries are shown as "Selected projects" on the homepage; every entry
 * gets a tile on /projects and a detail page at /projects/:slug.
 * To add a project, append an entry here — no new components needed.
 * Optional fields (technologies, overview, implementation, features, video, screenshots,
 * github, preview.image) render only when provided.
 */
export const projects: readonly Project[] = [
  {
    slug: 'agricultural-robotics-ai-research-morocco',
    title: 'Agricultural Robotics & AI Research in Morocco',
    shortTitle: 'Agricultural Robotics & AI Research',
    cardSubtitle: 'International Research Project in Morocco',
    summary:
      'Developed an AI-powered robotic prototype for agricultural monitoring in collaboration with researchers at Mohammed VI Polytechnic University in Morocco. Integrated computer vision, embedded machine learning, automated camera tracking, and a full-stack monitoring application.',
    subtitle: 'Interactive Qualifying Project (IQP)',
    category: 'AI, Robotics & Full-Stack Development',
    year: todo('Year'),
    context:
      'Worcester Polytechnic Institute & Mohammed VI Polytechnic University (UM6P)',
    schedule: [
      { label: 'Research Preparation', dates: 'January 10 – March 6' },
      { label: 'On-Site Research in Morocco', dates: 'March 14 – May 5' },
    ],
    technologies: [
      'Python',
      'YOLOv8',
      'PyTorch',
      'OpenCV',
      'Roboflow',
      'Ultralytics',
      'Raspberry Pi 5',
      'Linux',
      'Prisma',
      'JavaScript',
      'REST APIs',
      'Computer Vision',
      'Embedded AI',
      'Robotics',
    ],
    featuredTechnologies: ['Python', 'YOLOv8', 'Raspberry Pi', 'OpenCV', 'Roboflow'],
    overview:
      "As part of WPI's Interactive Qualifying Project, I traveled to Morocco to collaborate with an interdisciplinary research team and researchers from Mohammed VI Polytechnic University (UM6P). Our objective was to investigate how artificial intelligence and robotics could address agricultural challenges faced by small-scale Moroccan farmers.\n\nThrough agricultural research and conversations with local farmers, we narrowed our focus to rodent detection and monitoring. We developed a robotic prototype capable of identifying rodents through computer vision and automatically adjusting its camera orientation to track their movements. A supporting web application demonstrated how recorded observations could be stored and reviewed.\n\nMy primary contributions involved computer vision, machine learning, embedded computing, backend development, and system integration.",
    screenshots: [
      {
        src: '/experience/prototype-iqp.png',
        alt: 'Robotic prototype with a camera mount and electronics on a work surface in a research lab.',
        caption: 'AI-powered robotic prototype developed for agricultural monitoring.',
        width: 1260,
        height: 686,
      },
    ],
    sections: [
      {
        title: 'Agricultural Research & Fieldwork',
        paragraphs: [
          'Before traveling to Morocco, our team spent approximately two months researching agricultural practices, emerging technologies, and potential applications of robotics.',
          'Our initial research explored adaptive bird deterrence, but discussions with agricultural stakeholders helped redirect the project toward rodent monitoring. Throughout development, we considered component costs, local availability, maintenance requirements, and the accessibility of the technology to small-scale farmers.',
          'Working directly with agricultural stakeholders helped us establish technical requirements around practical needs rather than relying solely on assumptions about how the technology might be used.',
        ],
        imageGallery: {
          images: [
            {
              src: '/experience/farmer-1-iqp.jpg',
              alt: 'Conversation with a local farmer in a rural agricultural setting in Morocco.',
              width: 1024,
              height: 768,
            },
            {
              src: '/experience/farmer-2-iqp.JPG',
              alt: 'Field visit with agricultural stakeholders among crops and farmland in Morocco.',
              width: 1600,
              height: 1204,
            },
          ],
          caption: 'Agricultural fieldwork and conversations with local farmers in Morocco.',
        },
      },
      {
        title: 'Computer Vision & Machine Learning',
        paragraphs: [
          'I trained a custom YOLOv8 object detection model to identify rodents, using Roboflow to manage annotated datasets and pretrained YOLOv8 Nano weights through transfer learning.',
          'Using Python, OpenCV, and Ultralytics, I developed software for real-time detection and tracking. The system processed bounding-box coordinates, confidence scores, and tracking identifiers to determine the position and movement of detected animals.',
          'The lightweight model was selected with embedded hardware constraints in mind, allowing inference to run locally without relying on cloud-based processing.',
        ],
      },
      {
        title: 'Embedded Computing & Robotics',
        paragraphs: [
          "I deployed the trained model on a Raspberry Pi 5 and integrated it with the robotic prototype's camera and motor-control system.",
          'Detection coordinates were used to inform physical camera movements, allowing the robot to automatically adjust its camera orientation and follow detected animals. This involved working with camera interfaces, servo motors, GPIO, and serial communication.',
          'I also developed modular Python components for camera capture, object detection, model training, and system execution, while troubleshooting the integration between software and physical hardware.',
        ],
        figuresAside: true,
        figures: [
          {
            src: '/experience/Circuit.webp',
            alt: 'Close-up of a small computer, motor driver board, and ribbon cables assembled for the robotic prototype.',
            caption: 'Electronic components and circuitry used in the robotic prototype.',
            width: 1400,
            height: 1050,
          },
        ],
        flowDiagram: {
          entry: 'Camera',
          hub: 'Raspberry Pi 5 running YOLOv8',
          branches: [
            { via: 'Motor Control', target: 'Automated Camera Tracking' },
            { via: 'Backend REST API', target: 'Agricultural Monitoring Application' },
          ],
        },
      },
      {
        title: 'Agricultural Monitoring Application',
        paragraphs: [
          'To extend the functionality of the robotic prototype beyond real-time detection, our team developed a web application for reviewing recorded observations.',
          'My contributions focused primarily on backend development and system integration, with additional frontend work. I developed REST API functionality for receiving detection records and video uploads, implemented database operations using Prisma, and connected recorded media and tracking information to the application.',
          'The application demonstrated how observations collected by the robot could be retained and reviewed by farmers and researchers.',
        ],
      },
      {
        title: 'Testing & Findings',
        paragraphs: [
          'We evaluated the prototype under different conditions, including nighttime infrared imagery, varying detection distances, and the presence of other animals.',
          'Although the system demonstrated the potential of embedded computer vision for agricultural monitoring, testing revealed limitations. Detection effectiveness decreased beyond approximately five meters, and other animals were occasionally misclassified as rodents.',
          'Further field testing and improvements to the training dataset would be necessary before the system could be reliably deployed in agricultural environments.',
        ],
      },
      {
        title: 'International Collaboration',
        paragraphs: [
          'Working in Morocco gave me the opportunity to collaborate with university researchers, agricultural stakeholders, and students from different academic disciplines.',
          'The project required us to balance technical development with economic feasibility and the practical challenges of introducing new technologies into resource-constrained environments. It also gave me experience adapting technical solutions based on stakeholder feedback and local requirements.',
        ],
      },
    ],
    publication: {
      href: 'https://digital.wpi.edu/concern/student_works/6w924h574?locale=en',
      label: 'View Published Research & Source Code',
      summary:
        'The complete research report, supplementary materials, and source code are available through WPI\'s digital research repository.',
    },
    preview: {
      image: '/experience/prototype-iqp.png',
      alt: 'AI-powered robotic prototype developed for agricultural monitoring.',
    },
  },
  {
    slug: 'mass-general-brigham',
    title: 'Mass General Brigham',
    summary:
      'A full-stack hospital navigation and operations management platform featuring graph-based pathfinding, dynamic service requests, real-time communication, and administrative tools.',
    category: 'Full-Stack Software Engineering',
    year: 'Spring 2025',
    role: 'Scrum Master & Back-end Engineer',
    context: 'WPI Software Engineering (CS 3733)',
    github: 'https://github.com/Vincent-Grassi/mass-general-brigham-web-app',
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'Auth0',
      'Socket.IO',
      'Docker',
      'AWS',
    ],
    featuredTechnologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma'],
    overview:
      'Developed as part of WPI’s Software Engineering course, this team project addresses hospital navigation and operational management for Brigham and Women’s Hospital. The application serves both hospital visitors and staff, combining interactive hospital maps, departmental directories, employee management, configurable service requests, and real-time communication within a single platform.',
    contributionsIntro:
      'As Scrum Master and Back-end Engineer, I contributed extensively to the application’s backend architecture, service request system, authentication infrastructure, and frontend development.',
    contributions: [
      {
        label: 'Backend Architecture',
        text: 'Designed and developed components of the Express.js backend, REST API structure, and PostgreSQL database integration using Prisma.',
      },
      {
        label: 'Service Request Management',
        text: 'Developed functionality for creating, assigning, prioritizing, and tracking hospital service requests, including configurable forms.',
      },
      {
        label: 'Authentication',
        text: 'Contributed to Auth0 integration, JWT verification, and protected application routes.',
      },
      {
        label: 'Frontend Development',
        text: 'Developed React and TypeScript components supporting hospital operations and administrative workflows.',
      },
      {
        label: 'Scrum Leadership',
        text: 'Coordinated the team’s Agile development process, sprint planning, task management, and collaboration.',
      },
    ],
    features: [
      'Interactive indoor and outdoor hospital navigation.',
      'Graph-based pathfinding using Dijkstra’s algorithm, BFS, and DFS through the Strategy design pattern.',
      'Administrative map editor for modifying navigation nodes and edges.',
      'Dynamic service request forms and employee assignment workflows.',
      'Real-time messaging and notifications using Socket.IO.',
      'Hospital directories and employee management.',
      'Operational analytics and reporting dashboards.',
      'Authentication and protected administrative functionality.',
    ],
    featuresNote:
      'These are features of the team application. My individual contributions are listed above; I was not directly responsible for mapping or pathfinding development.',
    architecture: [
      'The application uses a PERN stack within a modular monorepo managed through Turborepo and Yarn Workspaces. The React frontend communicates with an Express backend through REST APIs and Socket.IO. PostgreSQL provides persistent storage through Prisma ORM, while Auth0 supports authentication.',
      'The repository also includes Docker containerization, NGINX reverse proxy configuration, AWS ECR and ECS deployment scripts, and Vitest unit tests.',
    ],
    // Screenshots/video to come: set `preview.image` and/or add `screenshots` / `video`.
    preview: {},
  },
  {
    slug: 'facing-the-future',
    title: 'Facing the Future',
    summary:
      'An interactive educational platform exploring facial recognition technology through real-time computer vision, biometric privacy, and civic engagement.',
    category: 'Computer Vision / Web Development',
    year: todo('Year'),
    github: 'https://github.com/Vincent-Grassi/facial-recognition-web-app',
    technologies: [
      'React',
      'TypeScript',
      'MediaPipe',
      'WebAssembly',
      'Tailwind CSS',
      'REST APIs',
    ],
    overview:
      'Facing the Future explores the technical capabilities and societal implications of facial recognition technology. The application combines real-time facial analysis with research on privacy, algorithmic bias, surveillance, and public policy. All facial analysis is performed locally within the browser without uploading or storing biometric data.',
    implementation: [
      'Real-time facial landmark detection using Google MediaPipe.',
      'Client-side machine learning inference using WebAssembly.',
      'Canvas-based facial landmark visualization.',
      'Head pose estimation using facial transformation matrices.',
      'Facial expression analysis using blendshape scores.',
      'OpenStates and Nominatim API integration for elected representative lookup and personalized advocacy letters.',
      'Interactive educational quiz and research-based content.',
      'Automated deployment using GitHub Actions.',
    ],
    video: {
      src: '/videos/FacingTheFuture.mp4',
      title: 'Facing the Future: application demonstration and research presentation',
    },
    // Screenshot to come: set `image` (and `alt`), e.g. image: '/projects/facing-the-future.png'.
    preview: {},
  },
  {
    slug: 'riptide-reader',
    title: 'RipTide Reader',
    subtitle: 'Deep Learning for Rip Current Detection',
    summary:
      'Computer vision model for detecting rip currents in beach imagery using transfer learning and experimental optimization of YOLO.',
    category: 'Deep Learning / Computer Vision',
    year: todo('Year'),
    context: 'WPI — CS4343 Deep Learning Final Project',
    projectType: 'Academic team project',
    github: 'https://github.com/satluri43/CS4343-RipCurrents-RipTideReader',
    technologies: ['Python', 'PyTorch', 'YOLO', 'OpenCV', 'scikit-learn', 'Matplotlib'],
    overview:
      'RipTide Reader investigates the application of deep learning to rip current detection in coastal imagery. Our team fine-tuned a pretrained YOLO26n-OBB model to identify and localize rip currents using oriented bounding boxes. We evaluated the effects of optimizer selection and data augmentation on detection performance, convergence, and generalization.',
    sections: [
      {
        title: 'Dataset and Preprocessing',
        paragraphs: [
          'The project used the RipAID v2.0.0 dataset, originally containing 6,789 images from beach cameras, smartphones, and aerial imagery. After removing ambiguous and sediment-related annotations, the dataset was reduced to 3,942 images, including 2,860 positive examples and 1,082 negative examples. A stratified 70/15/15 split was used for training, validation, and testing.',
        ],
        figures: [
          {
            src: '/projects/riptide-reader/labeled-example.webp',
            alt: 'Beach-camera photograph under an overcast sky with two oriented bounding boxes, one blue and one orange, marking labeled rip currents in the surf zone.',
            caption:
              'Ground-truth oriented bounding boxes on a training image (labels, not model predictions). Image from RipAID v2.0.0 (CC BY 4.0); figure from the project notebook.',
            width: 636,
            height: 482,
          },
        ],
        note: 'Dataset: RipAID v2.0.0, licensed under CC BY 4.0.',
      },
    ],
    implementationTitle: 'Technical Approach',
    implementation: [
      'Fine-tuned a pretrained YOLO26n-OBB object detection model with approximately 2.45 million parameters.',
      'Designed four controlled experiments comparing Adam and SGD, each with and without data augmentation.',
      'Trained each configuration for 25 epochs using 640 × 640 images on an NVIDIA Tesla T4 GPU.',
      'Evaluated model performance using precision, recall, mAP@0.5, and mAP@0.5:0.95.',
      'Analyzed learning curves, convergence, and detection failures across different lighting conditions and rip-current sizes.',
    ],
    results: {
      metrics: [
        { value: '3,942', label: 'processed images' },
        { value: '4', label: 'experimental configurations' },
        { value: '87.8%', label: 'best mAP@0.5' },
        { value: '86.3%', label: 'precision of the highest-mAP model' },
      ],
      summary:
        'The SGD model with augmentation achieved the highest mean average precision on the 592-image held-out test set. Data augmentation improved performance for both optimizers, while SGD reached the target validation mAP in fewer epochs.',
      table: {
        caption: 'Test-set results for the four experimental configurations.',
        columns: ['Configuration', 'Precision', 'Recall', 'mAP@0.5', 'mAP@0.5:0.95'],
        rows: [
          ['Adam', '77.5%', '71.5%', '77.2%', '39.5%'],
          ['Adam + Augmentation', '85.7%', '80.0%', '85.0%', '49.1%'],
          ['SGD', '83.3%', '74.3%', '82.5%', '45.0%'],
          ['SGD + Augmentation', '86.3%', '78.8%', '87.8%', '52.0%'],
        ],
        highlightRow: 3,
      },
      figures: [
        {
          src: '/projects/riptide-reader/test-metrics.png',
          alt: 'Grouped bar chart of test-set precision, recall, mAP@0.5 and mAP@0.5:0.95 for Adam and SGD, each with and without augmentation. SGD with augmentation has the highest mAP@0.5.',
          caption:
            'Test-set metrics by configuration. Figure from the project notebook.',
          width: 990,
          height: 390,
        },
        {
          src: '/projects/riptide-reader/learning-curves.png',
          alt: 'Three line plots over 25 epochs comparing the four configurations: training box loss, validation box loss, and validation mAP@0.5. The augmented configurations finish with lower validation loss and higher validation mAP@0.5.',
          caption:
            'Training loss, validation loss, and validation mAP@0.5 over 25 epochs. Figure from the project notebook.',
          width: 1400,
          height: 365,
        },
        {
          src: '/projects/riptide-reader/false-negatives.webp',
          alt: 'Grid of six beach photographs with green ground-truth boxes and a few red predicted boxes, showing rip currents the model missed.',
          caption:
            'Missed rip currents (false negatives) on test images: green boxes are ground truth, red boxes are model predictions. Images from RipAID v2.0.0 (CC BY 4.0); figure from the project notebook.',
          width: 1400,
          height: 761,
        },
      ],
    },
    limitations:
      'Each experimental configuration was trained once. Additional testing across unseen beaches and environmental conditions would be necessary before any real-world deployment.',
    // Homepage card: a small wave icon stands in until a preview image exists.
    preview: { icon: 'waves' },
  },
  {
    slug: 'featured-project-two',
    title: todo('Project title'),
    summary: todo('One or two sentences describing the project and its outcome.'),
    category: todo('Category'),
    year: todo('Year'),
    overview: todo('Project overview — what it is, why it exists, and your role.'),
    preview: { kind: 'series' },
  },
  {
    slug: 'featured-project-three',
    title: todo('Project title'),
    summary: todo('One or two sentences describing the project and its outcome.'),
    category: todo('Category'),
    year: todo('Year'),
    overview: todo('Project overview — what it is, why it exists, and your role.'),
    preview: { kind: 'layers' },
  },
]

export const featuredProjects = projects.slice(0, 3)
