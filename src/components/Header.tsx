import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '@/contexts/langContext';
import LangSwitcher from './LangSwitcher';

const Header = () => {
  const { t } = useLang();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  // 监听滚动事件，控制导航栏样式
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 导航菜单项
  const navItems = [
    { name: t('navHome'), href: '/' },
    { name: t('navProducts'), href: '/products' },
    { name: t('navAbout'), href: '/about' },
    { name: t('navContact'), href: '/contact' }
  ];
  
  // 判断当前活动的导航项
  const isActive = (href: string) => {
    return location.pathname === href;
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className={`h-10 w-10 ${isScrolled ? 'bg-blue-900' : 'bg-white'} rounded-lg flex items-center justify-center mr-3`}>
              <span className={`text-xl font-bold ${isScrolled ? 'text-white' : 'text-blue-900'}`}>WG</span>
            </div>
            <span className={`text-xl font-bold ${isScrolled ? 'text-blue-900' : 'text-white'}`}>WGT</span>
          </Link>
          
          {/* 桌面导航菜单 */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <Link
                key={index}
                to={item.href}
                className={`font-medium transition-colors duration-300 ${
                  isActive(item.href)
                    ? isScrolled ? 'text-blue-900' : 'text-white'
                    : isScrolled ? 'text-gray-600 hover:text-blue-900' : 'text-white/80 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            {/* 语言切换器 */}
            <div className="ml-4">
              <LangSwitcher />
            </div>
            
            {/* 联系按钮 */}
            <Link
              to="/contact"
              className={`hidden lg:block px-5 py-2 rounded-full font-medium transition-all duration-300 ${
                isScrolled 
                  ? 'bg-blue-900 text-white hover:bg-blue-800' 
                  : 'bg-white text-blue-900 hover:bg-white/90'
              }`}
            >
              {t('navContact')}
            </Link>
          </nav>
          
          {/* 移动端菜单按钮 */}
          <button
            className="md:hidden flex items-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <i className={`fa-solid text-xl ${isScrolled ? 'text-blue-900' : 'text-white'}`}>
              {isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'}
            </i>
          </button>
        </div>
      </div>
      
      {/* 移动端菜单 */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={`md:hidden overflow-hidden ${isScrolled ? 'bg-white' : 'bg-blue-900'}`}
          >
            <div className="container mx-auto px-4 py-4 space-y-3">
              {navItems.map((item, index) => (
                <Link
                  key={index}
                  to={item.href}
                  className={`block py-2 font-medium ${
                    isScrolled 
                      ? isActive(item.href) ? 'text-blue-900' : 'text-gray-600'
                      : isActive(item.href) ? 'text-white' : 'text-white/80'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* 管理员登录链接 */}
              <Link
                to="/admin/login"
                className={`block py-2 font-medium ${
                  isScrolled ? 'text-red-600' : 'text-orange-400'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <i className="fa-solid fa-lock mr-2"></i>
                管理员登录
              </Link>
              
              {/* 移动端语言切换器 */}
              <div className="pt-2 flex justify-center">
                <LangSwitcher />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;