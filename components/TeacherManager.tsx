
import React from 'react';
import { Mail, Phone, BookOpen, Users, Star } from 'lucide-react';
import { Teacher } from '../types';

interface TeacherManagerProps {
  teachers: Teacher[];
  onUpdate: (teachers: Teacher[]) => void;
}

const TeacherManager: React.FC<TeacherManagerProps> = ({ teachers }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">هيئة المحفظين</h2>
        <button className="bg-emerald-600 text-white px-6 py-2 rounded-xl hover:bg-emerald-700 transition-shadow shadow-lg shadow-emerald-200">
          إضافة محفظ
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teachers.map(teacher => (
          <div key={teacher.id} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="flex items-start justify-between mb-6">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center group-hover:bg-emerald-600 transition-colors duration-300">
                <BookOpen className="text-emerald-600 w-8 h-8 group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="flex items-center gap-1 text-amber-500">
                 <Star className="w-4 h-4 fill-current" />
                 <span className="text-sm font-bold">4.9</span>
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-slate-800 mb-1">{teacher.name}</h3>
            <p className="text-emerald-600 text-sm font-medium mb-4">{teacher.specialization}</p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-slate-500 text-sm">
                <Users className="w-4 h-4" />
                <span>{teacher.studentCount} طالب تحت الإشراف</span>
              </div>
              <div className="flex items-center gap-3 text-slate-500 text-sm">
                <Mail className="w-4 h-4" />
                <span>{teacher.email}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-500 text-sm">
                <Phone className="w-4 h-4" />
                <span>{teacher.phone}</span>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex gap-3">
              <button className="flex-1 bg-slate-50 text-slate-600 py-2 rounded-xl text-sm font-bold hover:bg-slate-100 transition-colors">
                ملف المحفظ
              </button>
              <button className="flex-1 bg-emerald-50 text-emerald-600 py-2 rounded-xl text-sm font-bold hover:bg-emerald-100 transition-colors">
                الحلقات
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeacherManager;
