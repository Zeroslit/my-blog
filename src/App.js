// src/App.js
// 应用根组件：初始化 Mock 数据、组合全局 Context、配置 Ant Design 主题与路由
import React, { useEffect, useMemo } from 'react';
import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { ConfigProvider, theme, Layout, App as AntdApp } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { PostsProvider } from './context/PostsContext';
import Header from './components/Header';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import PostDetail from './pages/PostDetail';
import Auth from './pages/Auth';
import WritePost from './pages/WritePost';
import Archive from './pages/Archive';
import About from './pages/About';
import NotFound from './pages/NotFound';
import { mockUsers, mockPosts } from './api/mockData';
import { STORAGE_KEYS, SEED_VERSION, saveJSON } from './utils/helpers';
import './App.css';

const { Content } = Layout;

// ---------- 1. 首次启动时把 Mock 数据写入 localStorage ----------
// 之后所有增删改查都基于 localStorage，刷新页面数据不会丢失
function seedMockData() {
  try {
    const version = window.localStorage.getItem(STORAGE_KEYS.SEED_VERSION);
    if (version !== SEED_VERSION) {
      // 首次运行或 Mock 数据结构升级：重置为最新的 Mock 数据
      saveJSON(STORAGE_KEYS.USERS, mockUsers);
      saveJSON(STORAGE_KEYS.POSTS, mockPosts);
      window.localStorage.setItem(STORAGE_KEYS.SEED_VERSION, SEED_VERSION);
    } else {
      // 版本一致但某一项被误删时，补回默认数据
      if (!window.localStorage.getItem(STORAGE_KEYS.USERS)) {
        saveJSON(STORAGE_KEYS.USERS, mockUsers);
      }
      if (!window.localStorage.getItem(STORAGE_KEYS.POSTS)) {
        saveJSON(STORAGE_KEYS.POSTS, mockPosts);
      }
    }
  } catch (e) {
    console.warn('初始化 Mock 数据失败:', e);
  }
}
seedMockData();

// ---------- 2. 路由切换后回到页面顶部 ----------
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// ---------- 3. 公共布局：Header + 内容区(Outlet) + Footer ----------
const MainLayout = () => (
  <Layout className="app-layout">
    <Header />
    <Content className="app-content">
      <Outlet />
    </Content>
    <Footer />
  </Layout>
);

// ---------- 4. 路由表 ----------
// PrivateRoute 负责路由守卫：未登录访问受保护页面时跳转到 /auth，
// 并把原地址记录在 state.from 中，登录成功后返回原页面。
const AppRoutes = () => (
  <Routes>
    <Route element={<MainLayout />}>
      {/* 公开页面 */}
      <Route index element={<Home />} />
      <Route path="/post/:id" element={<PostDetail />} />
      <Route path="/auth" element={<Auth />} />

      {/* 需要登录的页面（路由守卫） */}
      <Route
        path="/write"
        element={
          <PrivateRoute>
            <WritePost />
          </PrivateRoute>
        }
      />
      <Route
        path="/write/:id"
        element={
          <PrivateRoute>
            <WritePost />
          </PrivateRoute>
        }
      />
      <Route
        path="/archive"
        element={
          <PrivateRoute>
            <Archive />
          </PrivateRoute>
        }
      />
      <Route
        path="/about"
        element={
          <PrivateRoute>
            <About />
          </PrivateRoute>
        }
      />

      {/* 404 页面 */}
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);

// ---------- 5. 主题配置 + 全局 Provider ----------
// 路由 basename：本地开发时 PUBLIC_URL 为空，basename 取 "/"；
// 部署到子路径（如 GitHub Pages 的 https://<user>.github.io/my-blog/）时，
// 构建产物里的 PUBLIC_URL 为 "/my-blog"，basename 与之保持一致，路由才能正确匹配。
const ROUTER_BASENAME = (process.env.PUBLIC_URL || '/').replace(/\/+$/, '') || '/';

const ThemedApp = () => {
  const { isDark } = useTheme();

  // Ant Design 主题：浅色 / 暗色算法切换 + 全局主色调
  const antdTheme = useMemo(
    () => ({
      algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
      token: {
        colorPrimary: '#6366f1',
        colorInfo: '#6366f1',
        colorLink: '#6366f1',
        borderRadius: 8,
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Arial, sans-serif",
      },
      components: {
        Layout: {
          headerBg: isDark ? '#141414' : '#ffffff',
          bodyBg: isDark ? '#0d0e12' : '#f5f7fb',
          footerBg: isDark ? '#141414' : '#ffffff',
        },
      },
    }),
    [isDark]
  );

  return (
    <ConfigProvider locale={zhCN} theme={antdTheme}>
      {/* AntdApp 提供 message / modal 的上下文，保证它们跟随主题变化 */}
      <AntdApp>
        <AuthProvider>
          <PostsProvider>
            <BrowserRouter basename={ROUTER_BASENAME}>
              <ScrollToTop />
              <AppRoutes />
            </BrowserRouter>
          </PostsProvider>
        </AuthProvider>
      </AntdApp>
    </ConfigProvider>
  );
};

const App = () => (
  <ThemeProvider>
    <ThemedApp />
  </ThemeProvider>
);

export default App;
