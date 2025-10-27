import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Product, productData, categoryData } from '../../mocks/products';

const AdminProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<Product>>({});
  const [categories, setCategories] = useState<Array<{ id: string; name: string }>>([]);
  
  useEffect(() => {
    loadProduct();
    loadCategories();
  }, [id]);
  
  const loadProduct = () => {
    if (!id || id === 'new') {
      // 添加新产品模式
      setProduct(null);
      setFormData({
        name: '',
        category: '',
        image: '',
        description: '',
        features: []
      });
      setIsEditing(true);
      setIsLoading(false);
      return;
    }
    
    setIsLoading(true);
    try {
      const data = productData.getProductById(id);
      if (data) {
        setProduct(data);
        setFormData(data);
      } else {
        toast.error('产品不存在');
        navigate('/admin/products');
      }
    } catch (error) {
      toast.error('加载产品数据失败');
      console.error('Failed to load product:', error);
      navigate('/admin/products');
    } finally {
      setIsLoading(false);
    }
  };
  
  const loadCategories = () => {
    try {
      const data = categoryData.getAllCategories();
      setCategories(data);
    } catch (error) {
      toast.error('加载分类数据失败');
      console.error('Failed to load categories:', error);
    }
  };
  
  const handleInputChange = (field: keyof Product, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  const handleFeatureChange = (index: number, value: string) => {
    const features = [...(formData.features || [])];
    features[index] = value;
    handleInputChange('features', features);
  };
  
  const addFeature = () => {
    const features = [...(formData.features || [])];
    features.push('');
    handleInputChange('features', features);
  };
  
  const removeFeature = (index: number) => {
    const features = [...(formData.features || [])];
    features.splice(index, 1);
    handleInputChange('features', features);
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 表单验证
    if (!formData.name || !formData.category || !formData.description) {
      toast.error('请填写必填字段');
      return;
    }
    
    setIsLoading(true);
    try {
      if (id === 'new') {
        // 添加新产品
        if (formData.name && formData.category && formData.description) {
          productData.addProduct({
            name: formData.name,
            category: formData.category,
            image: formData.image || '',
            description: formData.description,
            features: formData.features || []
          });
          toast.success('产品添加成功');
        }
      } else {
        // 更新产品
        productData.updateProduct(id, formData);
        toast.success('产品更新成功');
      }
      
      navigate('/admin/products');
    } catch (error) {
      toast.error('保存产品时发生错误');
      console.error('Failed to save product:', error);
    } finally {
      setIsLoading(false);
    }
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
            <Link to="/admin/products" className="text-gray-600 hover:text-blue-900 transition-colors">
              <i className="fa-solid fa-arrow-left"></i>
              <span className="ml-1">返回产品列表</span>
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
             <Link 
               to="/admin/products" 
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
            <h2 className="text-2xl font-bold text-gray-900">
              {id === 'new' ? '添加新产品' : '编辑产品'}
            </h2>
            <p className="text-gray-600">
              {id === 'new' ? '填写以下信息添加新产品' : '修改产品信息'}
            </p>
          </div>
          
          {/* 产品详情表单 */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    产品名称 *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors"
                    value={formData.name || ''}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    disabled={!isEditing}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    产品分类 *
                  </label>
                  <select
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors"
                    value={formData.category || ''}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    disabled={!isEditing}
                    required
                  >
                    <option value="">请选择分类</option>
                    {categories.map(category => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    产品图片 URL
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors"
                    value={formData.image || ''}
                    onChange={(e) => handleInputChange('image', e.target.value)}
                    disabled={!isEditing}
                    placeholder="https://example.com/product-image.jpg"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    产品描述 *
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors resize-none"
                    value={formData.description || ''}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    disabled={!isEditing}
                    required
                  ></textarea>
                </div>
              </div>
              
              {/* 产品特性 */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  产品特性
                </label>
                {(formData.features || []).map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 mb-2">
                    <input
                      type="text"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors"
                      value={feature || ''}
                      onChange={(e) => handleFeatureChange(index, e.target.value)}
                      disabled={!isEditing}
                    />
                    {isEditing && (
                      <button
                        type="button"
                        onClick={() => removeFeature(index)}
                        className="p-2 text-red-600 hover:text-red-900 transition-colors"
                      >
                        <i className="fa-solid fa-trash-can"></i>
                      </button>
                    )}
                  </div>
                ))}
                
                {isEditing && (
                  <button
                    type="button"
                    onClick={addFeature}
                    className="mt-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium transition-colors hover:bg-gray-50 flex items-center"
                  >
                    <i className="fa-solid fa-plus mr-2"></i>
                    <span>添加特性</span>
                  </button>
                )}
              </div>
              
              {/* 图片预览 */}
              {formData.image && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    图片预览
                  </label>
                  <div className="max-w-xs">
                    <img
                      src={formData.image}
                      alt={formData.name || '产品图片'}
                      className="w-full h-auto rounded-lg border border-gray-200"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                      }}
                    />
                  </div>
                </div>
              )}
              
              {/* 操作按钮 */}
              <div className="flex justify-end gap-4">
                {!isEditing ? (
                  <button
                    type="button"
                    onClick={() => setIsEditing(true)}
                    className="px-5 py-2 bg-blue-900 text-white rounded-lg font-medium flex items-center transition-colors hover:bg-blue-800"
                  >
                    <i className="fa-solid fa-pen-to-square mr-2"></i>
                    <span>编辑产品</span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        if (id === 'new') {
                          navigate('/admin/products');
                        } else {
                          setIsEditing(false);
                          loadProduct();
                        }
                      }}
                      className="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium transition-colors hover:bg-gray-50"
                    >
                      取消
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="px-5 py-2 bg-blue-900 text-white rounded-lg font-medium flex items-center transition-colors hover:bg-blue-800"
                    >
                      {isLoading ? (
                        <>
                          <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                          <span>保存中...</span>
                        </>
                      ) : (
                        <>
                          <i className="fa-solid fa-save mr-2"></i>
                          <span>保存产品</span>
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminProductDetail;