// src/components/PrivateRoute/index.jsx
// 路由守卫：未登录时重定向到登录页，并记录来源页面，登录后可跳回
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * @param {React.ReactNode} children 需要保护的页面
 * @param {boolean} adminOnly 是否仅管理员可访问
 */
const PrivateRoute = ({ children, adminOnly = false }) => {
  const { user, isAdmin } = useAuth();
  const location = useLocation();

  // 未登录：跳转登录页，把当前访问位置存入 state.from
  if (!user) {
    return <Navigate to="/auth" replace state={{ from: location }} />;
  }

  // 已登录但不是管理员：访问管理员专属页面时跳回首页
  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PrivateRoute;
