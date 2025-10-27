import { motion } from 'framer-motion';
import { useLang } from '@/contexts/langContext';

const AboutSection = () => {
  const { t } = useLang();
  
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const numberStats = [
    { value: '15+', label: '年行业经验' },
    { value: '50+', label: '出口国家' },
    { value: '1000+', label: '客户案例' },
    { value: '98%', label: '客户满意度' }
  ];

  const features = [
    { 
      icon: 'fa-microchip', 
      title: '精密设计', 
      desc: '采用先进CAD/CAM技术，确保每个部件精度达到微米级' 
    },
    { 
      icon: 'fa-industry', 
      title: '严格质检', 
      desc: '全流程质量控制，每个产品出厂前经过多重测试' 
    },
    { 
      icon: 'fa-lightbulb', 
      title: '持续创新', 
      desc: '每年投入销售额10%用于研发，不断推出新产品' 
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* 左侧图片 */}
          <motion.div 
            className="lg:w-1/2 relative"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                 src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=modern%20industrial%20factory%20interior%2C%20high-tech%20manufacturing%20equipment%2C%20clean%20and%20organized&sign=82396b334e95233697e9062a792d35e0"
                alt="WGT减速机制造工厂环境 - 现代化工业生产车间" 
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
            
            {/* 悬浮数据卡片 */}
            <motion.div 
              className="absolute -bottom-10 -right-10 bg-white p-6 rounded-xl shadow-xl w-64"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center text-white mr-4">
                  <i className="fa-solid fa-certificate text-xl"></i>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-500">认证</h4>
                  <p className="text-lg font-bold text-gray-900">ISO 9001:2015</p>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                我们的质量管理体系符合国际标准，确保产品质量稳定可靠。
              </p>
            </motion.div>
          </motion.div>

          {/* 右侧内容 */}
          <div className="lg:w-1/2">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="inline-block px-4 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
                关于我们
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {t('aboutTitle')}
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                {t('aboutSubtitle')} 自2005年成立以来，我们一直致力于为全球客户提供高品质、高性能的减速机产品。凭借先进的生产设备、精湛的工艺技术和严格的质量控制体系，我们已成为行业内备受认可的减速机制造商。
              </p>
            </motion.div>

            {/* 核心优势 */}
            <motion.div
              className="space-y-6 mb-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {features.map((feature, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-start"
                  variants={fadeInUp}
                >
                  <div className="w-12 h-12 bg-blue-900/10 rounded-full flex items-center justify-center text-blue-900 mr-4 mt-1">
                    <i className={`fa-solid text-xl ${feature.icon}`}></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* 数据统计 */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {numberStats.map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="text-center"
                  variants={fadeInUp}
                >
                  <p className="text-3xl font-bold text-blue-900 mb-2">{stat.value}</p>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;