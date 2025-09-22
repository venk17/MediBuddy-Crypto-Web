import React from 'react';
import { ChevronUp, ChevronDown, ArrowUpDown } from 'lucide-react';
import { SORT_OPTIONS } from '../utils/constants';

const SortControls = ({ sortConfig, onSort }) => {
  const getSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return <ArrowUpDown className="w-4 h-4" />;
    }
    return sortConfig.direction === 'asc' ? 
      <ChevronUp className="w-4 h-4" /> : 
      <ChevronDown className="w-4 h-4" />;
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 overflow-hidden">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-0 divide-x divide-gray-200">
        {SORT_OPTIONS.map((option) => (
          <button
            key={option.key}
            onClick={() => onSort(option.key)}
            className={`px-4 py-3 text-sm font-medium transition-colors hover:bg-gray-50 flex items-center justify-center space-x-2 ${
              sortConfig.key === option.key 
                ? 'bg-blue-50 text-blue-600' 
                : 'text-gray-700'
            }`}
          >
            <span>{option.label}</span>
            {getSortIcon(option.key)}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SortControls;