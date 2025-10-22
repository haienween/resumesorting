import React from 'react';
import { FileText, Download } from 'lucide-react';

interface HeaderProps {
  selectedCount: number;
  onExportSelected: () => void;
}

export const Header: React.FC<HeaderProps> = ({ selectedCount, onExportSelected }) => {
  return (
    <header className="backdrop-blur-md bg-white/10 border-b border-white/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400/30 to-purple-400/30 flex items-center justify-center backdrop-blur-sm border border-white/20">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">AI Resume Screening</h1>
              <p className="text-sm text-white/70">Efficient candidate filtering and selection</p>
            </div>
          </div>
          
          {selectedCount > 0 && (
            <button
              onClick={onExportSelected}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500/80 to-emerald-500/80 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/20 hover:from-green-600/80 hover:to-emerald-600/80 transition-all shadow-lg hover:shadow-xl"
            >
              <Download className="w-5 h-5" />
              Export {selectedCount} Selected
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
