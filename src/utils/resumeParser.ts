import { Resume, WorkExperience } from '../types/resume';

export const calculateDaysSinceLastWork = (workExperience: WorkExperience[]): { daysSinceLastWork: number; isCurrentlyWorking: boolean; lastWorkDate: string | null } => {
  if (!workExperience || workExperience.length === 0) {
    return { daysSinceLastWork: Infinity, isCurrentlyWorking: false, lastWorkDate: null };
  }

  const sortedExperience = [...workExperience].sort((a, b) => {
    const dateA = a.endDate ? new Date(a.endDate) : new Date();
    const dateB = b.endDate ? new Date(b.endDate) : new Date();
    return dateB.getTime() - dateA.getTime();
  });

  const mostRecentJob = sortedExperience[0];
  
  if (!mostRecentJob.endDate) {
    return { daysSinceLastWork: 0, isCurrentlyWorking: true, lastWorkDate: null };
  }

  const lastWorkDate = new Date(mostRecentJob.endDate);
  const today = new Date();
  const diffTime = Math.abs(today.getTime() - lastWorkDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return { daysSinceLastWork: diffDays, isCurrentlyWorking: false, lastWorkDate: mostRecentJob.endDate };
};

export const matchesKeywords = (resume: Resume, keywords: string[]): boolean => {
  if (keywords.length === 0) return true;

  const searchableText = `
    ${resume.name}
    ${resume.email}
    ${resume.skills.join(' ')}
    ${resume.summary}
    ${resume.education}
    ${resume.workExperience.map(exp => `${exp.company} ${exp.position} ${exp.description}`).join(' ')}
    ${resume.gender || ''}
    ${resume.race || ''}
  `.toLowerCase();

  return keywords.every(keyword => searchableText.includes(keyword.toLowerCase()));
};

export const sortResumesByWorkStatus = (resumes: Resume[]): Resume[] => {
  return [...resumes].sort((a, b) => {
    if (a.isCurrentlyWorking && !b.isCurrentlyWorking) return -1;
    if (!a.isCurrentlyWorking && b.isCurrentlyWorking) return 1;
    return a.daysSinceLastWork - b.daysSinceLastWork;
  });
};
