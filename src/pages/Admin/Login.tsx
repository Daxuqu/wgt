import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../../hooks/useAuth';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username || !password) {
      toast.error('请输入用户名和密码');
      return;
    }
    
    setIsLoading(true);
    
    // 模拟网络请求延迟
    setTimeout(() => {
      const success = login(username, password);
      
      if (success) {
        toast.success('登录成功，欢迎回来！');
        navigate('/admin/dashboard');
      } else {
        toast.error('用户名或密码错误');
      }
      
      setIsLoading(false);
    }, 1000);
  };
  
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="flex items-center justify-center">
            <div className="h-12 w-12 bg-blue-900 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-2xl">WG</span>
            </div>
            <span className="text-2xl font-bold text-blue-900">WGT 管理系统</span>
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            管理员登录
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            请输入您的用户名和密码以访问管理系统
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <input type="hidden" name="remember" defaultValue="true" />
          <div className="rounded-md -space-y-px">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                用户名
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                className="w-full px-3 py-3 rounded-lg border border-gray-300 focus:ring-blue-900 focus:border-blue-900 transition-colors outline-none"
                placeholder="请输入用户名"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="mt-4">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                密码
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="w-full px-3 py-3 rounded-lg border border-gray-300 focus:ring-blue-900 focus:border-blue-900 transition-colors outline-none"
                placeholder="请输入密码"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-blue-900 focus:ring-blue-900 border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                记住我
              </label>
            </div>
            
            <div className="text-sm">
              <a href="#" className="font-medium text-blue-900 hover:text-blue-700">
                忘记密码？
              </a>
            </div>
          </div>
          
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-900 transition-colors"
            >
              {isLoading ? (
                <>
                  <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                  <span>登录中...</span>
                </>
              ) : (
                <>
                  <span>登录</span>
                  <i className="fa-solid fa-arrow-right ml-2"></i>
                </>
              )}
            </button>
          </div>
        </form>
        
        <div className="text-center text-sm bg-blue-50 p-4 rounded-lg border border-blue-100 mt-6">
          <h4 className="font-medium text-blue-900 mb-2">管理员账号信息</h4>
          <p className="mb-1">用户名：admin</p>
          <p>密码：password</p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;