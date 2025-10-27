import { useLang } from '@/contexts/langContext';
import { Link } from 'react-router-dom';

const Footer = () => {
  const { t } = useLang();
  
  const quickLinks = [
    { name: t('navHome'), href: '/' },
    { name: t('navProducts'), href: '/products' },
    { name: t('navAbout'), href: '/about' },
    { name: t('navContact'), href: '/contact' }
  ];
  
  const productCategories = [
    { name: 'R系列斜齿轮减速机', href: '/products?type=R' },
    { name: 'S系列斜齿轮蜗杆减速机', href: '/products?type=S' },
    { name: 'K系列斜齿轮锥齿轮减速机', href: '/products?type=K' },
    { name: 'P系列行星齿轮减速机', href: '/products?type=P' }
  ];

  const contactInfo = [
    { 
      icon: 'fa-map-marker-alt', 
      content: '中国江苏省无锡市新区长江北路123号' 
    },
    { 
      icon: 'fa-envelope', 
       content: 'info@wgt.com' 
    },
    { 
      icon: 'fa-phone', 
      content: '+86 510 8888 8888' 
    }
  ];

  return (
    <footer className="bg-blue-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* 公司信息 */}
           <div>
              <div className="flex items-center mb-6">
                <div className="h-10 w-10 bg-white rounded-lg flex items-center justify-center mr-3">
                  <span className="text-blue-900 font-bold text-xl">WG</span>
                </div>
                <span className="text-xl font-bold text-white">WGT</span>
              </div>
              <p className="text-blue-100 mb-6">
                专业减速机解决方案提供商，15年专注于高品质减速机研发与制造，为全球客户提供可靠的工业传动产品。
              </p>
            <div className="flex space-x-4">
              {['fa-linkedin', 'fa-facebook', 'fa-twitter', 'fa-instagram'].map((icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 bg-blue-800 hover:bg-orange-500 text-white rounded-full flex items-center justify-center transition-colors duration-300"
                  aria-label={`Follow us on ${icon.split('-')[1]}`}
                >
                  <i className={`fa-brands ${icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* 快速链接 */}
          <div>
            <h3 className="text-lg font-bold mb-6">快速链接</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.href}
                    className="text-blue-100 hover:text-orange-500 transition-colors duration-300 flex items-center"
                  >
                    <i className="fa-solid fa-chevron-right text-xs mr-2"></i>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 产品分类 */}
          <div>
            <h3 className="text-lg font-bold mb-6">产品分类</h3>
            <ul className="space-y-3">
              {productCategories.map((category, index) => (
                <li key={index}>
                  <Link 
                    to={category.href}
                    className="text-blue-100 hover:text-orange-500 transition-colors duration-300 flex items-center"
                  >
                    <i className="fa-solid fa-chevron-right text-xs mr-2"></i>
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 联系信息 */}
          <div>
            <h3 className="text-lg font-bold mb-6">联系我们</h3>
            <ul className="space-y-4">
              {contactInfo.map((info, index) => (
                <li key={index} className="flex items-start">
                  <i className={`fa-solid text-orange-500 mr-3 mt-1 ${info.icon}`}></i>
                  <span className="text-blue-100">{info.content}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 底部版权信息 */}
        <div className="border-t border-blue-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-blue-200 text-sm mb-4 md:mb-0">
              {t('footerRights')}
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-blue-200 hover:text-orange-500 text-sm transition-colors">
                隐私政策
              </a>
              <a href="#" className="text-blue-200 hover:text-orange-500 text-sm transition-colors">
                使用条款
              </a>
              <a href="#" className="text-blue-200 hover:text-orange-500 text-sm transition-colors">
                Cookie政策
              </a>
              <a 
                href="/admin/login" 
                className="text-blue-200 hover:text-orange-500 text-sm transition-colors"
              >
                管理员登录
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;