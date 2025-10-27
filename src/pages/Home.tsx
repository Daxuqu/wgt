import React, { useEffect } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ProductsSection from '@/components/ProductsSection';
import AboutSection from '@/components/AboutSection';
import CaseStudiesSection from '@/components/CaseStudiesSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { useAuth } from '@/hooks/useAuth';

const Home: React.FC = () => {
  const { isAuthenticated } = useAuth();
  
  // 当用户已认证时，在控制台显示提示信息
  useEffect(() => {
    if (isAuthenticated) {
      console.log('管理员已登录，可以访问 /admin/dashboard 进入后台管理系统');
    }
  }, [isAuthenticated]);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ProductsSection />
        <AboutSection />
        <CaseStudiesSection />
        <ContactSection />
        
        {/* 管理员登录提示区域 - 只在未登录状态下显示 */}
        {!isAuthenticated && (
          <section className="py-12 bg-blue-50">
            <div className="container mx-auto px-4 md:px-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-blue-100 max-w-3xl mx-auto text-center">
                <h3 className="text-xl font-bold text-blue-900 mb-3">管理员入口</h3>
                <p className="text-gray-600 mb-4">您可以通过以下按钮进入网站后台管理系统</p>
                <a 
                  href="/admin/login" 
                  className="inline-flex items-center px-6 py-3 bg-blue-900 hover:bg-blue-800 text-white font-medium rounded-full transition-colors"
                >
                  <i className="fa-solid fa-lock mr-2"></i>
                  进入管理后台
                </a>
                <p className="text-gray-500 text-sm mt-4">
                  账号: admin | 密码: password
                </p>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Home;