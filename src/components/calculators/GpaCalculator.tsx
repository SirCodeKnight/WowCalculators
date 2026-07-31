import React, { useState, useEffect } from 'react';
import { GraduationCap, Plus, Trash2, BookOpen } from 'lucide-react';

interface Course {
  id: string;
  name: string;
  grade: string;
  credits: string;
}

const GRADE_POINTS: Record<string, number> = {
  'A+': 4.3, 'A': 4.0, 'A-': 3.7,
  'B+': 3.3, 'B': 3.0, 'B-': 2.7,
  'C+': 2.3, 'C': 2.0, 'C-': 1.7,
  'D+': 1.3, 'D': 1.0, 'D-': 0.7,
  'F': 0.0
};

export default function GpaCalculator() {
  const [courses, setCourses] = useState<Course[]>([
    { id: '1', name: 'Course 1', grade: 'A', credits: '3' },
    { id: '2', name: 'Course 2', grade: 'B', credits: '3' },
    { id: '3', name: 'Course 3', grade: 'A-', credits: '4' },
    { id: '4', name: 'Course 4', grade: 'C+', credits: '3' },
  ]);

  // For cumulative mode
  const [priorGpa, setPriorGpa] = useState<string>('');
  const [priorCredits, setPriorCredits] = useState<string>('');

  const [semesterGpa, setSemesterGpa] = useState<number>(0);
  const [cumulativeGpa, setCumulativeGpa] = useState<number | null>(null);
  const [totalSemesterCredits, setTotalSemesterCredits] = useState<number>(0);

  useEffect(() => {
    calculateGpa();
  }, [courses, priorGpa, priorCredits]);

  const addCourse = () => {
    setCourses([...courses, { id: Math.random().toString(), name: `Course ${courses.length + 1}`, grade: 'A', credits: '3' }]);
  };

  const removeCourse = (id: string) => {
    if (courses.length > 1) {
      setCourses(courses.filter(c => c.id !== id));
    }
  };

  const updateCourse = (id: string, field: keyof Course, value: string) => {
    setCourses(courses.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const calculateGpa = () => {
    let semPoints = 0;
    let semCredits = 0;

    courses.forEach(c => {
      const credits = parseFloat(c.credits) || 0;
      const points = GRADE_POINTS[c.grade] || 0;
      
      if (credits > 0) {
        semPoints += (points * credits);
        semCredits += credits;
      }
    });

    const sGpa = semCredits > 0 ? semPoints / semCredits : 0;
    setSemesterGpa(sGpa);
    setTotalSemesterCredits(semCredits);

    const pGpa = parseFloat(priorGpa);
    const pCredits = parseFloat(priorCredits);

    if (pGpa >= 0 && pCredits > 0) {
      const priorPoints = pGpa * pCredits;
      const totalPoints = priorPoints + semPoints;
      const totalCredits = pCredits + semCredits;
      setCumulativeGpa(totalPoints / totalCredits);
    } else {
      setCumulativeGpa(null);
    }
  };

  const getGradeColor = (gpa: number) => {
    if (gpa >= 3.5) return 'text-emerald-500';
    if (gpa >= 2.5) return 'text-yellow-500';
    if (gpa >= 1.5) return 'text-orange-500';
    return 'text-rose-500';
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Courses */}
        <div className="lg:col-span-8 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6 border-b pb-4">
            <BookOpen className="w-6 h-6 text-indigo-600" /> Current Semester Courses
          </h2>

          <div className="space-y-4">
            {courses.map((course, index) => (
              <div key={course.id} className="flex flex-col sm:flex-row items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100 relative group transition-all hover:shadow-md">
                
                <div className="w-full sm:flex-1">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Course Name</label>
                  <input 
                    type="text" 
                    className="block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 font-medium" 
                    value={course.name} 
                    onChange={(e) => updateCourse(course.id, 'name', e.target.value)} 
                    placeholder="e.g. Biology 101"
                  />
                </div>
                
                <div className="w-full sm:w-24">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Credits</label>
                  <input 
                    type="number" 
                    min="1" max="10"
                    className="block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 font-bold text-center" 
                    value={course.credits} 
                    onChange={(e) => updateCourse(course.id, 'credits', e.target.value)} 
                  />
                </div>

                <div className="w-full sm:w-24">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Grade</label>
                  <select 
                    className="block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 font-bold text-center bg-white cursor-pointer"
                    value={course.grade}
                    onChange={(e) => updateCourse(course.id, 'grade', e.target.value)}
                  >
                    {Object.keys(GRADE_POINTS).map(g => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>

                <button 
                  onClick={() => removeCourse(course.id)}
                  className="w-full sm:w-auto p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors flex justify-center mt-4 sm:mt-5"
                  title="Remove Course"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>

          <button 
            onClick={addCourse}
            className="mt-6 w-full py-4 border-2 border-dashed border-gray-300 rounded-2xl text-gray-500 font-bold hover:bg-gray-50 hover:border-indigo-400 hover:text-indigo-600 transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" /> Add Another Course
          </button>
        </div>

        {/* Right Side: Results & Cumulative */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-gray-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden text-center">
            <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
              <GraduationCap className="w-48 h-48" />
            </div>
            <div className="relative z-10">
              <p className="text-gray-400 font-bold uppercase tracking-wider text-xs mb-2">Semester GPA</p>
              <div className={`text-6xl font-extrabold tracking-tight mb-2 ${getGradeColor(semesterGpa)}`}>
                {semesterGpa.toFixed(2)}
              </div>
              <p className="text-gray-300 font-medium text-sm">Based on {totalSemesterCredits} Credits</p>
            </div>
          </div>

          <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100">
            <h3 className="font-bold text-indigo-900 flex items-center gap-2 mb-4">
               Cumulative GPA (Optional)
            </h3>
            <p className="text-xs text-indigo-700 mb-4 leading-relaxed">Want to see how this semester affects your overall GPA? Enter your prior academic history below.</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-indigo-900 mb-1">Prior Cumulative GPA</label>
                <input 
                  type="number" step="0.01" max="4.3" min="0"
                  className="block w-full px-4 py-2 border border-indigo-200 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-bold" 
                  value={priorGpa} 
                  onChange={(e) => setPriorGpa(e.target.value)} 
                  placeholder="e.g. 3.25"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-indigo-900 mb-1">Prior Total Credits</label>
                <input 
                  type="number" min="0"
                  className="block w-full px-4 py-2 border border-indigo-200 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-bold" 
                  value={priorCredits} 
                  onChange={(e) => setPriorCredits(e.target.value)} 
                  placeholder="e.g. 60"
                />
              </div>
            </div>

            {cumulativeGpa !== null && (
              <div className="mt-6 pt-6 border-t border-indigo-200/50 text-center animate-in zoom-in duration-300">
                <p className="text-indigo-800 font-bold uppercase tracking-wider text-xs mb-1">New Cumulative GPA</p>
                <div className="text-4xl font-extrabold text-indigo-900">
                  {cumulativeGpa.toFixed(2)}
                </div>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
