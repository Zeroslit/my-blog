// src/context/ThemeContext.js
// 主题上下文：浅色 / 暗色模式切换，偏好保存到 localStorage
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { STORAGE_KEYS, loadJSON, saveJSON } from '../utils/helpers';

const ThemeContext = createContext(null);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme 必须在 ThemeProvider 内部使用');
  }
  return ctx;
}

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    const saved = loadJSON(STORAGE_KEYS.THEME, 'light');
    return saved === 'dark' ? 'dark' : 'light';
  });

  // 把当前主题写到 <html data-theme="...">，供全局 CSS 变量使用
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
    saveJSON(STORAGE_KEYS.THEME, mode);
  }, [mode]);

  const toggleTheme = useCallback(() => {
    setMode((m) => (m === 'dark' ? 'light' : 'dark'));
  }, []);

  const value = {
    mode,
    isDark: mode === 'dark',
    toggleTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export default ThemeContext;
