import React, { useState } from 'react';
import { FilterCriteria } from '../types/resume';
import { Search, Filter, X } from 'lucide-react';

interface FilterPanelProps {
  onFilterChange: (criteria: FilterCriteria) => void;
  totalResumes: number;
  filteredCount: number;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ onFilterChange, totalResumes, filteredCount }) => {
  const [keywords, setKeywords] = useState('');
  const [maxDays, setMaxDays] = useState('');
  const [requiredSkills, setRequiredSkills] = useState('');
  const [gender, setGender] = useState('');
  const [race, setRace] = useState('');

  const handleApplyFilters = () => {
    const criteria: FilterCriteria = {
      keywords: keywords.split(',').map(k => k.trim()).filter(k => k),
      maxDaysSinceWork: maxDays ? parseInt(maxDays) : null,
      requiredSkills: requiredSkills.split(',').map(s => s.trim()).filter(s => s),
      gender: gender || undefined,
      race: race || undefined,
    };
    onFilterChange(criteria);
  };

  const handleClearFilters = () => {
    setKeywords('');
    setMaxDays('');
    setRequiredSkills('');
    setGender('');
    setRace('');
    onFilterChange({
      keywords: [],
      maxDaysSinceWork: null,
      requiredSkills: [],
    });
  };

  return (
    <div className="backdrop-blur-md bg-white/10 rounded-2xl p-6 border border-white/20 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Filter className="w-6 h-6 text-white" />
          <h2 className="text-2xl font-bold text-white">Filters</h2>
        </div>
        <button
          onClick={handleClearFilters}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 hover:bg-white/20 transition-all"
        >
          <X className="w-4 h-4" />
          Clear
        </button>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-white/90 mb-2">
            Keywords (comma-separated)
          </label>
          <input
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="e.g., Python, Machine Learning, Senior"
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white/90 mb-2">
            Required Skills (comma-separated)
          </label>
          <input
            type="text"
            value={requiredSkills}
            onChange={(e) => setRequiredSkills(e.target.value)}
            placeholder="e.g., Python, Java, React"
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white/90 mb-2">
            Max Days Since Last Work
          </label>
          <input
            type="number"
            value={maxDays}
            onChange={(e) => setMaxDays(e.target.value)}
            placeholder="e.g., 180 (6 months)"
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-transparent transition-all"
          />
          <p className="text-xs text-white/60 mt-1">Leave empty to include currently working candidates</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-white/90 mb-2">
            Gender (optional)
          </label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-transparent transition-all"
          >
            <option value="" className="bg-gray-800">All</option>
            <option value="Male" className="bg-gray-800">Male</option>
            <option value="Female" className="bg-gray-800">Female</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-white/90 mb-2">
            Race/Ethnicity (optional)
          </label>
          <select
            value={race}
            onChange={(e) => setRace(e.target.value)}
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-transparent transition-all"
          >
            <option value="" className="bg-gray-800">All</option>
            <option value="Asian" className="bg-gray-800">Asian</option>
            <option value="African American" className="bg-gray-800">African American</option>
            <option value="Hispanic" className="bg-gray-800">Hispanic</option>
            <option value="Caucasian" className="bg-gray-800">Caucasian</option>
            <option value="South Asian" className="bg-gray-800">South Asian</option>
            <option value="Middle Eastern" className="bg-gray-800">Middle Eastern</option>
          </select>
        </div>
      </div>

      <button
        onClick={handleApplyFilters}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500/80 to-purple-500/80 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/20 hover:from-blue-600/80 hover:to-purple-600/80 transition-all shadow-lg hover:shadow-xl"
      >
        <Search className="w-5 h-5" />
        Apply Filters
      </button>

      <div className="mt-6 pt-6 border-t border-white/20">
        <div className="text-center">
          <p className="text-sm text-white/70">
            Showing <span className="font-bold text-white">{filteredCount}</span> of{' '}
            <span className="font-bold text-white">{totalResumes}</span> resumes
          </p>
        </div>
      </div>
    </div>
  );
};
