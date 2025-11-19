import React from 'react';
import { LessonSection as ILessonSection } from '../types';
import { BookOpen, CheckCircle2, ChevronRight } from 'lucide-react';

interface Props {
  data: ILessonSection;
}

export const LessonSection: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-8">
      <div className="bg-slate-50 p-6 border-b border-slate-100 flex items-center gap-3">
        <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
          <BookOpen size={24} />
        </div>
        <h2 className="text-xl font-bold text-slate-800">{data.title}</h2>
      </div>
      <div className="p-6 grid gap-6 md:grid-cols-2">
        {data.points.map((point, idx) => (
          <div key={idx} className="bg-slate-50/50 rounded-xl p-5 border border-slate-100 hover:border-blue-100 transition-colors">
            <h3 className="text-lg font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <ChevronRight size={18} className="text-blue-500" />
              {point.title}
            </h3>
            <ul className="space-y-2 mb-4">
              {point.content.map((line, i) => (
                <li key={i} className="text-slate-600 text-sm leading-relaxed pl-6 relative">
                  <span className="absolute left-0 top-2 w-1.5 h-1.5 bg-blue-300 rounded-full"></span>
                  {line}
                </li>
              ))}
            </ul>
            {point.examples.length > 0 && (
              <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-100">
                <div className="text-xs font-bold text-emerald-700 uppercase mb-1 flex items-center gap-1">
                  <CheckCircle2 size={12} /> Examples
                </div>
                <div className="text-emerald-800 text-sm italic">
                  {point.examples.join(', ')}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};