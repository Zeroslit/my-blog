// src/context/AuthContext.js
// 用户认证上下文：登录、注册、退出、个人资料更新
// 用户数据与登录状态持久化到 localStorage / sessionStorage
import React, { createContext, useContext, useState, useCallback } from 'react';
import { mockUsers, defaultAboutInfoTemplate } from '../api/mockData';
import { STORAGE_KEYS, loadJSON, saveJSON } from '../utils/helpers';

const AuthContext = createContext(null);

// 自定义 Hook：在组件中方便地获取认证信息
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth 必须在 AuthProvider 内部使用');
  }
  return ctx;
}

// 读取已保存的登录用户 id（localStorage 表示“记住我”，sessionStorage 表示本次会话）
function readStoredUserId() {
  try {
    return (
      window.localStorage.getItem(STORAGE_KEYS.CURRENT_USER) ||
      window.sessionStorage.getItem(STORAGE_KEYS.CURRENT_USER) ||
      null
    );
  } catch (e) {
    return null;
  }
}

export function AuthProvider({ children }) {
  // 全部用户（Mock 用户 + 新注册用户）
  const [users, setUsers] = useState(() => loadJSON(STORAGE_KEYS.USERS, mockUsers));
  // 当前登录用户 id
  const [currentUserId, setCurrentUserId] = useState(readStoredUserId);

  const currentUser = users.find((u) => u.id === currentUserId) || null;

  // 保存用户列表到 state 和 localStorage
  const persistUsers = useCallback((nextUsers) => {
    setUsers(nextUsers);
    saveJSON(STORAGE_KEYS.USERS, nextUsers);
  }, []);

  // 写入登录状态
  const writeSession = useCallback((userId, remember) => {
    try {
      window.localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      window.sessionStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      if (remember) {
        window.localStorage.setItem(STORAGE_KEYS.CURRENT_USER, userId);
      } else {
        window.sessionStorage.setItem(STORAGE_KEYS.CURRENT_USER, userId);
      }
    } catch (e) {
      console.warn('保存登录状态失败:', e);
    }
    setCurrentUserId(userId);
  }, []);

  // 登录：校验用户名和密码（Mock 数据）
  const login = useCallback(
    (username, password, remember = true) => {
      const name = String(username || '').trim().toLowerCase();
      const found = users.find((u) => u.username.toLowerCase() === name);
      if (!found || found.password !== password) {
        return { ok: false, message: '用户名或密码错误，请重新输入' };
      }
      writeSession(found.id, remember);
      return { ok: true, user: found };
    },
    [users, writeSession]
  );

  // 注册：用户名不能重复，注册成功后自动登录
  const register = useCallback(
    ({ username, nickname, password }) => {
      const name = String(username || '').trim();
      if (users.some((u) => u.username.toLowerCase() === name.toLowerCase())) {
        return { ok: false, message: '该用户名已被注册，请换一个' };
      }
      const newUser = {
        id: `u${Date.now()}`,
        username: name,
        password,
        nickname: nickname || name,
        role: 'user',
        about: {
          ...defaultAboutInfoTemplate,
          name: nickname || name,
          intro: '这个人很神秘，什么也没留下。',
        },
      };
      const nextUsers = [...users, newUser];
      persistUsers(nextUsers);
      writeSession(newUser.id, true);
      return { ok: true, user: newUser };
    },
    [users, persistUsers, writeSession]
  );

  // 退出登录
  const logout = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      window.sessionStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    } catch (e) {
      console.warn('清除登录状态失败:', e);
    }
    setCurrentUserId(null);
  }, []);

  // 更新当前用户的个人资料
  const updateProfile = useCallback(
    (values) => {
      if (!currentUser) return { ok: false, message: '请先登录' };
      const nextUsers = users.map((u) => {
        if (u.id !== currentUser.id) return u;
        return {
          ...u,
          about: { ...u.about, ...values },
        };
      });
      persistUsers(nextUsers);
      return { ok: true };
    },
    [users, currentUser, persistUsers]
  );

  const value = {
    user: currentUser,
    users,
    isLoggedIn: !!currentUser,
    isAdmin: currentUser?.role === 'admin',
    login,
    register,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;
