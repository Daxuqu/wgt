import React, { createContext, useState, useContext, ReactNode } from "react";

// 定义支持的语言类型
type Language = 'zh' | 'en';

// 定义翻译内容接口
interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}

// 创建语言上下文类型
interface LangContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

// 翻译内容
const translations: Translations = {
  // 导航
  navHome: { zh: '首页', en: 'Home' },
  navProducts: { zh: '产品中心', en: 'Products' },
  navAbout: { zh: '关于我们', en: 'About Us' },
  navContact: { zh: '联系我们', en: 'Contact' },
  
  // 英雄区域
  heroTitle: { 
    zh: '专业减速机解决方案提供商', 
    en: 'Professional Reducer Solutions Provider' 
  },
  heroSubtitle: { 
    zh: '15年专注于高品质减速机研发与制造', 
    en: '15 Years Focused on High Quality Reducer R&D and Manufacturing' 
  },
  heroBtn: { zh: '了解更多', en: 'Learn More' },
  
  // 产品区域
  productsTitle: { zh: '我们的产品', en: 'Our Products' },
  productsSubtitle: { zh: '为您的工业需求提供完美的减速解决方案', en: 'Perfect Reduction Solutions for Your Industrial Needs' },
  
  // 关于我们
  aboutTitle: { zh: '关于我们', en: 'About Us' },
  aboutSubtitle: { zh: '专业、创新、可靠的减速机制造商', en: 'Professional, Innovative, Reliable Reducer Manufacturer' },
  
  // 案例研究
  casesTitle: { zh: '成功案例', en: 'Success Cases' },
  casesSubtitle: { zh: '我们的减速机在各行业的应用', en: 'Applications of Our Reducers in Various Industries' },
  
  // 联系我们
  contactTitle: { zh: '联系我们', en: 'Contact Us' },
  contactSubtitle: { zh: '如需了解更多信息，请随时与我们联系', en: 'Please Feel Free to Contact Us for More Information' },
  
  // 页脚
  footerRights: { zh: '© 2025 WGT. 保留所有权利。', en: '© 2025 WGT. All Rights Reserved.' },
  
  // 产品名称
  gearReducer: { zh: '齿轮减速机', en: 'Gear Reducer' },
  wormReducer: { zh: '蜗杆减速机', en: 'Worm Reducer' },
  planetaryReducer: { zh: '行星减速机', en: 'Planetary Reducer' },
  helicalReducer: { zh: '斜齿轮减速机', en: 'Helical Reducer' },
};

// 创建上下文
export const LangContext = createContext<LangContextType | undefined>(undefined);

// 语言提供者组件
export const LangProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('zh');

  // 翻译函数
  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  // 语言切换处理函数
  const changeLang = (newLang: Language) => {
    if (newLang !== lang) {
      setLang(newLang);
    }
  };

  return (
    <LangContext.Provider value={{ lang, setLang: changeLang, t }}>
      {children}
    </LangContext.Provider>
  );
};

// 自定义钩子，方便使用语言上下文
export const useLang = () => {
  const context = useContext(LangContext);
  if (context === undefined) {
    throw new Error('useLang must be used within a LangProvider');
  }
  return context;
};