import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { FilterPanel } from './components/FilterPanel';
import { ResumeCard } from './components/ResumeCard';
import { Resume, FilterCriteria } from './types/resume';
import { sampleResumes } from './data/sampleResumes';
import { calculateDaysSinceLastWork, matchesKeywords, sortResumesByWorkStatus } from './utils/resumeParser';

function App() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [filteredResumes, setFilteredResumes] = useState<Resume[]>([]);
  const [selectedResumes, setSelectedResumes] = useState<Set<string>>(new Set());
  const [filterCriteria, setFilterCriteria] = useState<FilterCriteria>({
    keywords: [],
    maxDaysSinceWork: null,
    requiredSkills: [],
  });

  useEffect(() => {
    const processedResumes = sampleResumes.map(resume => {
      const { daysSinceLastWork, isCurrentlyWorking, lastWorkDate } = calculateDaysSinceLastWork(resume.workExperience);
      return {
        ...resume,
        daysSinceLastWork,
        isCurrentlyWorking,
        lastWorkDate,
      };
    });

    const sortedResumes = sortResumesByWorkStatus(processedResumes);
    setResumes(sortedResumes);
    setFilteredResumes(sortedResumes);
  }, []);

  useEffect(() => {
    let filtered = [...resumes];

    if (filterCriteria.keywords.length > 0) {
      filtered = filtered.filter(resume => matchesKeywords(resume, filterCriteria.keywords));
    }

    if (filterCriteria.requiredSkills.length > 0) {
      filtered = filtered.filter(resume =>
        filterCriteria.requiredSkills.every(skill =>
          resume.skills.some(s => s.toLowerCase().includes(skill.toLowerCase()))
        )
      );
    }

    if (filterCriteria.maxDaysSinceWork !== null) {
      filtered = filtered.filter(resume =>
        resume.isCurrentlyWorking || resume.daysSinceLastWork <= filterCriteria.maxDaysSinceWork!
      );
    }

    if (filterCriteria.gender) {
      filtered = filtered.filter(resume => resume.gender === filterCriteria.gender);
    }

    if (filterCriteria.race) {
      filtered = filtered.filter(resume => resume.race === filterCriteria.race);
    }

    setFilteredResumes(sortResumesByWorkStatus(filtered));
  }, [filterCriteria, resumes]);

  const handleToggleSelect = (id: string) => {
    const newSelected = new Set(selectedResumes);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedResumes(newSelected);
  };

  const handleExportSelected = () => {
    const selected = resumes.filter(r => selectedResumes.has(r.id));
    const dataStr = JSON.stringify(selected, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `selected-resumes-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?w=1920')] bg-cover bg-center opacity-10"></div>
      
      <div className="relative z-10">
        <Header selectedCount={selectedResumes.size} onExportSelected={handleExportSelected} />
        
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <FilterPanel
                onFilterChange={setFilterCriteria}
                totalResumes={resumes.length}
                filteredCount={filteredResumes.length}
              />
            </div>
            
            <div className="lg:col-span-3">
              {filteredResumes.length === 0 ? (
                <div className="backdrop-blur-md bg-white/10 rounded-2xl p-12 border border-white/20 shadow-xl text-center">
                  <p className="text-xl text-white/70">No resumes match your criteria</p>
                  <p className="text-sm text-white/50 mt-2">Try adjusting your filters</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredResumes.map(resume => (
                    <ResumeCard
                      key={resume.id}
                      resume={resume}
                      isSelected={selectedResumes.has(resume.id)}
                      onToggleSelect={handleToggleSelect}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
