import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useEffect } from "react";

// Empty component
export function Empty() {
  const navigate = useNavigate();
  
  useEffect(() => {
    // 提示用户并在2秒后跳转到首页
    toast.info('页面正在建设中，即将为您跳转到首页...');
    const timer = setTimeout(() => {
      navigate('/');
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [navigate]);
  
  return (
    <div className={cn("flex flex-col h-full items-center justify-center p-6 bg-gray-50")}>
      <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center mb-6">
        <i className="fa-solid fa-clock text-4xl text-blue-700"></i>
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">页面正在建设中</h2>
      <p className="text-gray-600 mb-8 text-center max-w-md">
        我们正在努力开发这个页面，敬请期待！
      </p>
      <button
        onClick={() => navigate('/')}
        className="px-6 py-2 bg-blue-900 hover:bg-blue-800 text-white font-medium rounded-lg transition-colors"
      >
        返回首页
      </button>
    </div>
  );
}