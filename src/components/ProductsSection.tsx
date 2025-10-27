import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/contexts/langContext';
import ProductCard from './ProductCard';
import { products } from '@/mocks/products';

// 暂时移除useVisitorTracking以避免循环依赖问题
// import { useVisitorTracking } from '../hooks/useVisitorTracking';

const ProductsSection = () => {
  const { t } = useLang();
  const [activeCategory, setActiveCategory] = useState('all');
  // 暂时移除追踪功能
  // const { trackSearch, trackProductView } = useVisitorTracking();

  // 过滤产品
  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  // 定义产品类别
  const categories = [
    { id: 'all', name: '全部系列' },
    { id: 'R', name: 'R系列斜齿轮减速机' },
    { id: 'S', name: 'S系列斜齿轮蜗杆减速机' },
    { id: 'K', name: 'K系列斜齿轮锥齿轮减速机' },
    { id: 'F', name: 'F系列平行轴斜齿轮减速机' },
    { id: 'HB', name: 'HB系列工业齿轮箱' },
    { id: 'P', name: 'P系列行星齿轮减速机' },
    { id: 'WP', name: 'WP系列蜗轮箱' },
    { id: 'NMRV', name: 'NMRV系列铝壳减速机' },
    { id: 'BX', name: 'B/X摆线针轮减速机' },
    { id: 'ZQZD', name: 'ZQ ZD ZL ZS软齿面圆柱齿轮减速机' },
    { id: 'ZSY', name: 'ZSY ZLYJ DBY QJ ZD DC中硬齿面圆柱齿轮减速机' },
    { id: 'T', name: 'T系列螺旋锥齿轮减速机' },
    { id: 'SWL', name: 'SWL JW JWB JWM系列蜗杆丝杆升降机千斤顶' },
    { id: 'YHJ', name: 'YHJ系列无重力混合机专用减速机' },
    { id: 'SMR', name: 'SMR系列轴装式减速机' },
    { id: 'motor', name: '交流电机' }
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemFadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('productsTitle')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('productsSubtitle')}
          </p>
        </motion.div>

        {/* 产品类别过滤器 */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id 
                  ? 'bg-blue-900 text-white shadow-lg' 
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
              onClick={() => {
                setActiveCategory(category.id);
                // 暂时移除追踪功能
                // if (category.id !== 'all') {
                //   trackSearch(`产品分类: ${category.name}`);
                // }
              }}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* 产品网格 */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          {filteredProducts.map((product) => (
            <motion.div 
              key={product.id} 
              variants={itemFadeInUp}
              // 暂时移除点击事件中的追踪功能
              // onClick={() => trackProductView(product.id, product.name)}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        {/* 查看全部按钮 */}
        <div className="text-center mt-12">
          <motion.button
            className="px-8 py-3 bg-blue-900 hover:bg-blue-800 text-white font-medium rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>查看全部产品</span>
            <i className="fa-solid fa-arrow-right ml-2"></i>
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;