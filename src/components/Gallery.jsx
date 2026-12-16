import { Expand } from 'lucide-react';
import React, { useState } from 'react';

const projectsData = [
  { id: 1, title: 'هوية بصرية لشركة تقنية', category: 'branding', image: '../../public/projects/img (1).jpeg' },
  { id: 2, title: 'واجهة تطبيق تسوق', category: 'ui-ux', image: '../../public/projects/img (2).jpeg' },
  { id: 3, title: 'تصميم بوستر إعلاني', category: 'social', image: '../../public/projects/img (3).jpeg' },
  { id: 4, title: 'شعار ومطبوعات مطعم', category: 'branding', image: '../../public/projects/img (4).jpeg' },
  { id: 5, title: 'تصميم موقع إلكتروني', category: 'ui-ux', image: '../../public/projects/img (5).jpeg' },
  { id: 6, title: 'حملة إعلانية للسوشيال ميديا', category: 'social', image: '../../public/projects/img (6).jpeg' },
];

const categories = [
  { label: 'الكل', value: 'all' },
  { label: 'هويات بصرية', value: 'branding' },
  { label: 'واجهات (UI/UX)', value: 'ui-ux' },
  { label: 'سوشيال ميديا', value: 'social' },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  // حالة التحكم بالصورة التكبيرية المحددة
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeFilter === 'all'
    ? projectsData
    : projectsData.filter(project => project.category === activeFilter);

  return (
    <section className=" h-fit  text-white py-0 py-16 px-6 font-sans dir-rtl" >
      <div className="max-w-6xl mx-auto">
        
       

        {/* أزرار الفلترة */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 bg-white/5 backdrop-blur-md p-1.5 rounded-2xl border border-white/10 w-fit mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value)}
              className={`px-6 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                activeFilter === cat.value
                  ? 'bg-gradient-to-b from-[#20b2a6] to-[#136f67] text-white shadow-lg shadow-[#20b2a6]/25'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* شبكة الصور */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-sm cursor-pointer transition-all duration-500 hover:border-[#20b2a6]/50 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-2"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                
                <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col justify-end">
                  <span className="text-xs font-semibold text-[#20b2a6] mb-1">
                    {categories.find(c => c.value === project.category)?.label}
                  </span>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#20b2a6] transition-colors">
                    {project.title}
                  </h3>
                </div>

                <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <Expand className="w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* النافذة المكبرة (Modal / Lightbox) */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 xl:mt-15 flex z-40 items-center justify-center p-4 sm:p-8 bg-black/70 backdrop-blur-xl animate-fade-in"
        >
          {/* محتوى النافذة (يمنع الإغلاق عند الضغط على الصورة نفسها) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative z-50 max-w-5xl w-full bg-[#121216] border border-white/15 rounded-3xl overflow-hidden shadow-2xl animate-scale-up"
          >
            {/* زر الإغلاق */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center text-lg transition-all"
            >
              ✕
            </button>

            {/* الصورة التكبيرية */}
            <div className="max-h-[75vh]  overflow-hidden bg-black flex items-center justify-center">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-contain max-h-[75vh]"
              />
            </div>

            {/* تفاصيل الصورة */}
            <div className="p-6 bg-[#121216] flex justify-between items-center flex-wrap gap-4 border-t border-white/10">
              <div>
                <span className="text-xs font-medium text-[#20b2a6] uppercase tracking-wider">
                  {categories.find(c => c.value === selectedProject.category)?.label}
                </span>
                <h3 className="text-2xl font-bold text-white mt-1">
                  {selectedProject.title}
                </h3>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}