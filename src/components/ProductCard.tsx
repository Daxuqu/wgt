import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  features: string[];
}

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <motion.div
      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
      whileHover={{ y: -5 }}
    >
      {/* 产品图片 */}
      <div className="relative h-60 overflow-hidden bg-gray-100">
        <img
            src={product.image}
          alt={`${product.name} - WGT专业${product.category}系列减速机`}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-blue-900 text-white text-xs font-bold px-3 py-1 rounded-full">
          热卖
        </div>
      </div>

      {/* 产品信息 */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
        
        {/* 产品特性 */}
        <div className="mb-6">
          {product.features.slice(0, 2).map((feature, index) => (
            <div key={index} className="flex items-start mb-2">
              <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span className="text-gray-700 text-sm">{feature}</span>
            </div>
          ))}
        </div>

        {/* 操作按钮 */}
        <div className="flex justify-between items-center">
          <Link
            to={`/products/${product.id}`}
            className="text-blue-700 hover:text-blue-900 font-medium flex items-center transition-colors"
          >
            查看详情
            <i className="fa-solid fa-arrow-right ml-2 text-sm"></i>
          </Link>
          <motion.button
            className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white text-sm font-medium rounded-lg transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            联系销售
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;