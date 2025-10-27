import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from 'sonner';
import App from "./App";
import { LangProvider } from "./contexts/langContext";
import { AuthProvider } from "./contexts/authContext";
import "./index.css";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element not found");
}

// 确保createRoot正确执行
try {
  const root = createRoot(rootElement);
  root.render(
    <StrictMode>
      <LangProvider>
        <AuthProvider>
          <BrowserRouter>
            <App />
            <Toaster />
          </BrowserRouter>
        </AuthProvider>
      </LangProvider>
    </StrictMode>
  );
} catch (error) {
  console.error("Failed to render application:", error);
  if (rootElement) {
    rootElement.innerHTML = `<div class="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-800 p-4">
      <i class="fas fa-exclamation-circle text-4xl text-red-500 mb-4"></i>
      <h1 class="text-2xl font-bold mb-2">网站加载失败</h1>
      <p class="text-gray-600 mb-6">我们正在修复问题，请稍后再试</p>
      <button class="px-6 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors" onclick="location.reload()">
        刷新页面
      </button>
    </div>`;
  }
}
