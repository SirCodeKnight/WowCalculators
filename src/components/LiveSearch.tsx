import React, { useState, useEffect, useRef } from 'react';
import calculatorsData from '../data/calculators.json';

export default function LiveSearch() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Filter only published calculators
  const publishedCalculators = calculatorsData.filter(c => c.status === 'published');

  const filtered = query.length > 0 
    ? publishedCalculators.filter(c => c.title.toLowerCase().includes(query.toLowerCase()))
    : [];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [wrapperRef]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setIsOpen(true);
  };

  return (
    <div ref={wrapperRef} className="relative w-full sm:w-[350px]">
      <input 
        type="text" 
        value={query}
        onChange={handleInputChange}
        onFocus={() => setIsOpen(true)}
        placeholder="Search calculators..." 
        className="w-full p-3 border border-gray-400 rounded-lg shadow-inner focus:outline-none focus:ring-2 focus:ring-[#36669c] text-lg" 
      />
      
      {isOpen && filtered.length > 0 && (
        <ul className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl max-h-80 overflow-y-auto">
          {filtered.map(calc => (
            <li key={calc.id} className="border-b border-gray-100 last:border-b-0">
              <a 
                href={`/${calc.id}/`} 
                className="block px-4 py-3 hover:bg-blue-50 text-gray-800 font-medium transition-colors"
              >
                {calc.title}
              </a>
            </li>
          ))}
        </ul>
      )}
      
      {isOpen && query.length > 0 && filtered.length === 0 && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl p-4 text-gray-500 text-center">
          No calculators found for "{query}"
        </div>
      )}
    </div>
  );
}
