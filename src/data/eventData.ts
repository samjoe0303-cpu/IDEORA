export const REGISTRATION_URL = 'https://forms.gle/87vCjy2wrz7MXPuw6';

export interface InnovationTrack {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  examples: string[];
  accentName: 'lime' | 'orange' | 'coral' | 'violet' | 'yellow' | 'magenta';
  accentHex: string;
  bgTint: string;
  textOnAccent: string;
  iconName:
    | 'Sprout'
    | 'Sun'
    | 'HeartPulse'
    | 'Cpu'
    | 'ShieldCheck'
    | 'FlaskConical';
}

export interface ChallengeStage {
  stageNumber: string;
  title: string;
  mode: string;
  dateLabel: string;
  summary: string;
  highlights: string[];
  accentHex: string;
  accentSoft: string;
}

export interface TimelineMilestone {
  id: string;
  date: string;
  dayNote?: string;
  title: string;
  description: string;
  badge: string;
  accentHex: string;
  isHighlight?: boolean;
}

export interface AwardItem {
  id: string;
  title: string;
  category: 'main' | 'special';
  subtitle: string;
  accentHex: string;
  badgeText: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  accentHex: string;
  iconName: 'Lightbulb' | 'Cpu' | 'Users' | 'Award' | 'Compass' | 'Sparkles';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CoordinatorContact {
  id: string;
  name: string;
  role: string;
  phoneDisplay: string;
  phoneHref: string;
  accentHex: string;
}

export const EVENT_META = {
  brandName: 'IDEORA',
  year: '2027',
  fullTitle: 'IDEORA 2027',
  subtitle: 'Innovation Challenge for Class XI & XII Students',
  hostInstitution: 'SSM Institute of Engineering and Technology',
  hostShort: 'SSMIET, Dindigul',
  location: 'Dindigul, Tamil Nadu',
  registrationUrl: REGISTRATION_URL,
  registrationFee: 'Free Registration',
  eligibilitySummary: 'Class XI & XII Students · All Streams & Boards',
  teamSummary: '3 Students (Same School) + 1 Teacher Mentor',
  deadlineDisplay: '9 January 2027',
};

export const HERO_HIGHLIGHTS = [
  { label: 'Eligibility', value: 'Class XI & XII (All Streams & Boards)', accent: '#B7EB34', darkText: true },
  { label: 'Team Structure', value: '3 Students + 1 Teacher Mentor', accent: '#FACC15', darkText: true },
  { label: 'Registration', value: 'Free · Closes 9 Jan 2027', accent: '#FF5A4E', darkText: false },
];

export const ABOUT_CONTENT = {
  eyebrow: 'About IDEORA 2027',
  headline: 'Where school curiosity transforms into real-world engineering impact.',
  lead:
    'Hosted by SSM Institute of Engineering and Technology (SSMIET), Dindigul, IDEORA 2027 is an inter-school innovation challenge inviting Class XI and XII students across all streams and boards to identify meaningful challenges and build practical solutions.',
  body:
    'Guided by a teacher mentor from their own school, teams progress from an initial idea submission to an online presentation and an on-campus Open Day prototype demonstration at SSMIET—gaining hands-on exposure through free emerging-technology boot camps along the way.',
  pillars: [
    {
      title: 'Open to All Streams & Boards',
      detail: 'Students from Science, Commerce, Humanities, and Vocational streams across State, CBSE, ICSE, and other boards can participate.',
      accent: '#6D28D9',
    },
    {
      title: 'Idea to Prototype Journey',
      detail: 'Start with a clear concept in Stage 1, pitch online in Stage 2, and demonstrate your working prototype on campus in Stage 3.',
      accent: '#FF7A1A',
    },
    {
      title: 'Mentored School Teams',
      detail: 'Every three-student team collaborates with one teacher mentor from the same school for structured academic and technical guidance.',
      accent: '#DB2777',
    },
  ],
};

export const INNOVATION_TRACKS: InnovationTrack[] = [
  {
    id: 'smart-agriculture',
    number: '01',
    title: 'Smart Agriculture and Water',
    tagline: 'Precision farming, irrigation & conservation',
    description:
      'Solutions that empower farmers, improve crop resilience, reduce post-harvest waste, and conserve or purify water resources.',
    examples: ['Soil & crop health sensing', 'Automated drip irrigation', 'Rainwater & greywater reuse'],
    accentName: 'lime',
    accentHex: '#B7EB34',
    bgTint: '#F4FBE0',
    textOnAccent: '#1B1325',
    iconName: 'Sprout',
  },
  {
    id: 'clean-energy',
    number: '02',
    title: 'Clean Energy and Environment',
    tagline: 'Renewables, waste reduction & climate action',
    description:
      'Ideas focused on clean power generation, energy efficiency, sustainable materials, and eco-friendly waste management.',
    examples: ['Low-cost solar utilities', 'Plastic & organic waste recovery', 'Campus energy optimization'],
    accentName: 'orange',
    accentHex: '#FF7A1A',
    bgTint: '#FFF1E5',
    textOnAccent: '#1B1325',
    iconName: 'Sun',
  },
  {
    id: 'health-hygiene',
    number: '03',
    title: 'Health, Hygiene and Assistive Technology',
    tagline: 'Well-being, sanitation & inclusive devices',
    description:
      'Practical innovations that improve community health, everyday hygiene, early screening, or accessibility for persons with disabilities.',
    examples: ['Assistive mobility & learning aids', 'Affordable hygiene tools', 'Community health monitoring'],
    accentName: 'coral',
    accentHex: '#FF5A4E',
    bgTint: '#FFECEB',
    textOnAccent: '#FFFFFF',
    iconName: 'HeartPulse',
  },
  {
    id: 'ai-digital',
    number: '04',
    title: 'AI, Apps and Digital Solutions',
    tagline: 'Software, automation & smart digital tools',
    description:
      'Intelligent applications, educational platforms, and digital workflows designed to solve everyday academic, civic, or community bottlenecks.',
    examples: ['Student learning assistants', 'Local language digital tools', 'Smart school & civic apps'],
    accentName: 'violet',
    accentHex: '#6D28D9',
    bgTint: '#F2EBFF',
    textOnAccent: '#FFFFFF',
    iconName: 'Cpu',
  },
  {
    id: 'safety-mobility',
    number: '05',
    title: 'Safety and Smart Mobility',
    tagline: 'Safer roads, transport & emergency response',
    description:
      'Concepts enhancing road safety, pedestrian protection, women and child safety, disaster preparedness, and efficient local transit.',
    examples: ['Accident alert systems', 'School zone safety tools', 'Smart traffic & transit aids'],
    accentName: 'yellow',
    accentHex: '#FACC15',
    bgTint: '#FEF9DB',
    textOnAccent: '#1B1325',
    iconName: 'ShieldCheck',
  },
  {
    id: 'science-society',
    number: '06',
    title: 'Science for Society',
    tagline: 'Everyday science solving grassroots challenges',
    description:
      'Applied physics, chemistry, biology, and interdisciplinary scientific ideas addressing real challenges in rural and urban communities.',
    examples: ['Low-cost water quality testing', 'Rural livelihood innovations', 'Science-driven civic tools'],
    accentName: 'magenta',
    accentHex: '#DB2777',
    bgTint: '#FCE8F3',
    textOnAccent: '#FFFFFF',
    iconName: 'FlaskConical',
  },
];

export const ELIGIBILITY_CARDS = [
  {
    id: 'grade',
    eyebrow: 'Who Can Apply',
    value: 'Class XI & XII',
    detail: 'Open to students from all academic streams and all recognized school boards.',
    accentHex: '#6D28D9',
    textOnAccent: '#FFFFFF',
  },
  {
    id: 'team-size',
    eyebrow: 'Team Composition',
    value: '3 Students',
    detail: 'Each team must consist of 3 students studying in the same school.',
    accentHex: '#FF7A1A',
    textOnAccent: '#1B1325',
  },
  {
    id: 'mentor',
    eyebrow: 'Faculty Guidance',
    value: '1 Teacher Mentor',
    detail: 'Every team must be accompanied and guided by one teacher mentor from their school.',
    accentHex: '#DB2777',
    textOnAccent: '#FFFFFF',
  },
  {
    id: 'fee',
    eyebrow: 'Entry Fee',
    value: '100% Free',
    detail: 'There is no registration fee to participate in IDEORA 2027 or its boot camps.',
    accentHex: '#B7EB34',
    textOnAccent: '#1B1325',
  },
];

export const CHALLENGE_STAGES: ChallengeStage[] = [
  {
    stageNumber: 'STAGE 01',
    title: 'Online Registration & Idea Submission',
    mode: 'Online Submission',
    dateLabel: 'Last Date: 9 January 2027',
    summary:
      'Form a 3-student team with your teacher mentor, select one of the six innovation tracks, and submit your problem statement and proposed idea online via the official registration form.',
    highlights: [
      'Register free through the official Google Form',
      'Select your primary Innovation Track (1 to 6)',
      'Shortlisted teams announced on 11 January 2027',
    ],
    accentHex: '#6D28D9',
    accentSoft: '#F2EBFF',
  },
  {
    stageNumber: 'STAGE 02',
    title: 'Online Idea Presentation',
    mode: 'Virtual Pitch',
    dateLabel: '30 January 2027',
    summary:
      'Shortlisted teams present their solution design, feasibility, and societal relevance online before an evaluation panel.',
    highlights: [
      'Structured online presentation by student teams',
      'Expert feedback to refine prototypes for the finale',
      'Finalist announcement on 10 February 2027',
    ],
    accentHex: '#FF7A1A',
    accentSoft: '#FFF1E5',
  },
  {
    stageNumber: 'STAGE 03',
    title: 'Open Day & Offline Prototype Demonstration',
    mode: 'On-Campus at SSMIET',
    dateLabel: '17 April 2027 (Saturday)',
    summary:
      'Finalist teams visit SSMIET, Dindigul for the grand Open Day to demonstrate their working prototypes in person before judges, educators, and peers.',
    highlights: [
      'Live offline prototype exhibition at SSMIET campus',
      'Evaluation for Main Awards & Special Awards',
      'Certificates & celebration of student innovation',
    ],
    accentHex: '#FF5A4E',
    accentSoft: '#FFECEB',
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'deadline',
    date: '9 Jan 2027',
    title: 'Registration & Idea Submission',
    description: 'Last date for teams (3 students + 1 teacher mentor) to complete free online registration and Stage 1 idea submission.',
    badge: 'Stage 1 Last Date',
    accentHex: '#FF5A4E',
    isHighlight: true,
  },
  {
    id: 'shortlist',
    date: '11 Jan 2027',
    title: 'Shortlisted Teams Announcement',
    description: 'Teams selected from Stage 1 idea submissions are announced for the online presentation round.',
    badge: 'Announcement',
    accentHex: '#6D28D9',
  },
  {
    id: 'stage-2',
    date: '30 Jan 2027',
    title: 'Online Presentation',
    description: 'Shortlisted teams pitch their concepts online to the evaluation panel in Stage 2.',
    badge: 'Stage 2',
    accentHex: '#FF7A1A',
  },
  {
    id: 'finalists',
    date: '10 Feb 2027',
    title: 'Finalist Announcement',
    description: 'Top finalist teams advancing to the on-campus prototype showcase at SSMIET are announced.',
    badge: 'Announcement',
    accentHex: '#DB2777',
  },
  {
    id: 'stage-3',
    date: '17 Apr 2027',
    dayNote: 'Saturday',
    title: 'Open Day + Prototype Demonstration',
    description: 'Finalist teams demonstrate their prototypes in person at SSM Institute of Engineering and Technology (SSMIET), Dindigul.',
    badge: 'Stage 3 · Grand Finale',
    accentHex: '#B7EB34',
    isHighlight: true,
  },
];

export const MAIN_AWARDS: AwardItem[] = [
  {
    id: 'winner',
    title: 'Winner',
    category: 'main',
    subtitle: 'Top overall innovation prototype demonstrating strong impact, originality, and execution.',
    accentHex: '#FACC15',
    badgeText: '1st Place',
  },
  {
    id: 'first-runner-up',
    title: 'First Runner-up',
    category: 'main',
    subtitle: 'Recognized for outstanding technical merit and practical problem-solving.',
    accentHex: '#FF7A1A',
    badgeText: '2nd Place',
  },
  {
    id: 'second-runner-up',
    title: 'Second Runner-up',
    category: 'main',
    subtitle: 'Honored for creative engineering approach and strong prototype demonstration.',
    accentHex: '#6D28D9',
    badgeText: '3rd Place',
  },
  {
    id: 'consolation',
    title: 'Consolation',
    category: 'main',
    subtitle: 'Encouragement awards celebrating promising finalist ideas and dedicated team effort.',
    accentHex: '#FF5A4E',
    badgeText: 'Merit',
  },
];

export const SPECIAL_AWARDS: AwardItem[] = [
  {
    id: 'rural-innovator',
    title: 'Best Rural Innovator',
    category: 'special',
    subtitle: 'Celebrating impactful solutions built for rural communities or emerging from rural school innovators.',
    accentHex: '#B7EB34',
    badgeText: 'Special Award',
  },
  {
    id: 'girls-team',
    title: "Best Girl's Team",
    category: 'special',
    subtitle: 'Recognizing exceptional leadership, creativity, and engineering excellence by an all-girls team.',
    accentHex: '#DB2777',
    badgeText: 'Special Award',
  },
  {
    id: 'teacher-mentor',
    title: 'Best Teacher Mentor',
    category: 'special',
    subtitle: 'Honoring the teacher mentor who inspires, guides, and champions student innovation.',
    accentHex: '#6D28D9',
    badgeText: 'Mentor Honor',
  },
];

export const AWARD_EXTRAS = [
  {
    title: 'Certificates for Winners & Participants',
    detail: 'Official recognition certificates awarded to winners as well as participating students and mentors.',
    accent: '#FACC15',
  },
  {
    title: 'Free Boot Camps on Emerging Technologies',
    detail: 'Skill-building sessions introducing students to modern tools and emerging tech concepts at zero cost.',
    accent: '#B7EB34',
  },
];

export const WHY_PARTICIPATE: BenefitItem[] = [
  {
    id: 'solve-real',
    title: 'Tackle Real-World Problems',
    description: 'Move beyond textbook exercises to design solutions across agriculture, clean energy, healthcare, AI, mobility, and science.',
    accentHex: '#FF5A4E',
    iconName: 'Lightbulb',
  },
  {
    id: 'bootcamps',
    title: 'Free Emerging-Tech Boot Camps',
    description: 'Gain practical exposure through complimentary boot camps on emerging technologies designed for school innovators.',
    accentHex: '#B7EB34',
    iconName: 'Cpu',
  },
  {
    id: 'teamwork',
    title: 'Teacher-Mentored Collaboration',
    description: 'Work in a focused 3-student team backed by a teacher mentor from your own school.',
    accentHex: '#6D28D9',
    iconName: 'Users',
  },
  {
    id: 'campus-expo',
    title: 'Showcase at SSMIET Open Day',
    description: 'Finalists experience an engineering campus atmosphere and demonstrate prototypes live on 17 April 2027.',
    accentHex: '#FF7A1A',
    iconName: 'Compass',
  },
  {
    id: 'recognition',
    title: 'Certificates & Special Honors',
    description: 'Earn certificates for winners and participants, plus main podium titles and special category recognitions.',
    accentHex: '#FACC15',
    iconName: 'Award',
  },
  {
    id: 'zero-cost',
    title: 'Completely Free Entry',
    description: 'No registration fee—removing financial barriers so every motivated Class XI & XII student can apply.',
    accentHex: '#DB2777',
    iconName: 'Sparkles',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'who-eligible',
    question: 'Who is eligible to participate in IDEORA 2027?',
    answer:
      'Students currently studying in Class XI and Class XII from any academic stream (Science, Commerce, Humanities, Vocational) and any recognized education board are eligible to participate.',
  },
  {
    id: 'team-rules',
    question: 'What is the required team size and mentor rule?',
    answer:
      'Each team must consist of 3 students from the same school, accompanied by 1 teacher mentor from that school.',
  },
  {
    id: 'registration-fee',
    question: 'Is there any registration fee?',
    answer:
      'No. Registration for IDEORA 2027 is completely free, and participating teams also gain access to Free Boot Camps on Emerging Technologies.',
  },
  {
    id: 'how-to-register',
    question: 'How do we register and submit our Stage 1 idea?',
    answer:
      'Click any "Register Now" or "Register Here" button on this website to open the official Google Form and complete your team registration and Stage 1 idea submission on or before 9 January 2027.',
  },
  {
    id: 'stage-2-format',
    question: 'How will Stage 2 be conducted?',
    answer:
      'Teams shortlisted on 11 January 2027 will participate in Stage 2—an Online Idea Presentation held on 30 January 2027. Teams will pitch their ideas virtually before the evaluation panel.',
  },
  {
    id: 'stage-3-format',
    question: 'Where and when is the Stage 3 prototype demonstration?',
    answer:
      'Finalists announced on 10 February 2027 will be invited to Stage 3: Open Day and offline prototype demonstration at SSM Institute of Engineering and Technology (SSMIET), Dindigul on Saturday, 17 April 2027.',
  },
  {
    id: 'certificates',
    question: 'Do participants receive certificates?',
    answer:
      'Yes. Official certificates are provided for both winners and participants, alongside Main Awards and Special Awards including Best Rural Innovator, Best Girl\'s Team, and Best Teacher Mentor.',
  },
];

export const COORDINATORS: CoordinatorContact[] = [
  {
    id: 'dr-janani',
    name: 'Dr. R. Janani',
    role: 'Faculty Coordinator · IDEORA 2027',
    phoneDisplay: '99946 06901',
    phoneHref: 'tel:+919994606901',
    accentHex: '#6D28D9',
  },
  {
    id: 'mr-senthil',
    name: 'Mr. R. Senthil Kumar',
    role: 'Faculty Coordinator · IDEORA 2027',
    phoneDisplay: '95971 56522',
    phoneHref: 'tel:+919597156522',
    accentHex: '#FF5A4E',
  },
];

export const STUDENT_COORDINATORS_GROUP = {
  heading: 'Student Coordinators',
  departmentYear: 'II YEAR – CSE',
  members: [
    {
      id: 'samson-joseph',
      name: 'P. Samson Joseph',
      phoneDisplay: '8667221671',
      phoneHref: 'tel:+918667221671',
      accentHex: '#6D28D9',
    },
    {
      id: 'subasan',
      name: 'S. Subasan',
      phoneDisplay: '90437 39443',
      phoneHref: 'tel:+919043739443',
      accentHex: '#FF7A1A',
    },
    {
      id: 'vaanadhi-kaarthihaa',
      name: 'M. Vaanadhi Kaarthihaa',
      phoneDisplay: '96007 56413',
      phoneHref: 'tel:+919600756413',
      accentHex: '#DB2777',
    },
    {
      id: 'thanuja',
      name: 'V. Thanuja',
      phoneDisplay: '+91 88700 54473',
      phoneHref: 'tel:+918870054473',
      accentHex: '#FF5A4E',
    },
  ],
};
