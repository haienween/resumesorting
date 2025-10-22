export interface WorkExperience {
  company: string;
  position: string;
  startDate: string;
  endDate: string | null;
  description: string;
}

export interface Resume {
  id: string;
  name: string;
  email: string;
  phone: string;
  skills: string[];
  workExperience: WorkExperience[];
  education: string;
  summary: string;
  gender?: string;
  race?: string;
  lastWorkDate: string | null;
  daysSinceLastWork: number;
  isCurrentlyWorking: boolean;
}

export interface FilterCriteria {
  keywords: string[];
  maxDaysSinceWork: number | null;
  requiredSkills: string[];
  gender?: string;
  race?: string;
}
