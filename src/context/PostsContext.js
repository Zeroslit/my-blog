// src/context/PostsContext.js
// 文章上下文：文章列表、发布、编辑、删除，数据持久化到 localStorage
import React, { createContext, useContext, useState, useCallback } from 'react';
import { mockPosts } from '../api/mockData';
import { STORAGE_KEYS, loadJSON, saveJSON, formatDateTime } from '../utils/helpers';
import { useAuth } from './AuthContext';

const PostsContext = createContext(null);

export function usePosts() {
  const ctx = useContext(PostsContext);
  if (!ctx) {
    throw new Error('usePosts 必须在 PostsProvider 内部使用');
  }
  return ctx;
}

export function PostsProvider({ children }) {
  const { user } = useAuth();
  const [posts, setPosts] = useState(() => loadJSON(STORAGE_KEYS.POSTS, mockPosts));

  const persistPosts = useCallback((nextPosts) => {
    setPosts(nextPosts);
    saveJSON(STORAGE_KEYS.POSTS, nextPosts);
  }, []);

  // 根据 id 查找文章
  const getPost = useCallback((id) => posts.find((p) => String(p.id) === String(id)), [posts]);

  // 发布新文章
  const addPost = useCallback(
    (data) => {
      const now = new Date();
      const post = {
        id: String(now.getTime()),
        title: data.title.trim(),
        author: user?.nickname || user?.username || '匿名用户',
        authorId: user?.id || 'anonymous',
        date: formatDateTime(now),
        category: data.category,
        tags: Array.isArray(data.tags) ? data.tags : [],
        summary: (data.summary || '').trim(),
        content: data.content || '',
        views: 0,
      };
      persistPosts([post, ...posts]);
      return post;
    },
    [posts, user, persistPosts]
  );

  // 编辑文章
  const updatePost = useCallback(
    (id, patch) => {
      const nextPosts = posts.map((p) =>
        String(p.id) === String(id) ? { ...p, ...patch, id: p.id } : p
      );
      persistPosts(nextPosts);
      return nextPosts.find((p) => String(p.id) === String(id)) || null;
    },
    [posts, persistPosts]
  );

  // 删除文章
  const deletePost = useCallback(
    (id) => {
      persistPosts(posts.filter((p) => String(p.id) !== String(id)));
    },
    [posts, persistPosts]
  );

  // 判断是否有权限编辑/删除某篇文章：作者本人或管理员
  const canEditPost = useCallback(
    (post) => {
      if (!user || !post) return false;
      return user.id === post.authorId || user.role === 'admin';
    },
    [user]
  );

  const value = {
    posts,
    getPost,
    addPost,
    updatePost,
    deletePost,
    canEditPost,
  };

  return <PostsContext.Provider value={value}>{children}</PostsContext.Provider>;
}

export default PostsContext;
