import { Resume } from '../types/resume';

export const sampleResumes: Resume[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    email: 'sarah.chen@email.com',
    phone: '+1 (555) 123-4567',
    skills: ['Python', 'Java', 'React', 'Machine Learning', 'TensorFlow', 'AWS'],
    workExperience: [
      {
        company: 'Tech Innovations Inc',
        position: 'Senior Software Engineer',
        startDate: '2021-03-15',
        endDate: null,
        description: 'Leading AI/ML projects and mentoring junior developers'
      },
      {
        company: 'DataCorp Solutions',
        position: 'Software Engineer',
        startDate: '2018-06-01',
        endDate: '2021-03-01',
        description: 'Developed data processing pipelines using Python and Java'
      }
    ],
    education: 'MS Computer Science, Stanford University',
    summary: 'Experienced software engineer specializing in AI and machine learning with 6+ years of industry experience',
    gender: 'Female',
    race: 'Asian',
    lastWorkDate: null,
    daysSinceLastWork: 0,
    isCurrentlyWorking: true
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    email: 'marcus.j@email.com',
    phone: '+1 (555) 234-5678',
    skills: ['JavaScript', 'TypeScript', 'Node.js', 'React', 'MongoDB', 'Docker'],
    workExperience: [
      {
        company: 'WebDev Studios',
        position: 'Full Stack Developer',
        startDate: '2020-01-10',
        endDate: null,
        description: 'Building scalable web applications using modern JavaScript frameworks'
      }
    ],
    education: 'BS Software Engineering, MIT',
    summary: 'Full-stack developer passionate about creating user-friendly web applications',
    gender: 'Male',
    race: 'African American',
    lastWorkDate: null,
    daysSinceLastWork: 0,
    isCurrentlyWorking: true
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.r@email.com',
    phone: '+1 (555) 345-6789',
    skills: ['Python', 'Django', 'PostgreSQL', 'Redis', 'Kubernetes', 'CI/CD'],
    workExperience: [
      {
        company: 'CloudScale Systems',
        position: 'Backend Engineer',
        startDate: '2019-08-20',
        endDate: '2024-10-30',
        description: 'Designed and implemented microservices architecture'
      },
      {
        company: 'StartupXYZ',
        position: 'Junior Developer',
        startDate: '2017-05-15',
        endDate: '2019-08-01',
        description: 'Contributed to backend development and API design'
      }
    ],
    education: 'BS Computer Science, UC Berkeley',
    summary: 'Backend specialist with expertise in distributed systems and cloud infrastructure',
    gender: 'Female',
    race: 'Hispanic',
    lastWorkDate: '2024-10-30',
    daysSinceLastWork: 60,
    isCurrentlyWorking: false
  },
  {
    id: '4',
    name: 'David Kim',
    email: 'david.kim@email.com',
    phone: '+1 (555) 456-7890',
    skills: ['Java', 'Spring Boot', 'Microservices', 'MySQL', 'RabbitMQ', 'Jenkins'],
    workExperience: [
      {
        company: 'Enterprise Solutions Ltd',
        position: 'Java Developer',
        startDate: '2016-03-01',
        endDate: '2023-12-15',
        description: 'Developed enterprise-level applications using Java and Spring'
      }
    ],
    education: 'MS Information Systems, Carnegie Mellon',
    summary: 'Experienced Java developer with strong background in enterprise applications',
    gender: 'Male',
    race: 'Asian',
    lastWorkDate: '2023-12-15',
    daysSinceLastWork: 380,
    isCurrentlyWorking: false
  },
  {
    id: '5',
    name: 'Aisha Patel',
    email: 'aisha.patel@email.com',
    phone: '+1 (555) 567-8901',
    skills: ['React', 'Vue.js', 'CSS', 'HTML', 'JavaScript', 'Figma', 'UI/UX'],
    workExperience: [
      {
        company: 'Design First Agency',
        position: 'Frontend Developer',
        startDate: '2022-06-01',
        endDate: null,
        description: 'Creating beautiful and responsive user interfaces'
      }
    ],
    education: 'BS Digital Media, NYU',
    summary: 'Frontend developer with a keen eye for design and user experience',
    gender: 'Female',
    race: 'South Asian',
    lastWorkDate: null,
    daysSinceLastWork: 0,
    isCurrentlyWorking: true
  },
  {
    id: '6',
    name: 'James Wilson',
    email: 'james.w@email.com',
    phone: '+1 (555) 678-9012',
    skills: ['C++', 'Python', 'Computer Vision', 'OpenCV', 'CUDA', 'Linux'],
    workExperience: [
      {
        company: 'Robotics Innovations',
        position: 'Computer Vision Engineer',
        startDate: '2018-09-10',
        endDate: '2024-06-30',
        description: 'Developed computer vision algorithms for autonomous systems'
      }
    ],
    education: 'PhD Computer Vision, Georgia Tech',
    summary: 'Computer vision specialist with expertise in real-time image processing',
    gender: 'Male',
    race: 'Caucasian',
    lastWorkDate: '2024-06-30',
    daysSinceLastWork: 180,
    isCurrentlyWorking: false
  },
  {
    id: '7',
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+1 (555) 789-0123',
    skills: ['Python', 'Data Science', 'Pandas', 'NumPy', 'Scikit-learn', 'Tableau'],
    workExperience: [
      {
        company: 'Analytics Pro',
        position: 'Data Scientist',
        startDate: '2021-02-15',
        endDate: null,
        description: 'Building predictive models and data visualization dashboards'
      }
    ],
    education: 'MS Data Science, Columbia University',
    summary: 'Data scientist passionate about extracting insights from complex datasets',
    gender: 'Female',
    race: 'South Asian',
    lastWorkDate: null,
    daysSinceLastWork: 0,
    isCurrentlyWorking: true
  },
  {
    id: '8',
    name: 'Robert Martinez',
    email: 'robert.m@email.com',
    phone: '+1 (555) 890-1234',
    skills: ['Go', 'Rust', 'Distributed Systems', 'gRPC', 'Kafka', 'Elasticsearch'],
    workExperience: [
      {
        company: 'High Performance Systems',
        position: 'Systems Engineer',
        startDate: '2019-04-01',
        endDate: '2024-08-15',
        description: 'Built high-throughput distributed systems'
      }
    ],
    education: 'BS Computer Engineering, Caltech',
    summary: 'Systems engineer focused on performance and scalability',
    gender: 'Male',
    race: 'Hispanic',
    lastWorkDate: '2024-08-15',
    daysSinceLastWork: 135,
    isCurrentlyWorking: false
  },
  {
    id: '9',
    name: 'Lisa Thompson',
    email: 'lisa.t@email.com',
    phone: '+1 (555) 901-2345',
    skills: ['Java', 'Python', 'Android', 'Kotlin', 'Firebase', 'REST APIs'],
    workExperience: [
      {
        company: 'Mobile First Inc',
        position: 'Mobile Developer',
        startDate: '2020-07-20',
        endDate: null,
        description: 'Developing native Android applications'
      }
    ],
    education: 'BS Computer Science, University of Washington',
    summary: 'Mobile developer specializing in Android app development',
    gender: 'Female',
    race: 'Caucasian',
    lastWorkDate: null,
    daysSinceLastWork: 0,
    isCurrentlyWorking: true
  },
  {
    id: '10',
    name: 'Ahmed Hassan',
    email: 'ahmed.h@email.com',
    phone: '+1 (555) 012-3456',
    skills: ['PHP', 'Laravel', 'MySQL', 'Vue.js', 'Redis', 'Linux'],
    workExperience: [
      {
        company: 'E-commerce Solutions',
        position: 'Backend Developer',
        startDate: '2017-11-01',
        endDate: '2023-09-30',
        description: 'Built and maintained e-commerce platforms'
      }
    ],
    education: 'BS Information Technology, University of Texas',
    summary: 'Backend developer with extensive e-commerce experience',
    gender: 'Male',
    race: 'Middle Eastern',
    lastWorkDate: '2023-09-30',
    daysSinceLastWork: 455,
    isCurrentlyWorking: false
  }
];
