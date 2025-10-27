import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { stats } from '../../mocks/products';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AdminDashboard = () => {
  const { logout } = useAuth();
  const [visitsData] = useState([
    { name: '一月', value: 240 },
    { name: '二月', value: 139 },
    { name: '三月', value: 980 },
    { name: '四月', value: 390 },
    { name: '五月', value: 300 },
    { name: '六月', value: 200 },
  ]);
  
  const categoryData = useState([
    { name: 'R系列', value: 28 },
    { name: 'S系列', value: 22 },
    { name: 'K系列', value: 18 },
    { name: '其他系列', value: 32 },
  ]);
  
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];
  
  const [currentTime, setCurrentTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  const handleLogout = () => {
    logout();
  };
  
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
            <div className="text-sm text-gray-600">
              {currentTime.toLocaleString()}
            </div>
            <button
              onClick={handleLogout}
              className="text-gray-600 hover:text-red-600 transition-colors"
            >
              <i className="fa-solid fa-right-from-bracket"></i>
              <span className="ml-1">退出</span>
            </button>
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
               className="flex items-center px-4 py-3 text-blue-900 bg-blue-50 rounded-lg font-medium"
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
            <Link 
              to="#" 
              className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <i className="fa-solid fa-chart-simple mr-3"></i>
              <span>数据分析</span>
            </Link>
            <Link 
              to="#" 
              className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <i className="fa-solid fa-envelope mr-3"></i>
              <span>消息中心</span>
            </Link>
            <Link 
              to="#" 
              className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <i className="fa-solid fa-gear mr-3"></i>
              <span>系统设置</span>
            </Link>
          </nav>
        </aside>
        
        {/* 主要内容 */}
        <main className="flex-1 p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">欢迎来到管理控制台</h2>
            <p className="text-gray-600">这里是WGT减速机网站的管理中心</p>
          </div>
          
          {/* 数据卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">产品总数</p>
                  <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.totalProducts}</h3>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                  <i className="fa-solid fa-boxes-stacked text-xl"></i>
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className="text-green-500 flex items-center">
                  <i className="fa-solid fa-arrow-up mr-1"></i> 12%
                </span>
                <span className="text-gray-500 ml-2">较上月</span>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">分类总数</p>
                  <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.totalCategories}</h3>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <i className="fa-solid fa-tags text-xl"></i>
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className="text-green-500 flex items-center">
                  <i className="fa-solid fa-arrow-up mr-1"></i> 5%
                </span>
                <span className="text-gray-500 ml-2">较上月</span>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">总访问量</p>
                  <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.totalVisits}</h3>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                  <i className="fa-solid fa-eye text-xl"></i>
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className="text-green-500 flex items-center">
                  <i className="fa-solid fa-arrow-up mr-1"></i> 28%
                </span>
                <span className="text-gray-500 ml-2">较上月</span>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">新咨询</p>
                  <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.newInquiries}</h3>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                  <i className="fa-solid fa-envelope-circle-check text-xl"></i>
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className="text-red-500 flex items-center">
                  <i className="fa-solid fa-arrow-down mr-1"></i> 3%
                </span>
                <span className="text-gray-500 ml-2">较上月</span>
              </div>
            </div>
          </div>
          
          {/* 图表区域 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">访问量统计</h3>
                <div className="text-sm text-gray-500">近6个月</div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={visitsData}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#0f3460" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">产品分类占比</h3>
                <div className="text-sm text-gray-500">当前统计</div>
              </div>
              <div className="h-64 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData[0]}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {categoryData[0].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          
          {/* 快速操作 */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">快速操作</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-200 transition-colors">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-2">
                  <i className="fa-solid fa-plus"></i>
                </div>
                <span className="text-gray-700 text-sm">添加产品</span>
              </button>
              
              <button className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-200 transition-colors">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-2">
                  <i className="fa-solid fa-tag"></i>
                </div>
                <span className="text-gray-700 text-sm">添加分类</span>
              </button>
              
              <button className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-purple-50 hover:border-purple-200 transition-colors">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-2">
                  <i className="fa-solid fa-file-export"></i>
                </div>
                <span className="text-gray-700 text-sm">导出数据</span>
              </button>
              
              <button className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-orange-50 hover:border-orange-200 transition-colors">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mb-2">
                  <i className="fa-solid fa-bell"></i>
                </div>
                <span className="text-gray-700 text-sm">查看通知</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;