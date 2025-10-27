import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { visitorRecordData } from '../mocks/visitorRecords';

// 获取用户IP地址（模拟）
const getIpAddress = (): string => {
  // 实际项目中应该通过API获取真实IP
  return `192.168.1.${Math.floor(Math.random() * 255) + 1}`;
};

// 获取用户代理信息
const getUserAgent = (): string => {
  return navigator.userAgent;
};

// 获取引用页面
const getReferrer = (): string | undefined => {
  return document.referrer || undefined;
};

export const useVisitorTracking = () => {
  const location = useLocation();
  const lang = 'zh'; // 临时默认值
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    // 记录页面访问
    const recordPageVisit = () => {
      visitorRecordData.addRecord({
        timestamp: new Date().toISOString(),
        ipAddress: getIpAddress(),
        userAgent: getUserAgent(),
        page: location.pathname,
        action: 'page_view',
        language: lang,
        referrer: getReferrer()
      });
      
      // 重置计时器
      startTimeRef.current = Date.now();
    };

    // 初始页面加载时记录
    recordPageVisit();

    // 监听页面关闭事件，记录停留时间
    const handleBeforeUnload = () => {
      const duration = Math.floor((Date.now() - startTimeRef.current) / 1000);
      // 这里可以发送最终停留时间到服务器
      console.log(`Page ${location.pathname} visit duration: ${duration} seconds`);
    };

    // 添加事件监听器
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      // 清理事件监听器
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [location.pathname]);

  // 记录产品查看
  const trackProductView = (productId: string, productName: string) => {
    visitorRecordData.addRecord({
      timestamp: new Date().toISOString(),
      ipAddress: getIpAddress(),
      userAgent: getUserAgent(),
      page: location.pathname,
      action: 'product_view',
      details: { productId, productName },
      language: lang
    });
  };

  // 记录搜索操作
  const trackSearch = (query: string) => {
    visitorRecordData.addRecord({
      timestamp: new Date().toISOString(),
      ipAddress: getIpAddress(),
      userAgent: getUserAgent(),
      page: location.pathname,
      action: 'search',
      details: { query },
      language: lang
    });
  };

  // 记录语言切换
  const trackLanguageChange = (fromLang: string, toLang: string) => {
    visitorRecordData.addRecord({
      timestamp: new Date().toISOString(),
      ipAddress: getIpAddress(),
      userAgent: getUserAgent(),
      page: location.pathname,
      action: 'language_change',
      details: { fromLang, toLang },
      language: toLang
    });
  };

  return {
    trackProductView,
    trackSearch,
    trackLanguageChange
  };
};