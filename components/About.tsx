export default function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              من نحن
            </h2>
            
            <p className="text-xl text-gray-600 mb-6 leading-relaxed">
            نصمم مواقع احترافية للشركات الصغيرة والمتوسطة بأسعار واضحة وجودة عالية
            </p>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              . نؤمن بأن التصميم الجيد ليس فقط جميلاً، بل يحل مشاكل حقيقية ويحقق نتائج ملموسة
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-3xl font-bold text-blue-900 mb-2">+150</div>
                <div className="text-gray-600">مشروع منجز</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-3xl font-bold text-blue-900 mb-2">+120</div>
                <div className="text-gray-600">عميل راضٍ</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-3xl font-bold text-blue-900 mb-2">7+</div>
                <div className="text-gray-600">سنوات خبرة</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-3xl font-bold text-blue-900 mb-2">98%</div>
                <div className="text-gray-600">رضا العملاء</div>
              </div>
            </div>

            <a
              href="#contact"
              className="inline-block px-8 py-4 bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-lg font-bold text-lg hover:shadow-lg hover:scale-105 transition-all"
            >
              تواصل معنا
            </a>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://polished-pony-114.convex.cloud/api/storage/304387ce-1f9a-49cf-ad19-dc820ff75478"
                alt="فريق العمل"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="absolute -bottom-6 -start-6 bg-gradient-to-r from-yellow-400 to-yellow-500 p-8 rounded-2xl shadow-xl">
              <div className="text-4xl font-bold text-blue-900 mb-2">7+</div>
              <div className="text-blue-900 font-semibold">سنوات من التميز</div>
            </div>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">إبداع</h3>
            <p className="text-gray-600 leading-relaxed">
              نبتكر حلول تصميم فريدة تميز علامتك التجارية
            </p>
          </div>

          <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">سرعة</h3>
            <p className="text-gray-600 leading-relaxed">
              نلتزم بالمواعيد ونسلم مشاريع عالية الجودة في الوقت المحدد
            </p>
          </div>

          <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">جودة</h3>
            <p className="text-gray-600 leading-relaxed">
              نضمن أعلى معايير الجودة في كل تفصيلة من تفاصيل المشروع
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
