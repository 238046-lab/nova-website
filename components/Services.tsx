import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Services() {
  const services = useQuery(api.services.list);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const defaultServices = [
    {
      title: "تصميم مواقع الشركات",
      description: "مواقع احترافية تعكس هوية شركتك وتحقق أهدافك التجارية",
      icon: "🏢",
      features: ["تصميم متجاوب", "سرعة عالية", "SEO محسّن", "لوحة تحكم"],
      price: "من 5,000 ريال"
    },
    {
      title: "تصميم متاجر إلكترونية",
      description: "متاجر متكاملة مع أنظمة دفع وإدارة مخزون احترافية",
      icon: "🛒",
      features: ["بوابات دفع", "إدارة منتجات", "تتبع طلبات", "تقارير مبيعات"],
      price: "من 8,000 ريال"
    },
    {
      title: "تصميم تطبيقات ويب",
      description: "تطبيقات ويب تفاعلية بتجربة مستخدم استثنائية",
      icon: "💻",
      features: ["واجهات تفاعلية", "أداء عالي", "قابلية توسع", "أمان متقدم"],
      price: "من 10,000 ريال"
    },
    {
      title: "تصميم UX/UI",
      description: "تصميم تجربة مستخدم متكاملة من البحث إلى التنفيذ",
      icon: "🎨",
      features: ["بحث مستخدمين", "نماذج أولية", "اختبار قابلية", "دليل تصميم"],
      price: "من 4,000 ريال"
    },
    {
      title: "تطوير هوية بصرية",
      description: "هوية بصرية متكاملة تميز علامتك التجارية",
      icon: "✨",
      features: ["شعار احترافي", "دليل هوية", "قوالب تسويقية", "أيقونات مخصصة"],
      price: "من 3,000 ريال"
    },
    {
      title: "صيانة ودعم",
      description: "دعم فني مستمر وتحديثات دورية لموقعك",
      icon: "🔧",
      features: ["دعم 24/7", "تحديثات أمنية", "نسخ احتياطي", "تحسين أداء"],
      price: "من 500 ريال/شهر"
    }
  ];

  const displayServices = services && services.length > 0 ? services : defaultServices;

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            خدماتنا الاحترافية
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            نقدم حلول تصميم متكاملة تلبي احتياجات مشروعك بأعلى معايير الجودة
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2 mb-4">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-blue-900 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="pt-4 border-t border-gray-100">
                <div className="text-xl font-bold text-blue-900 mb-3">
                  {service.price}
                </div>
                <a
                  href="#contact"
                  className="block w-full text-center px-5 py-2.5 bg-gradient-to-r from-blue-900 to-blue-700 text-white text-sm rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all"
                >
                  اطلب الخدمة
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
