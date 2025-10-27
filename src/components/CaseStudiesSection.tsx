import { motion } from 'framer-motion';
import { useLang } from '@/contexts/langContext';

const CaseStudiesSection = () => {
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
        staggerChildren: 0.15
      }
    }
  };

  const caseStudies = [
    {
      id: '1',
      title: '自动化生产线改造',
      industry: '汽车制造',
      image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=automotive%20production%20line%2C%20robotic%20arms%2C%20factory%20automation&sign=e94c316392232799ad53abc501a920c8',
      description: '为某知名汽车制造商提供高精度减速机，助力其实现生产线自动化改造，提高生产效率30%。'
    },
    {
      id: '2',
      title: '港口起重设备升级',
      industry: '物流运输',
      image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=port%20container%20crane%2C%20heavy%20equipment%2C%20logistics%20industry&sign=23816b03a341562678139bfbbd39be0b',
      description: '为港口重型起重设备提供专用减速机，提高设备运行稳定性和安全性，降低维护成本。'
    },
    {
      id: '3',
      title: '新能源设备配套',
      industry: '可再生能源',
      image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=wind%20turbine%20farm%2C%20renewable%20energy%2C%20green%20technology&sign=50c2aa4b446bf5abb319952e8ebbb90f',
      description: '为风力发电设备提供定制化减速机解决方案，适应严苛的户外环境，确保设备长期稳定运行。'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        {/* 标题区域 */}
        <motion.div 
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <div className="inline-block px-4 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium mb-4">
            成功案例
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('casesTitle')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('casesSubtitle')}
          </p>
        </motion.div>

        {/* 案例展示 */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {caseStudies.map((caseStudy) => (
            <motion.div 
              key={caseStudy.id} 
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              <div className="relative h-60 overflow-hidden">
                <img 
                src={caseStudy.image} 
                  alt={`WGT减速机在${caseStudy.industry}行业的应用案例 - ${caseStudy.title}`} 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full mb-2">
                    {caseStudy.industry}
                  </span>
                  <h3 className="text-xl font-bold text-white">{caseStudy.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-6">{caseStudy.description}</p>
                <button className="flex items-center text-blue-700 hover:text-blue-900 font-medium transition-colors">
                  <span>查看详情</span>
                  <i className="fa-solid fa-arrow-right ml-2 text-sm"></i>
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;