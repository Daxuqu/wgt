import React, { createContext, useState, useEffect } from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  user: {
    username: string;
    role: string;
  } | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

// 创建上下文
export const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  user: null,
  login: () => false,
  logout: () => {},
});

// 模拟管理员账号（实际项目中应该从API获取）
const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "password",
  role: "admin",
};

// 认证提供者组件
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ username: string; role: string } | null>(null);

  // 检查本地存储中的认证状态
  useEffect(() => {
    const savedAuth = localStorage.getItem("auth");
    if (savedAuth) {
      try {
        const authData = JSON.parse(savedAuth);
        setIsAuthenticated(true);
        setUser(authData.user);
      } catch (error) {
        console.error("Failed to parse auth data", error);
        localStorage.removeItem("auth");
      }
    }
  }, []);

  // 登录方法
  const login = (username: string, password: string): boolean => {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      const authData = {
        isAuthenticated: true,
        user: {
          username: ADMIN_CREDENTIALS.username,
          role: ADMIN_CREDENTIALS.role,
        },
      };
      
      setIsAuthenticated(true);
      setUser(authData.user);
      localStorage.setItem("auth", JSON.stringify(authData));
      return true;
    }
    return false;
  };

  // 注销方法
  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem("auth");
  };

  return React.createElement(
    AuthContext.Provider,
    { value: { isAuthenticated, user, login, logout } },
    children
  );
};