import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Category, categoryData } from '../../mocks/products';

const AdminCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredCategories, setFilteredCategories] = useState<Category[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  
  useEffect(() => {
    loadCategories();
  }, []);
  
  useEffect(() => {
    filterCategories();
  }, [categories, searchTerm]);
  
  const loadCategories = () => {
    setIsLoading(true);
    try {
      const data = categoryData.getAllCategories();
      setCategories(data);
    } catch (error) {
      toast.error('加载分类数据失败');
      console.error('Failed to load categories:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const filterCategories = () => {
    if (!searchTerm) {
      setFilteredCategories(categories);
      return;
    }
    
    const term = searchTerm.toLowerCase();
    const filtered = categories.filter(
      category => 
        category.name.toLowerCase().includes(term) || 
        category.id.toLowerCase().includes(term)
    );
    setFilteredCategories(filtered);
  };
  
  const deleteCategory = (id: string, name: string) => {
    if (window.confirm(`确定要删除分类 "${name}" 吗？`)) {
      try {
        const success = categoryData.deleteCategory(id);
        if (success) {
          toast.success('分类删除成功');
          loadCategories();
        } else {
          toast.error('分类删除失败');
        }
      } catch (error) {
        toast.error('删除分类时发生错误');
        console.error('Failed to delete category:', error);
      }
    }
  };
  
  const handleAddCategory = () => {
    if (!newCategoryName.trim()) {
      toast.error('分类名称不能为空');
      return;
    }
    
    try {
      const newCategory = categoryData.addCategory({ name: newCategoryName.trim() });
      toast.success('分类添加成功');
      setNewCategoryName('');
      setShowAddForm(false);
      loadCategories();
    } catch (error) {
      toast.error('添加分类时发生错误');
      console.error('Failed to add category:', error);
    }
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <i className="fa-solid fa-spinner fa-spin text-4xl text-blue-900 mb-4"></i>
          <p className="text-gray-600">加载分类数据中...</p>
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
             <Link 
               to="/admin/products" 
               className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
             >
               <i className="fa-solid fa-boxes mr-3"></i>
               <span>产品管理</span>
             </Link>
             <Link 
               to="/admin/categories" 
               className="flex items-center px-4 py-3 text-blue-900 bg-blue-50 rounded-lg font-medium"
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
            <h2 className="text-2xl font-bold text-gray-900">分类管理</h2>
            <p className="text-gray-600">管理网站上的所有产品分类</p>
          </div>
          
          {/* 操作栏 */}
          <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="搜索分类..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <i className="fa-solid fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            </div>
            
            <button 
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-5 py-2 bg-blue-900 text-white rounded-lg font-medium flex items-center transition-colors hover:bg-blue-800 w-full md:w-auto justify-center"
            >
              <i className="fa-solid fa-plus mr-2"></i>
              <span>添加分类</span>
            </button>
          </div>
          
          {/* 添加分类表单 */}
          {showAddForm && (
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">添加新分类</h3>
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                <div className="w-full md:w-64">
                  <input
                    type="text"
                    placeholder="分类名称"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                  />
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                  <button
                    onClick={handleAddCategory}
                    className="px-4 py-2 bg-blue-900 text-white rounded-lg font-medium transition-colors hover:bg-blue-800 w-full md:w-auto"
                  >
                    保存
                  </button>
                  <button
                    onClick={() => {
                      setShowAddForm(false);
                      setNewCategoryName('');
                    }}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium transition-colors hover:bg-gray-50 w-full md:w-auto"
                  >
                    取消
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {/* 分类列表 */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      分类ID
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      分类名称
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      操作
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredCategories.length > 0 ? (
                    filteredCategories.map((category) => (
                      <tr key={category.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-900">
                          {category.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {category.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button
                              className="text-blue-600 hover:text-blue-900 transition-colors"
                            >
                              <i className="fa-solid fa-pen-to-square mr-1"></i> 编辑
                            </button>
                            <button
                              onClick={() => deleteCategory(category.id, category.name)}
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
                      <td colSpan={3} className="px-6 py-10 text-center text-gray-500">
                        {isLoading ? '加载中...' : '没有找到匹配的分类'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminCategories;