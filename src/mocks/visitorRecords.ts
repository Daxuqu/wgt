// 访客记录数据模型
export interface VisitorRecord {
  id: string;
  timestamp: string;
  ipAddress: string;
  userAgent: string;
  page: string;
  action: string;
  details?: Record<string, any>;
  language: string;
  referrer?: string;
  duration?: number; // 停留时间（秒）
}

// 模拟访客记录数据
export const mockVisitorRecords: VisitorRecord[] = [
  {
    id: '1',
    timestamp: '2025-10-26T08:30:00Z',
    ipAddress: '192.168.1.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/96.0.4664.110 Safari/537.36',
    page: '/',
    action: 'page_view',
    language: 'zh',
    referrer: 'https://google.com'
  },
  {
    id: '2',
    timestamp: '2025-10-26T08:32:15Z',
    ipAddress: '192.168.1.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/96.0.4664.110 Safari/537.36',
    page: '/products',
    action: 'page_view',
    language: 'zh',
    duration: 135
  },
  {
    id: '3',
    timestamp: '2025-10-26T08:35:00Z',
    ipAddress: '192.168.1.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/96.0.4664.110 Safari/537.36',
    page: '/products/1',
    action: 'product_view',
    details: { productId: '1', productName: 'R系列斜齿轮减速机' },
    language: 'zh',
    duration: 240
  },
  {
    id: '4',
    timestamp: '2025-10-26T09:10:00Z',
    ipAddress: '192.168.1.2',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Safari/605.1.15',
    page: '/',
    action: 'page_view',
    language: 'en',
    referrer: 'https://linkedin.com'
  },
  {
    id: '5',
    timestamp: '2025-10-26T09:15:30Z',
    ipAddress: '192.168.1.2',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Safari/605.1.15',
    page: '/contact',
    action: 'page_view',
    language: 'en',
    duration: 90
  }
];

// 访客记录数据管理工具
export const visitorRecordData = {
  // 获取所有访客记录
  getAllRecords: (): VisitorRecord[] => {
    const savedRecords = localStorage.getItem('visitorRecords');
    return savedRecords ? JSON.parse(savedRecords) : mockVisitorRecords;
  },

  // 添加访客记录
  addRecord: (record: Omit<VisitorRecord, 'id'>): VisitorRecord => {
    const allRecords = visitorRecordData.getAllRecords();
    const newRecord = {
      ...record,
      id: Date.now().toString()
    };
    allRecords.push(newRecord);
    localStorage.setItem('visitorRecords', JSON.stringify(allRecords));
    return newRecord;
  },

  // 获取最近N条记录
  getRecentRecords: (limit: number = 50): VisitorRecord[] => {
    const allRecords = visitorRecordData.getAllRecords();
    return allRecords.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, limit);
  },

  // 获取统计数据
  getStats: () => {
    const allRecords = visitorRecordData.getAllRecords();
    const totalVisits = allRecords.filter(r => r.action === 'page_view').length;
    const uniqueVisitors = new Set(allRecords.map(r => r.ipAddress)).size;
    const pageViews = allRecords.reduce((acc, record) => {
      acc[record.page] = (acc[record.page] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    // 按日期统计
    const dailyStats = allRecords.reduce((acc, record) => {
      const date = new Date(record.timestamp).toLocaleDateString('zh-CN');
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return {
      totalVisits,
      uniqueVisitors,
      pageViews,
      dailyStats
    };
  }
};