import React from 'react';
import { Resume } from '../types/resume';
import { Briefcase, Mail, Phone, Calendar, CheckCircle, XCircle } from 'lucide-react';

interface ResumeCardProps {
  resume: Resume;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
}

export const ResumeCard: React.FC<ResumeCardProps> = ({ resume, isSelected, onToggleSelect }) => {
  const formatDaysSinceWork = (days: number, isWorking: boolean) => {
    if (isWorking) return 'Currently Working';
    if (days < 30) return `${days} days ago`;
    if (days < 365) return `${Math.floor(days / 30)} months ago`;
    return `${Math.floor(days / 365)} years ago`;
  };

  return (
    <div
      className={`relative backdrop-blur-md bg-white/10 rounded-2xl p-6 border transition-all duration-300 hover:shadow-xl hover:scale-[1.02] cursor-pointer ${
        isSelected
          ? 'border-blue-400/60 shadow-lg shadow-blue-500/20'
          : 'border-white/20 shadow-lg'
      }`}
      onClick={() => onToggleSelect(resume.id)}
    >
      <div className="absolute top-4 right-4">
        {isSelected ? (
          <CheckCircle className="w-6 h-6 text-blue-400" />
        ) : (
          <div className="w-6 h-6 rounded-full border-2 border-white/30" />
        )}
      </div>

      <div className="flex items-start gap-4 mb-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400/30 to-purple-400/30 flex items-center justify-center text-2xl font-bold text-white backdrop-blur-sm border border-white/20">
          {resume.name.charAt(0)}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white mb-1">{resume.name}</h3>
          <div className="flex items-center gap-2 text-sm text-white/70 mb-1">
            <Mail className="w-4 h-4" />
            {resume.email}
          </div>
          <div className="flex items-center gap-2 text-sm text-white/70">
            <Phone className="w-4 h-4" />
            {resume.phone}
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Briefcase className="w-4 h-4 text-white/70" />
          <span className="text-sm font-medium text-white">
            {resume.workExperience[0]?.position || 'N/A'}
          </span>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-4 h-4 text-white/70" />
          <span className={`text-sm font-medium ${resume.isCurrentlyWorking ? 'text-green-400' : 'text-orange-400'}`}>
            {formatDaysSinceWork(resume.daysSinceLastWork, resume.isCurrentlyWorking)}
          </span>
        </div>
      </div>

      <p className="text-sm text-white/80 mb-4 line-clamp-2">{resume.summary}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {resume.skills.slice(0, 5).map((skill, index) => (
          <span
            key={index}
            className="px-3 py-1 text-xs font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
          >
            {skill}
          </span>
        ))}
        {resume.skills.length > 5 && (
          <span className="px-3 py-1 text-xs font-medium text-white/70 bg-white/5 backdrop-blur-sm rounded-full border border-white/10">
            +{resume.skills.length - 5} more
          </span>
        )}
      </div>

      <div className="text-xs text-white/60">
        {resume.education}
      </div>
    </div>
  );
};
