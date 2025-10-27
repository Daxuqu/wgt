// 产品数据模型
export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  features: string[];
}

// 分类数据模型
export interface Category {
  id: string;
  name: string;
}

// 模拟产品数据
export const products: Product[] = [
  {
    id: '1',
    name: 'R系列斜齿轮减速机',
    category: 'R',
             image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=helical%20gear%20reducer%2C%20industrial%20equipment%2C%20precision%20engineering&sign=19ca952a46dae210b5ef58020fb85af5',
            description: 'R系列斜齿轮减速机 - WGT专业生产高精度斜齿轮减速机，具有结构紧凑、体积小、重量轻、噪声低、效率高等特点，适用于各种工业传动系统。',
    features: ['传动比范围广', '高强度铝合金或铸铁箱体', '输出扭矩大', '安装方式多样']
  },
  {
    id: '2',
    name: 'S系列斜齿轮蜗杆减速机',
    category: 'S',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=helical%20worm%20gear%20reducer%2C%20industrial%20gearbox%2C%20engineering&sign=451608e6f9ec8d73b98c3c0b2f9b4143',
    description: 'S系列斜齿轮蜗杆减速机结合了斜齿轮和蜗杆传动的优点，具有结构紧凑、传动比大等特点。',
    features: ['传动比大：5-200', '运行平稳，噪音低', '承载能力强', '可自锁']
  },
  {
    id: '3',
    name: 'K系列斜齿轮锥齿轮减速机',
    category: 'K',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=bevel%20helical%20gear%20reducer%2C%20industrial%20transmission&sign=73bfa5fdd4b0b1196e99ff6dbb723968',
    description: 'K系列斜齿轮锥齿轮减速机采用螺旋锥齿轮和斜齿轮组合传动，输出轴与输入轴成90度角。',
    features: ['90度直角输出', '高精度硬齿面', '承载能力强', '效率高']
  },
  {
    id: '4',
    name: 'F系列平行轴斜齿轮减速机',
    category: 'F',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=parallel%20shaft%20helical%20gear%20reducer%2C%20industrial%20equipment&sign=d82779129a1dad99b9e77398dab2f49e',
    description: 'F系列平行轴斜齿轮减速机采用平行轴设计，具有结构简单、维护方便等特点。',
    features: ['平行轴设计', '模块化结构', '维护方便', '多种安装方式']
  },
  {
    id: '5',
    name: 'HB系列工业齿轮箱',
    category: 'HB',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=industrial%20gearbox%2C%20heavy%20duty%2C%20high%20power&sign=ecad1d4fc958a945d5db0373c32b587c',
    description: 'HB系列工业齿轮箱适用于重载、高功率传动场合，具有高强度、高可靠性等特点。',
    features: ['高强度铸铁箱体', '硬齿面齿轮', '承载能力强', '适用于恶劣环境']
  },
  {
    id: '6',
    name: 'P系列行星齿轮减速机',
    category: 'P',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=planetary%20gear%20reducer%2C%20precision%20engineering&sign=ef1adb44a980d5ff7a32822e8ccb6ae9',
    description: 'P系列行星齿轮减速机具有体积小、重量轻、传动效率高、承载能力大等特点。',
    features: ['体积小，重量轻', '传动效率高', '承载能力大', '高精度']
  },
  {
    id: '7',
    name: 'WP系列蜗轮箱',
    category: 'WP',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=worm%20gear%20box%2C%20industrial%20components&sign=77c603f6b9487a9ac1f114888cc3b556',
    description: 'WP系列蜗轮箱采用优质青铜蜗轮和合金钢蜗杆，具有结构紧凑、传动平稳等特点。',
    features: ['结构紧凑', '传动平稳', '噪音低', '可自锁']
  },
  {
    id: '8',
    name: 'NMRV系列铝壳减速机',
    category: 'NMRV',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=aluminum%20gearbox%2C%20lightweight%2C%20precision&sign=bc7b1fb5a1c2a949a099e1aedd000206',
    description: 'NMRV系列铝壳减速机采用铝合金外壳，重量轻、散热好，适用于各种轻载传动场合。',
    features: ['铝合金外壳', '重量轻', '散热好', '外观精美']
  },
  {
    id: '9',
    name: 'B/X摆线针轮减速机',
    category: 'BX',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=cycloidal%20pin%20gear%20reducer%2C%20industrial%20equipment&sign=0acd17e856d89ec0b583d42de3b3fa22',
    description: 'B/X摆线针轮减速机采用摆线针齿啮合，具有传动比大、效率高、体积小等特点。',
    features: ['传动比大', '效率高', '体积小', '寿命长']
  },
  {
    id: '10',
    name: 'ZQ ZD ZL ZS软齿面圆柱齿轮减速机',
    category: 'ZQZD',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=cylindrical%20gear%20reducer%2C%20soft%20tooth%20surface&sign=5363c9a161fd76ebc5abf7a1dbf6c488',
    description: 'ZQ/ZD/ZL/ZS系列软齿面圆柱齿轮减速机具有结构简单、维护方便等特点，适用于一般传动场合。',
    features: ['结构简单', '维护方便', '价格经济', '可靠性高']
  },
  {
    id: '11',
    name: 'ZSY ZLYJ DBY QJ ZD DC中硬齿面圆柱齿轮减速机',
    category: 'ZSY',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=cylindrical%20gear%20reducer%2C%20medium%20hard%20tooth&sign=5dc70fc63c2ac8a33f19af46d25fc425',
    description: '中硬齿面圆柱齿轮减速机适用于中等载荷传动场合，具有较高的承载能力和寿命。',
    features: ['中硬齿面', '承载能力较高', '寿命长', '适用范围广']
  },
  {
    id: '12',
    name: 'T系列螺旋锥齿轮减速机',
    category: 'T',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=spiral%20bevel%20gear%20reducer%2C%20precision%20engineering&sign=ce3badb245aef423437db161e6c08408',
    description: 'T系列螺旋锥齿轮减速机采用螺旋锥齿轮传动，输出轴与输入轴成90度角，传动平稳。',
    features: ['90度直角输出', '传动平稳', '噪音低', '效率高']
  },
  {
    id: '13',
    name: 'SWL JW JWB JWM系列蜗杆丝杆升降机千斤顶',
    category: 'SWL',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=screw%20jack%2C%20worm%20gear%20hoist&sign=95d951cd1eea1b05490b5d75f3a3ee6f',
    description: '蜗杆丝杆升降机千斤顶用于各种升降、推拉、翻转等场合，具有自锁功能。',
    features: ['结构紧凑', '自锁功能', '安装方便', '操作简单']
  },
  {
    id: '14',
    name: 'YHJ系列无重力混合机专用减速机',
    category: 'YHJ',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=special%20gearbox%20for%20mixer%2C%20industrial%20equipment&sign=7e58535d89d054747c44d0edc8cc1f75',
    description: 'YHJ系列减速机专为无重力混合机设计，具有高强度、高可靠性等特点。',
    features: ['高强度设计', '高可靠性', '专用于混合设备', '寿命长']
  },
  {
    id: '15',
    name: 'SMR系列轴装式减速机',
    category: 'SMR',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=shaft%20mounted%20gearbox%2C%20industrial%20components&sign=c821e6c276b4c778d9d4392e63fe984b',
    description: 'SMR系列轴装式减速机直接安装在工作机轴上，无需联轴器和链条，安装方便。',
    features: ['轴装式设计', '安装方便', '结构紧凑', '维护简单']
  },
  {
    id: '16',
    name: '交流电机',
    category: 'motor',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=ac%20motor%2C%20electric%20motor%2C%20industrial%20components&sign=570e73dfe06fe6650b7b700d02e27bae',
    description: '配套交流电机，与减速机组合使用，提供完整的动力解决方案。',
    features: ['高效节能', '运行稳定', '噪音低', '寿命长']
  }
];

// 模拟分类数据
export const categories: Category[] = [
  { id: 'R', name: 'R系列斜齿轮减速机' },
  { id: 'S', name: 'S系列斜齿轮蜗杆减速机' },
  { id: 'K', name: 'K系列斜齿轮锥齿轮减速机' },
  { id: 'F', name: 'F系列平行轴斜齿轮减速机' },
  { id: 'HB', name: 'HB系列工业齿轮箱' },
  { id: 'P', name: 'P系列行星齿轮减速机' },
  { id: 'WP', name: 'WP系列蜗轮箱' },
  { id: 'NMRV', name: 'NMRV系列铝壳减速机' },
  { id: 'BX', name: 'B/X摆线针轮减速机' },
  { id: 'ZQZD', name: 'ZQ ZD ZL ZS软齿面圆柱齿轮减速机' },
  { id: 'ZSY', name: 'ZSY ZLYJ DBY QJ ZD DC中硬齿面圆柱齿轮减速机' },
  { id: 'T', name: 'T系列螺旋锥齿轮减速机' },
  { id: 'SWL', name: 'SWL JW JWB JWM系列蜗杆丝杆升降机千斤顶' },
  { id: 'YHJ', name: 'YHJ系列无重力混合机专用减速机' },
  { id: 'SMR', name: 'SMR系列轴装式减速机' },
  { id: 'motor', name: '交流电机' }
];

// 模拟统计数据
export const stats = {
  totalProducts: products.length,
  totalCategories: categories.length,
  totalVisits: 2845,
  newInquiries: 42
};

// 产品数据管理工具
export const productData = {
  // 获取所有产品
  getAllProducts: (): Product[] => {
    const savedProducts = localStorage.getItem('products');
    return savedProducts ? JSON.parse(savedProducts) : products;
  },

  // 获取单个产品
  getProductById: (id: string): Product | undefined => {
    const allProducts = productData.getAllProducts();
    return allProducts.find(product => product.id === id);
  },

  // 添加产品
  addProduct: (product: Omit<Product, 'id'>): Product => {
    const allProducts = productData.getAllProducts();
    const newProduct = {
      ...product,
      id: Date.now().toString()
    };
    allProducts.push(newProduct);
    localStorage.setItem('products', JSON.stringify(allProducts));
    return newProduct;
  },

  // 更新产品
  updateProduct: (id: string, updatedProduct: Partial<Product>): Product | null => {
    const allProducts = productData.getAllProducts();
    const index = allProducts.findIndex(product => product.id === id);
    
    if (index !== -1) {
      allProducts[index] = {
        ...allProducts[index],
        ...updatedProduct
      };
      localStorage.setItem('products', JSON.stringify(allProducts));
      return allProducts[index];
    }
    
    return null;
  },

  // 删除产品
  deleteProduct: (id: string): boolean => {
    const allProducts = productData.getAllProducts();
    const filteredProducts = allProducts.filter(product => product.id !== id);
    
    if (filteredProducts.length !== allProducts.length) {
      localStorage.setItem('products', JSON.stringify(filteredProducts));
      return true;
    }
    
    return false;
  }
};

// 分类数据管理工具
export const categoryData = {
  // 获取所有分类
  getAllCategories: (): Category[] => {
    const savedCategories = localStorage.getItem('categories');
    return savedCategories ? JSON.parse(savedCategories) : categories;
  },

  // 添加分类
  addCategory: (category: Omit<Category, 'id'>): Category => {
    const allCategories = categoryData.getAllCategories();
    const newCategory = {
      ...category,
      id: category.name.substring(0, 2).toUpperCase()
    };
    allCategories.push(newCategory);
    localStorage.setItem('categories', JSON.stringify(allCategories));
    return newCategory;
  },

  // 更新分类
  updateCategory: (id: string, updatedCategory: Partial<Category>): Category | null => {
    const allCategories = categoryData.getAllCategories();
    const index = allCategories.findIndex(category => category.id === id);
    
    if (index !== -1) {
      allCategories[index] = {
        ...allCategories[index],
        ...updatedCategory
      };
      localStorage.setItem('categories', JSON.stringify(allCategories));
      return allCategories[index];
    }
    
    return null;
  },

  // 删除分类
  deleteCategory: (id: string): boolean => {
    const allCategories = categoryData.getAllCategories();
    const filteredCategories = allCategories.filter(category => category.id !== id);
    
    if (filteredCategories.length !== allCategories.length) {
      localStorage.setItem('categories', JSON.stringify(filteredCategories));
      return true;
    }
    
    return false;
  }
};