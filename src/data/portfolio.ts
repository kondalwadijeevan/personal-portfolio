// Single source of truth. Every fact below comes from Jeevan's resume (G1_CV.pdf).

export const profile = {
  name: 'Kondalwadi Jeevan',
  first: 'JEEVAN',
  title: 'Data Science & Machine Learning Student',
  roles: ['Software Developer', 'Data Analyst', 'Machine Learning'],
  tagline: 'Java • Python • Machine Learning • Deep Learning',
  originalLabel: 'A JEEVAN ORIGINAL',
  intro:
    'B.Tech CSE (Data Science) student who builds deep-learning systems that read images, from retinal scans to bird photos. Looking for an entry-level Software Developer, Data Analyst or Machine Learning role.',
  summary:
    'Computer Science and Engineering (Data Science) student with a strong foundation in Java, Python, Data Structures and Algorithms, Object-Oriented Programming, SQL, Machine Learning, Deep Learning and web technologies. Hands-on experience developing image classification and deep learning projects using Python, CNN, ResNet50, TensorFlow, Keras, NumPy and image preprocessing techniques.',
  email: 'kkondalwadijeevan@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jeevankondalwadi',
  github: 'https://github.com/kondalwadijeevan',
  leetcode: 'https://leetcode.com/u/Jeevan_79/',
  location: 'Nizamabad, Telangana, India',
  resume: '/assets/Kondalwadi_Jeevan_Resume.pdf',
  resumeFile: 'Kondalwadi_Jeevan_Resume.pdf',
  languages: ['English', 'Telugu', 'Hindi'],
};

export type Project = {
  id: string;
  title: string;
  short: string;
  tagline: string;
  teamSize: number;
  description: string;
  highlights: string[];
  stack: string[];
  github?: string;
  hue: number;
  featured?: boolean;
  stat?: { value: string; label: string };
};

export const projects: Project[] = [
  {
    id: 'dr',
    title: 'Lesion-Based Diabetic Retinopathy Detection',
    short: 'Diabetic Retinopathy Detection',
    tagline: 'A hybrid deep-learning model that reads retinal images.',
    teamSize: 3,
    description:
      'A deep-learning system that detects and classifies retinal diseases from fundus images using the RFMID dataset. CNN and ResNet50 models with Adam optimization handle feature extraction and classification.',
    highlights: [
      'Detects and classifies retinal diseases from fundus images (RFMID dataset).',
      'Implemented CNN and ResNet50 models with Adam optimization for feature extraction and classification.',
      'Used rotation, shearing and flipping augmentation to handle class imbalance.',
      'Hybrid model reached up to 95% accuracy.',
      'Prediction and performance visualisation through a Python Tkinter GUI.',
    ],
    stack: ['Python', 'CNN', 'ResNet50', 'TensorFlow', 'Keras'],
    github: 'https://github.com/kondalwadijeevan/Diabetic-Retinopathy-detection',
    hue: 352,
    featured: true,
    stat: { value: '95%', label: 'Accuracy (up to)' },
  },
  {
    id: 'aves',
    title: 'Aves Recognition',
    short: 'Aves Recognition',
    tagline: 'Teaching a model to tell bird species apart from photos.',
    teamSize: 3,
    description:
      'A bird (Aves) recognition system that identifies bird species from images using image classification techniques. The project focuses on processing bird images and training a machine learning / deep learning model to recognise different bird categories.',
    highlights: [
      'Identifies bird species from images using image classification.',
      'Processes bird images and trains a model to recognise different bird categories.',
      'Built with CNNs in TensorFlow / Keras, with NumPy for array work.',
    ],
    stack: ['Python', 'Machine Learning', 'Image Processing', 'CNN', 'TensorFlow / Keras', 'NumPy'],
    hue: 205,
  },
];

export type SkillCategory = { id: string; genre: string; blurb: string; items: string[] };

export const skillCategories: SkillCategory[] = [
  { id: 'prog', genre: 'Programming', blurb: 'The languages I think in.', items: ['Java', 'Python'] },
  {
    id: 'web',
    genre: 'Web Technologies',
    blurb: 'Pages, styles and servers.',
    items: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Bootstrap'],
  },
  { id: 'db', genre: 'Databases', blurb: 'Where the data lives.', items: ['MongoDB', 'MySQL', 'DBMS'] },
  {
    id: 'cs',
    genre: 'CS Fundamentals',
    blurb: 'The foundations under everything.',
    items: ['Data Structures & Algorithms', 'Operating Systems', 'OOP', 'Computer Networks'],
  },
  {
    id: 'ai',
    genre: 'AI / Machine Learning',
    blurb: 'Models that learn from data.',
    items: ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'CNN', 'ResNet50', 'TensorFlow', 'Keras', 'NumPy'],
  },
  { id: 'cloud', genre: 'Cloud & Big Data', blurb: 'From industrial training.', items: ['Amazon Web Services (AWS)', 'Big Data', 'Data Science Foundation'] },
  { id: 'office', genre: 'MS Office', blurb: 'Everyday tools.', items: ['Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint'] },
];

// Where a skill shows up, only where the resume supports it.
export const skillEvidence: Record<string, string> = {
  Python: 'Both ML projects and the NSIC industrial training; Cisco Python certification.',
  CNN: 'Diabetic Retinopathy Detection and Aves Recognition.',
  ResNet50: 'Hybrid model in Diabetic Retinopathy Detection.',
  TensorFlow: 'Diabetic Retinopathy Detection; Aves Recognition (TensorFlow / Keras).',
  Keras: 'Diabetic Retinopathy Detection; Aves Recognition (TensorFlow / Keras).',
  NumPy: 'Aves Recognition.',
  'Machine Learning': 'Aves Recognition and Diabetic Retinopathy Detection.',
  'Deep Learning': 'Diabetic Retinopathy Detection (CNN + ResNet50).',
  'Amazon Web Services (AWS)': 'Diploma Industrial Training, NSIC Technical Services Centre.',
  'Big Data': 'Diploma Industrial Training, NSIC Technical Services Centre.',
  'Data Science Foundation': 'Diploma Industrial Training, NSIC Technical Services Centre.',
};

export type Episode = { title: string; meta: string; body: string; badge?: string };
export type Season = { id: string; label: string; title: string; period: string; episodes: Episode[] };

export const seasons: Season[] = [
  {
    id: 's1',
    label: 'Season 1',
    title: 'The Foundation',
    period: '2021',
    episodes: [
      {
        title: 'SSC',
        meta: 'Vivekananda High School, Bodhan, Nizamabad • 2021',
        body: 'Completed SSC with 100%.',
        badge: '100%',
      },
    ],
  },
  {
    id: 's2',
    label: 'Season 2',
    title: 'The Diploma',
    period: '2023 – 2024',
    episodes: [
      {
        title: 'Diploma in CSE',
        meta: 'TKR College of Engineering and Technology, LB Nagar • 2024',
        body: 'Diploma in Computer Science and Engineering, finished with 94%.',
        badge: '94%',
      },
      {
        title: 'Diploma Industrial Training',
        meta: 'NSIC Technical Services Centre, Hyderabad • Jun 2023 – Nov 2023',
        body: 'Structured training covering Amazon Web Services (AWS), Big Data, Python and Data Science Foundation. Built foundational knowledge of cloud computing, big data, Python programming and data science through assigned modules.',
      },
    ],
  },
  {
    id: 's3',
    label: 'Season 3',
    title: 'The Degree',
    period: '2024 – Present',
    episodes: [
      {
        title: 'B.Tech — CSE (Data Science)',
        meta: 'CMR College of Engineering and Technology, Kandlakoya • 2024 – Present',
        body: 'Currently studying Computer Science and Engineering with a Data Science specialisation, with a CGPA of 8.5.',
        badge: 'CGPA 8.5',
      },
    ],
  },
];

export const achievements = [
  {
    title: "State Street's Vidya Chetana Scholarship",
    kind: 'Award & Scholarship',
    body: 'Recipient of the Vidya Chetana Scholarship.',
  },
  { title: '100% in SSC', kind: 'Academic', body: 'Vivekananda High School, Bodhan • 2021' },
  { title: '94% in Diploma', kind: 'Academic', body: 'Diploma in CSE, TKR College of Engineering and Technology • 2024' },
  { title: 'CGPA 8.5', kind: 'Academic', body: 'B.Tech CSE (Data Science), CMR College of Engineering and Technology' },
];

export const certifications = [
  { title: 'Python Certification', issuer: 'CISCO Network Academy' },
  { title: 'Data Analytics', issuer: 'CISCO Network Academy' },
  { title: 'GEN AI NASSCOM', issuer: 'Skill Development Program, SFJ' },
  { title: 'Networking Basics', issuer: 'CISCO Network Academy' },
  { title: 'Introduction to Data Science', issuer: 'CISCO Network Academy' },
];

export const strengths = [
  'Strong problem-solving and debugging skills',
  'Quick learner with hands-on project experience',
  'Team player with leadership qualities',
  'Ability to adapt to new technologies and development environments',
  'Strong analytical and logical thinking',
];
export const softSkills = ['Problem Solving', 'Communication', 'Teamwork', 'Time Management'];
export const interests = ['Coding & Problem Solving', 'Exploring AI & Emerging Technologies', 'Gaming', 'Cricket', 'Personal Development'];

export type ViewerId = 'recruiter' | 'developer' | 'ml';
export type SectionId = 'about' | 'journey' | 'projects' | 'skills' | 'achievements';

export const viewerProfiles: { id: ViewerId; label: string; blurb: string; hue: number; order: SectionId[] }[] = [
  { id: 'recruiter', label: 'Recruiter', blurb: 'Story first', hue: 352, order: ['about', 'journey', 'projects', 'skills', 'achievements'] },
  { id: 'developer', label: 'Developer', blurb: 'Projects & stack', hue: 205, order: ['projects', 'skills', 'about', 'journey', 'achievements'] },
  { id: 'ml', label: 'Data Scientist', blurb: 'Models & results', hue: 150, order: ['projects', 'skills', 'achievements', 'about', 'journey'] },
];

export const sectionMeta: Record<SectionId, { nav: string; id: string }> = {
  about: { nav: 'About', id: 'about' },
  journey: { nav: 'Education', id: 'journey' },
  projects: { nav: 'Projects', id: 'projects' },
  skills: { nav: 'Skills', id: 'skills' },
  achievements: { nav: 'Certifications', id: 'achievements' },
};

export const introSlides = [
  { kicker: 'Now Playing', title: 'Kondalwadi Jeevan', body: 'B.Tech CSE (Data Science) • Nizamabad, India' },
  { kicker: 'Season 3', title: 'CGPA 8.5', body: 'CMR College of Engineering and Technology, 2024 – Present' },
  { kicker: 'Originals', title: 'Up to 95% accuracy', body: 'Hybrid CNN + ResNet50 diabetic retinopathy detection' },
  { kicker: 'Genres', title: 'Java • Python • ML', body: 'Deep learning with TensorFlow, Keras and NumPy' },
  { kicker: 'Next Episode', title: 'Open to work', body: 'Entry-level Software Developer, Data Analyst or Machine Learning roles' },
];
