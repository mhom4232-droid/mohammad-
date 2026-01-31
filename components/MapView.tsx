
import React from 'react';
import { MapPin, Users, BookOpen, Navigation } from 'lucide-react';

const MapView: React.FC = () => {
  const centers = [
    { name: 'مسجد التابعين', coord: 'المنطقة الشمالية', teachers: 12, students: 340, active: true },
    { name: 'جامع معاذ بن جبل', coord: 'وسط المدينة', teachers: 8, students: 210, active: true },
    { name: 'مركز عائشة للنساء', coord: 'المنطقة الغربية', teachers: 15, students: 450, active: true },
    { name: 'دار الحافظ المركزية', coord: 'مبنى الإدارة الرئيسي', teachers: 20, students: 800, active: true },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 bg-slate-200 rounded-[3rem] h-[600px] relative overflow-hidden border-4 border-white shadow-2xl">
           <div className="absolute inset-0 bg-[url('https://api.placeholder.com/1200/800')] bg-cover opacity-50 grayscale" />
           <div className="absolute inset-0 bg-gradient-to-tr from-royale/40 to-transparent" />
           
           {/* Animated Pins */}
           <div className="absolute top-1/4 left-1/3 animate-bounce">
              <MapPinPopup name={centers[0].name} count={centers[0].students} />
           </div>
           <div className="absolute bottom-1/3 right-1/4 animate-bounce" style={{ animationDelay: '0.5s' }}>
              <MapPinPopup name={centers[2].name} count={centers[2].students} />
           </div>
           <div className="absolute top-1/2 right-1/2 animate-bounce" style={{ animationDelay: '1s' }}>
              <MapPinPopup name={centers[3].name} count={centers[3].students} isMain />
           </div>
        </div>

        <div className="space-y-6">
           <h3 className="text-2xl font-bold text-royale">توزيع الفروع والحلقات</h3>
           <p className="text-slate-500 text-sm">نغطي كافة المناطق لضمان وصول رسالة القرآن لكل بيت ومجتمع.</p>
           
           <div className="space-y-4">
              {centers.map((center, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:border-gold/50 transition-all cursor-pointer group">
                   <div className="flex justify-between items-start mb-4">
                      <div className="bg-slate-50 p-3 rounded-2xl group-hover:bg-gold transition-colors">
                        <BookOpen className="text-slate-400 w-6 h-6 group-hover:text-white" />
                      </div>
                      <button className="text-gold p-2 hover:bg-gold/10 rounded-xl transition-all">
                        <Navigation className="w-5 h-5" />
                      </button>
                   </div>
                   <h4 className="font-bold text-slate-800 text-lg mb-1">{center.name}</h4>
                   <p className="text-slate-400 text-xs mb-4">{center.coord}</p>
                   <div className="flex gap-4">
                      <div className="flex items-center gap-1.5 text-slate-600 font-bold text-xs">
                        <Users className="w-4 h-4 text-emerald-500" />
                        {center.students} طالب
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-600 font-bold text-xs">
                        <Navigation className="w-4 h-4 text-blue-500" />
                        نشط حالياً
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

const MapPinPopup: React.FC<{ name: string, count: number, isMain?: boolean }> = ({ name, count, isMain }) => (
  <div className="flex flex-col items-center group cursor-pointer">
    <div className={`bg-white px-4 py-2 rounded-2xl shadow-2xl border-2 ${isMain ? 'border-gold' : 'border-slate-100'} mb-2 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0`}>
      <p className="text-[10px] font-bold text-slate-400 uppercase leading-tight">{name}</p>
      <p className="text-xs font-black text-royale">{count} طالب</p>
    </div>
    <div className={`${isMain ? 'bg-gold' : 'bg-royale'} p-3 rounded-2xl shadow-xl shadow-royale/20 border-4 border-white`}>
      <MapPin className="text-white w-6 h-6" />
    </div>
  </div>
);

export default MapView;
