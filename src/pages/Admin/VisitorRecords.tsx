import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { visitorRecordData, VisitorRecord } from '../../mocks/visitorRecords';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AdminVisitorRecords = () => {
  const [records, setRecords] = useState<VisitorRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredRecords, setFilteredRecords] = useState<VisitorRecord[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  
  // 图表颜色
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];
  
  useEffect(() => {
    loadRecords();
    loadStats();
  }, []);
  
  useEffect(() => {
    filterRecords();
  }, [records, searchTerm, dateRange]);
  
  const loadRecords = () => {
    setIsLoading(true);
    try {
      const data = visitorRecordData.getRecentRecords(100);
      setRecords(data);
    } catch (error) {
      console.error('Failed to load visitor records:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const loadStats = () => {
    try {
      const data = visitorRecordData.getStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };
  
  const filterRecords = () => {
    let result = [...records];
    
    // 搜索过滤
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        record => 
          record.page.toLowerCase().includes(term) || 
          record.ipAddress.toLowerCase().includes(term) ||
          record.action.toLowerCase().includes(term)
      );
    }
    
    // 日期范围过滤
    if (dateRange.start) {
      result = result.filter(record => {
        return new Date(record.timestamp) >= new Date(dateRange.start);
      });
    }
    
    if (dateRange.end) {
      const endDate = new Date(dateRange.end);
      endDate.setHours(23, 59, 59, 999);
      result = result.filter(record => {
        return new Date(record.timestamp) <= endDate;
      });
    }
    
    setFilteredRecords(result);
  };
  
  // 准备图表数据
  const getPageViewsData = () => {
    if (!stats?.pageViews) return [];
    return Object.entries(stats.pageViews).map(([page, count]) => ({
      name: page === '/' ? '首页' : page,
      value: count
    }));
  };
  
  const getDailyStatsData = () => {
    if (!stats?.dailyStats) return [];
    return Object.entries(stats.dailyStats).map(([date, count]) => ({
      name: date,
      value: count
    }));
  };
  
  const getActionTypeData = () => {
    const actionCounts: Record<string, number> = {};
    records.forEach(record => {
      actionCounts[record.action] = (actionCounts[record.action] || 0) + 1;
    });
    
    return Object.entries(actionCounts).map(([action, count]) => ({
      name: action === 'page_view' ? '页面浏览' : 
            action === 'product_view' ? '产品查看' : 
            action === 'search' ? '搜索' : 
            action === 'language_change' ? '语言切换' : action,
      value: count
    }));
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <i className="fa-solid fa-spinner fa-spin text-4xl text-blue-900 mb-4"></i>
          <p className="text-gray-600">加载访客记录中...</p>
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
              className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <i className="fa-solid fa-tags mr-3"></i>
              <span>分类管理</span>
            </Link>
            <Link 
              to="/admin/visitor-records" 
              className="flex items-center px-4 py-3 text-blue-900 bg-blue-50 rounded-lg font-medium"
            >
              <i className="fa-solid fa-chart-line mr-3"></i>
              <span>访客记录</span>
            </Link>
          </nav>
        </aside>
        
        {/* 主要内容 */}
        <main className="flex-1 p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">访客记录</h2>
            <p className="text-gray-600">查看和分析网站访客的行为记录</p>
          </div>
          
          {/* 数据统计卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">总访问量</p>
                  <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats?.totalVisits || 0}</h3>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                  <i className="fa-solid fa-eye text-xl"></i>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">独立访客</p>
                  <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats?.uniqueVisitors || 0}</h3>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <i className="fa-solid fa-user-group text-xl"></i>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">记录总数</p>
                  <h3 className="text-3xl font-bold text-gray-900 mt-1">{records.length}</h3>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                  <i className="fa-solid fa-file-lines text-xl"></i>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">页面数</p>
                  <h3 className="text-3xl font-bold text-gray-900 mt-1">
                    {stats?.pageViews ? Object.keys(stats.pageViews).length : 0}
                  </h3>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                  <i className="fa-solid fa-window-maximize text-xl"></i>
                </div>
              </div>
            </div>
          </div>
          
          {/* 图表区域 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">页面访问量</h3>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={getPageViewsData()}>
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
                <h3 className="text-lg font-semibold text-gray-900">操作类型分布</h3>
              </div>
              <div className="h-64 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={getActionTypeData()}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {getActionTypeData().map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          
          {/* 操作栏 */}
          <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full md:w-auto">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="搜索记录..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <i className="fa-solid fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              </div>
              
              <div className="flex gap-2 w-full">
                <input
                  type="date"
                  className="w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                  placeholder="开始日期"
                />
                <input
                  type="date"
                  className="w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  placeholder="结束日期"
                />
              </div>
            </div>
            
            <button 
              onClick={loadRecords}
              className="px-5 py-2 bg-blue-900 text-white rounded-lg font-medium flex items-center transition-colors hover:bg-blue-800 w-full md:w-auto justify-center"
            >
              <i className="fa-solid fa-arrows-rotate mr-2"></i>
              <span>刷新记录</span>
            </button>
          </div>
          
          {/* 访客记录列表 */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      时间
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      IP地址
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      页面
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      操作
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      语言
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      详情
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredRecords.length > 0 ? (
                    filteredRecords.map((record) => (
                      <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(record.timestamp).toLocaleString('zh-CN')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {record.ipAddress}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">
                          {record.page}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            record.action === 'page_view' ? 'bg-blue-100 text-blue-800' :
                            record.action === 'product_view' ? 'bg-green-100 text-green-800' :
                            record.action === 'search' ? 'bg-purple-100 text-purple-800' :
                            'bg-orange-100 text-orange-800'
                          }`}>
                            {record.action === 'page_view' ? '页面浏览' : 
                             record.action === 'product_view' ? '产品查看' : 
                             record.action === 'search' ? '搜索' : 
                             record.action === 'language_change' ? '语言切换' : record.action}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {record.language === 'zh' ? '中文' : 'English'}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 max-w-xs">
                          {record.details ? (
                            <div className="whitespace-pre-wrap">
                              {Object.entries(record.details).map(([key, value], index) => (
                                <div key={index}>{key}: {JSON.stringify(value)}</div>
                              ))}
                            </div>
                          ) : (
                            '-'
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="px-6 py-10 text-center text-gray-500">
                        {isLoading ? '加载中...' : '没有找到匹配的记录'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* 分页控制 */}
          {filteredRecords.length > 0 && (
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600">
                显示 <span className="font-medium">1</span> 到 <span className="font-medium">{filteredRecords.length}</span> 条，共 <span className="font-medium">{filteredRecords.length}</span> 条记录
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

export default AdminVisitorRecords;