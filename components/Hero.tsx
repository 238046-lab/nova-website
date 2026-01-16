import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="https://videos.pexels.com/video-files/853789/853789-hd_1920_1080_25fps.mp4" type="video/mp4" />
      </video>
      
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/90 via-blue-900/80 to-blue-900/90"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-xl sm:text-2xl md:text-6xl lg:text-4xl font-bold text-white mb-4 leading-tight px-2">
            نصمم تجارب رقمية
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200">
              استثنائية
            </span>
          </h1>
          
          <p className="text-sm sm:text-base md:text-lg text-gray-100 mb-8 max-w-2xl mx-auto leading-relaxed px-4">
             نصمم مواقع احترافية للشركات الصغيرة والمتوسطة بأسعار رمزيّة وجودة عالية

          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center px-4">
            <a 
              href="#contact" 
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 rounded-lg font-bold text-base hover:shadow-2xl hover:scale-105 transition-all text-center"
            >
              ابدأ مشروعك الآن
            </a>
            <a 
              href="#projects" 
              className="w-full sm:w-auto px-6 py-3 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-lg font-bold text-base hover:bg-white/20 transition-all text-center"
            >
              شاهد أعمالنا
            </a>
          </div>
          
          <div className="mt-12 grid grid-cols-3 gap-3 sm:gap-6 max-w-2xl mx-auto px-4">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-yellow-400 mb-1">+20</div>
              <div className="text-xs sm:text-sm text-gray-200">مشروع منجز</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-yellow-400 mb-1">+20</div>
              <div className="text-xs sm:text-sm text-gray-200">عميل راضٍ</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-yellow-400 mb-1">7 أيام</div>
              <div className="text-xs sm:text-sm text-gray-200"> متوسط التسليم</div>
            </div>
          </div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-6 start-1/2 -translate-x-1/2 animate-bounce hidden sm:block">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
