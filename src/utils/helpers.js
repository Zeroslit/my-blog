// src/utils/helpers.js
// 通用工具函数：本地存储、日期格式化、HTML 处理、分类颜色等

// ---------- localStorage 键名 ----------
export const STORAGE_KEYS = {
  USERS: 'blog_users',
  POSTS: 'blog_posts',
  CURRENT_USER: 'blog_current_user',
  THEME: 'blog_theme',
  SEED_VERSION: 'blog_seed_version',
};

// 数据结构版本号：修改 mockData 后可递增，使旧缓存自动重置
export const SEED_VERSION = 'v1';

// 读取 localStorage 中的 JSON，失败时返回默认值
export function loadJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    console.warn('读取本地存储失败:', key, e);
    return fallback;
  }
}

// 写入 JSON 到 localStorage
export function saveJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('写入本地存储失败:', key, e);
  }
}

// ---------- 日期时间工具 ----------
// 补零
const pad = (n) => String(n).padStart(2, '0');

// 把 Date 格式化为 'YYYY-MM-DD HH:mm:ss'（与 Mock 数据格式保持一致）
export function formatDateTime(date = new Date()) {
  // 字符串形式统一把 '-' 换成 '/'，兼容各浏览器对 'YYYY-MM-DD HH:mm:ss' 的解析
  const d = date instanceof Date ? date : new Date(String(date).replace(/-/g, '/'));
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

// 从 'YYYY-MM-DD HH:mm:ss' 中解析出日期信息
export function parseDateParts(dateStr) {
  const d = new Date(String(dateStr || '').replace(/-/g, '/'));
  const valid = !Number.isNaN(d.getTime());
  const date = valid ? d : new Date();
  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    hours: date.getHours(),
    minutes: date.getMinutes(),
    timestamp: date.getTime(),
  };
}

// 格式化为 'YYYY-MM-DD'
export function formatDate(dateStr) {
  const { year, month, day } = parseDateParts(dateStr);
  return `${year}-${pad(month)}-${pad(day)}`;
}

// 格式化为 'MM-DD HH:mm'
export function formatShort(dateStr) {
  const { month, day, hours, minutes } = parseDateParts(dateStr);
  return `${pad(month)}-${pad(day)} ${pad(hours)}:${pad(minutes)}`;
}

// 相对时间：刚刚 / x 分钟前 / x 小时前 / x 天前 / 日期
export function timeAgo(dateStr) {
  const { timestamp } = parseDateParts(dateStr);
  const diff = Date.now() - timestamp;
  if (diff < 0) return formatDate(dateStr);
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;
  if (diff < minute) return '刚刚';
  if (diff < hour) return `${Math.floor(diff / minute)} 分钟前`;
  if (diff < day) return `${Math.floor(diff / hour)} 小时前`;
  if (diff < 30 * day) return `${Math.floor(diff / day)} 天前`;
  return formatDate(dateStr);
}

// ---------- HTML / 文本工具 ----------
// 去掉 HTML 标签，得到纯文本（用于全文搜索、摘要、字数统计）
export function stripHtml(html = '') {
  return String(html)
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

// 截取摘要
export function getExcerpt(text = '', length = 80) {
  const plain = stripHtml(text);
  return plain.length > length ? `${plain.slice(0, length)}…` : plain;
}

// 统计正文字数（中英文混合粗略统计）
export function countWords(html = '') {
  return stripHtml(html).replace(/\s/g, '').length;
}

// 格式化数字：超过 1000 显示 1.2k
export function formatViews(num = 0) {
  return num >= 1000 ? `${(num / 1000).toFixed(1)}k` : String(num);
}

// ---------- 分类与头像配色 ----------
export const CATEGORY_COLORS = {
  技术: 'geekblue',
  旅行: 'cyan',
  美食: 'orange',
  读书: 'purple',
  随笔: 'magenta',
  生活: 'green',
};

export function getCategoryColor(category) {
  return CATEGORY_COLORS[category] || 'blue';
}

const AVATAR_COLORS = [
  '#6366f1',
  '#0ea5e9',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#8b5cf6',
  '#ec4899',
  '#14b8a6',
];

// 根据名字生成稳定的头像背景色
export function getAvatarColor(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) % 9973;
  }
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

// 取名字首字符作为头像文字
export function getInitial(name = '') {
  return String(name).trim().charAt(0).toUpperCase() || '?';
}
