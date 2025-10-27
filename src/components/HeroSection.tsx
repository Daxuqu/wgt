import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/contexts/langContext';

const HeroSection = () => {
  const { t } = useLang();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // 当组件挂载时，触发动画
    setIsVisible(true);
    
    // 自动轮播计时器
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const [currentSlide, setCurrentSlide] = useState(0);
  
  // 预加载图片以提高性能
  useEffect(() => {
    sliderImages.forEach(image => {
      const img = new Image();
      img.src = image;
    });
  }, []);

  const sliderImages = [
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=industrial%20gear%20reducer%20in%20factory%2C%20high%20tech%20equipment%2C%20precision%20engineering&sign=d261a4f892d3f966244cccd8fdfeddd5",
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=heavy%20duty%20gearbox%20manufacturing%2C%20workshop%20with%20machinery%2C%20industrial%20setting&sign=674584bf718bdb27577231a41af40225",
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=precision%20gear%20system%20closeup%2C%20engineering%20components%2C%20metallic%20texture&sign=0cda01db378be4739673aa466e9c5386"
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1.2 } }
  };

  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* 背景图片轮播 */}
      <div className="absolute inset-0 z-0">
        {sliderImages.map((image, index) => (
          <motion.div
            key={index}
            className={`absolute inset-0 bg-cover bg-center ${index === currentSlide ? 'block' : 'hidden'}`}
            initial="hidden"
            animate={index === currentSlide ? "visible" : "hidden"}
            variants={fadeIn}
            style={{ backgroundImage: `url(${image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-900/60 mix-blend-multiply"></div>
          </motion.div>
        ))}
        
        {/* 轮播指示器 */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-2 z-10">
          {sliderImages.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-white w-6' : 'bg-white/40'
              }`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* 内容区域 */}
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={fadeInUp}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
              {t('heroTitle')}
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 mb-8">
              {t('heroSubtitle')}
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center">
                <span>{t('heroBtn')}</span>
                <i className="fa-solid fa-arrow-right ml-2"></i>
              </button>
              <button className="px-8 py-3 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-medium rounded-full transition-all duration-300 border border-white/40 flex items-center">
                <i className="fa-solid fa-play mr-2"></i>
                <span>产品演示</span>
              </button>
            </div>
          </motion.div>

          {/* 特性展示 */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: 'fa-certificate', title: 'ISO认证', desc: '所有产品均通过ISO9001质量体系认证' },
              { icon: 'fa-globe', title: '全球出口', desc: '产品出口至50多个国家和地区' },
              { icon: 'fa-headset', title: '24/7支持', desc: '专业技术团队随时为您服务' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:bg-white/15 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.2, duration: 0.5 }}
              >
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white mb-4">
                  <i className={`fa-solid text-xl ${feature.icon}`}></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-200">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* 向下滚动指示器 */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <i className="fa-solid fa-chevron-down text-2xl"></i>
      </motion.div>
    </section>
  );
};

export default HeroSection;