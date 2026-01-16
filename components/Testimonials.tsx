import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function Testimonials() {
  const testimonials = useQuery(api.testimonials.list);

  const defaultTestimonials = [
    {
      clientName: "أحمد السعيد",
      clientRole: "مدير تنفيذي - شركة التقنية المتقدمة",
      content: "تجربة رائعة مع وكالة التصميم. فريق محترف وملتزم بالمواعيد. الموقع الذي صمموه لنا تجاوز توقعاتنا بكثير.",
      rating: 5
    },
    {
      clientName: "فاطمة الأحمد",
      clientRole: "مالكة - متجر الأناقة",
      content: "متجرنا الإلكتروني أصبح أكثر احترافية وسهولة في الاستخدام. زادت مبيعاتنا بنسبة 40% بعد إطلاق الموقع الجديد.",
      rating: 5
    },
    {
      clientName: "د. محمد العلي",
      clientRole: "مدير - عيادة النور الطبية",
      content: "موقع احترافي بتصميم أنيق وسهل الاستخدام. نظام حجز المواعيد وفر علينا الكثير من الوقت والجهد.",
      rating: 5
    }
  ];

  const displayTestimonials = testimonials && testimonials.length > 0 ? testimonials : defaultTestimonials;

  return (
    <section className="py-24 bg-gradient-to-b from-blue-900 to-blue-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            آراء عملائنا
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            نفخر بثقة عملائنا ورضاهم عن خدماتنا
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayTestimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-white text-lg mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="pt-6 border-t border-white/20">
                <div className="font-bold text-white mb-1">
                  {testimonial.clientName}
                </div>
                <div className="text-blue-200 text-sm">
                  {testimonial.clientRole}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="flex items-center justify-center gap-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-400 mb-2">98%</div>
                <div className="text-white">رضا العملاء</div>
              </div>
              <div className="w-px h-16 bg-white/20"></div>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-400 mb-2">4.9/5</div>
                <div className="text-white">التقييم العام</div>
              </div>
              <div className="w-px h-16 bg-white/20"></div>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-400 mb-2">+120</div>
                <div className="text-white">عميل راضٍ</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
