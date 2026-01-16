import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Projects() {
  const projects = useQuery(api.projects.listFeatured);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const defaultProjects = [
    {
      title: "موقع شركة تقنية",
      description: "موقع شركة متخصصة في الحلول التقنية مع تصميم عصري وواجهة سلسة",
      category: "شركات",
      imageUrl: "https://polished-pony-114.convex.cloud/api/storage/efc86c58-d9fd-4386-9028-6d3d0191b228",
      clientName: "شركة التقنية المتقدمة",
      completionDate: "2024"
    },
    {
      title: "متجر إلكتروني للأزياء",
      description: "متجر متكامل مع نظام دفع وإدارة مخزون احترافي",
      category: "تجارة إلكترونية",
      imageUrl: "https://polished-pony-114.convex.cloud/api/storage/efc86c58-d9fd-4386-9028-6d3d0191b228",
      clientName: "متجر الأناقة",
      completionDate: "2024"
    },
    {
      title: "موقع عيادة طبية",
      description: "موقع احترافي لعيادة طبية مع نظام حجز مواعيد",
      category: "صحة",
      imageUrl: "https://polished-pony-114.convex.cloud/api/storage/efc86c58-d9fd-4386-9028-6d3d0191b228",
      clientName: "عيادة النور الطبية",
      completionDate: "2024"
    },
    {
      title: "تطبيق ويب للتعليم",
      description: "منصة تعليمية تفاعلية مع نظام إدارة محتوى متقدم",
      category: "تعليم",
      imageUrl: "https://polished-pony-114.convex.cloud/api/storage/efc86c58-d9fd-4386-9028-6d3d0191b228",
      clientName: "أكاديمية المعرفة",
      completionDate: "2024"
    },
    {
      title: "موقع مطعم فاخر",
      description: "موقع أنيق لمطعم فاخر مع قائمة طعام تفاعلية",
      category: "مطاعم",
      imageUrl: "https://polished-pony-114.convex.cloud/api/storage/efc86c58-d9fd-4386-9028-6d3d0191b228",
      clientName: "مطعم الذواقة",
      completionDate: "2024"
    },
    {
      title: "منصة عقارية",
      description: "منصة متكاملة لعرض وإدارة العقارات مع بحث متقدم",
      category: "عقارات",
      imageUrl: "https://polished-pony-114.convex.cloud/api/storage/efc86c58-d9fd-4386-9028-6d3d0191b228",
      clientName: "العقارات الذكية",
      completionDate: "2024"
    }
  ];

  const displayProjects = projects && projects.length > 0 ? projects : defaultProjects;

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            أعمالنا المميزة
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            نفخر بإنجاز أكثر من 150 مشروع ناجح لعملاء من مختلف القطاعات
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 start-3">
                  <span className="px-3 py-1 bg-blue-900 text-white text-xs font-semibold rounded-lg">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                
                <p className="text-sm text-gray-600 mb-3 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="text-xs text-gray-500">
                    {project.clientName}
                  </div>
                  <div className="text-xs font-semibold text-blue-900">
                    {project.completionDate}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#contact"
            className="inline-block px-6 py-3 bg-gradient-to-r from-blue-900 to-blue-700 text-white text-base rounded-lg font-bold hover:shadow-lg hover:scale-105 transition-all"
          >
            ابدأ مشروعك معنا
          </a>
        </div>
      </div>
    </section>
  );
}
