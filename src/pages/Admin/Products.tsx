import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Product, productData } from '../../mocks/products';

const AdminProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  
  useEffect(() => {
    loadProducts();
  }, []);
  
  useEffect(() => {
    filterProducts();
  }, [products, searchTerm, selectedCategory]);
  
  const loadProducts = () => {
    setIsLoading(true);
    try {
      const data = productData.getAllProducts();
      setProducts(data);
    } catch (error) {
      toast.error('加载产品数据失败');
      console.error('Failed to load products:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const filterProducts = () => {
    let result = [...products];
    
    // 搜索过滤
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        product => 
          product.name.toLowerCase().includes(term) || 
          product.description.toLowerCase().includes(term) ||
          product.category.toLowerCase().includes(term)
      );
    }
    
    // 分类过滤
    if (selectedCategory !== 'all') {
      result = result.filter(product => product.category === selectedCategory);
    }
    
    setFilteredProducts(result);
  };
  
  const deleteProduct = (id: string, name: string) => {
    if (window.confirm(`确定要删除产品 "${name}" 吗？`)) {
      try {
        const success = productData.deleteProduct(id);
        if (success) {
          toast.success('产品删除成功');
          loadProducts();
        } else {
          toast.error('产品删除失败');
        }
      } catch (error) {
        toast.error('删除产品时发生错误');
        console.error('Failed to delete product:', error);
      }
    }
  };
  
  const getCategories = () => {
    const categories = ['all', ...Array.from(new Set(products.map(product => product.category)))];
    return categories;
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <i className="fa-solid fa-spinner fa-spin text-4xl text-blue-900 mb-4"></i>
          <p className="text-gray-600">加载产品数据中...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* 顶部导航栏 */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-blue-900 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">WG</span>
            </div>
            <h1 className="text-xl font-bold text-blue-900">WGT 管理系统</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/admin/dashboard" className="text-gray-600 hover:text-blue-900 transition-colors">
              <i className="fa-solid fa-arrow-left"></i>
              <span className="ml-1">返回仪表盘</span>
            </Link>
          </div>
        </div>
      </header>
      
      {/* 主内容区 */}
      <div className="flex flex-1">
        {/* 侧边栏 */}
        <aside className="w-64 bg-white shadow-sm p-4">
           <nav className="space-y-1">
             <Link 
               to="/admin/dashboard" 
               className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
             >
               <i className="fa-solid fa-gauge mr-3"></i>
               <span>仪表盘</span>
             </Link>
             <Link to="/admin/products" 
               className="flex items-center px-4 py-3 text-blue-900 bg-blue-50 rounded-lg font-medium"
             >
               <i className="fa-solid fa-boxes mr-3"></i>
               <span>产品管理</span>
             </Link>
             <Link 
               to="/admin/categories" 
               className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
             >
               <i className="fa-solid fa-tags mr-3"></i>
               <span>分类管理</span>
             </Link>
             <Link 
               to="/admin/visitor-records" 
               className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
             >
               <i className="fa-solid fa-chart-line mr-3"></i>
               <span>访客记录</span>
             </Link>
          </nav>
        </aside>
        
        {/* 主要内容 */}
        <main className="flex-1 p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">产品管理</h2>
            <p className="text-gray-600">管理网站上的所有产品</p>
          </div>
          
          {/* 操作栏 */}
          <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
              <div className="relative w-full md:w-64">
                <input
                  type="text"
                  placeholder="搜索产品..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <i className="fa-solid fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              </div>
              
              <div className="w-full md:w-48">
                <select
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {getCategories().map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? '全部分类' : category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <Link 
              to="/admin/products/new" 
              className="px-5 py-2 bg-blue-900 text-white rounded-lg font-medium flex items-center transition-colors hover:bg-blue-800 w-full md:w-auto justify-center"
            >
              <i className="fa-solid fa-plus mr-2"></i>
              <span>添加产品</span>
            </Link>
          </div>
          
          {/* 产品列表 */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ID
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      产品名称
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      分类
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      描述
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      操作
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {product.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <img
                                className="h-10 w-10 rounded object-cover"
                                src={product.image}
                                alt={product.name}
                              />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{product.name}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                            {product.category}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-500 line-clamp-2 max-w-xs">
                            {product.description}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <Link
                              to={`/admin/products/${product.id}`}
                              className="text-blue-600 hover:text-blue-900 transition-colors"
                            >
                              <i className="fa-solid fa-pen-to-square mr-1"></i> 编辑
                            </Link>
                            <button
                              onClick={() => deleteProduct(product.id, product.name)}
                              className="text-red-600 hover:text-red-900 transition-colors"
                            >
                              <i className="fa-solid fa-trash-can mr-1"></i> 删除
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                        {isLoading ? '加载中...' : '没有找到匹配的产品'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* 分页控制 */}
          {filteredProducts.length > 0 && (
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600">
                显示 <span className="font-medium">1</span> 到 <span className="font-medium">{filteredProducts.length}</span> 条，共 <span className="font-medium">{filteredProducts.length}</span> 条记录
              </p>
              <div className="flex space-x-2">
                <button className="px-3 py-1 border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                  <i className="fa-solid fa-chevron-left text-xs"></i>
                </button>
                <button className="px-3 py-1 bg-blue-900 text-white rounded-md">1</button>
                <button className="px-3 py-1 border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                  <i className="fa-solid fa-chevron-right text-xs"></i>
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminProducts;