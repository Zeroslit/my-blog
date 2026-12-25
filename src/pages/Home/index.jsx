// src/pages/Home/index.jsx
// 首页：Hero 搜索区 + 分类/标签筛选 + 文章卡片列表 + 分页
// 筛选条件同步到地址栏（?q=&category=&tag=&sort=&page=），刷新或返回时可保留状态
import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Row,
  Col,
  Input,
  Tag,
  Pagination,
  Empty,
  Button,
  Select,
  Segmented,
  Space,
  App as AntdApp,
} from 'antd';
import {
  SearchOutlined,
  EditOutlined,
  FireOutlined,
  ClearOutlined,
  ReadOutlined,
  TagsOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import PostCard from '../../components/PostCard';
import { usePosts } from '../../context/PostsContext';
import { useAuth } from '../../context/AuthContext';
import { categories } from '../../api/mockData';
import { stripHtml, parseDateParts } from '../../utils/helpers';
import './index.css';

const PAGE_SIZE = 6;

// 按逗号/空格拆分搜索词
function getKeywords(q) {
  return String(q || '')
    .toLowerCase()
    .split(/[\s,，]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

const Home = () => {
  const { posts } = usePosts();
  const { user } = useAuth();
  const { message } = AntdApp.useApp();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const tag = searchParams.get('tag') || '';
  const sort = searchParams.get('sort') || 'new';
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);

  const [keyword, setKeyword] = useState(q);

  // 地址栏 q 变化时同步输入框（例如点击“清空筛选”）
  useEffect(() => {
    setKeyword(q);
  }, [q]);

  // 更新 URL 参数；除 page 外其他筛选变化时回到第 1 页
  const updateParams = (patch) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(patch).forEach(([key, value]) => {
      if (value === '' || value === undefined || value === null) {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
    });
    if (!('page' in patch)) {
      next.delete('page');
    }
    setSearchParams(next);
  };

  // 热门标签（按出现次数取前 10 个）
  const hotTags = useMemo(() => {
    const map = {};
    posts.forEach((p) => (p.tags || []).forEach((t) => (map[t] = (map[t] || 0) + 1)));
    return Object.keys(map)
      .sort((a, b) => map[b] - map[a])
      .slice(0, 10);
  }, [posts]);

  // 筛选 + 排序
  const filteredPosts = useMemo(() => {
    const terms = getKeywords(q);
    let list = posts.filter((post) => {
      if (category && post.category !== category) return false;
      if (tag && !(post.tags || []).includes(tag)) return false;
      if (terms.length > 0) {
        const haystack = `${post.title} ${post.summary} ${post.category} ${(post.tags || []).join(
          ' '
        )} ${post.author} ${stripHtml(post.content)}`.toLowerCase();
        if (!terms.every((term) => haystack.includes(term))) return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sort === 'hot') return (b.views || 0) - (a.views || 0);
      const ta = parseDateParts(a.date).timestamp;
      const tb = parseDateParts(b.date).timestamp;
      return sort === 'old' ? ta - tb : tb - ta;
    });
    return list;
  }, [posts, q, category, tag, sort]);

  const total = filteredPosts.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pagePosts = filteredPosts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const hasFilter = !!(q || category || tag || sort !== 'new');

  const handleSearch = (value) => {
    const v = (value || '').trim();
    updateParams({ q: v });
    if (v) message.info(`搜索：${v}`);
  };

  const handleReset = () => {
    setKeyword('');
    setSearchParams(new URLSearchParams());
  };

  const handleTagClick = (t) => {
    updateParams({ tag: tag === t ? '' : t });
  };

  const handlePageChange = (p) => {
    updateParams({ page: p });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categoriesCount = new Set(posts.map((p) => p.category)).size;
  const authorsCount = new Set(posts.map((p) => p.author)).size;

  return (
    <div className="home-page">
      {/* Hero 区域 */}
      <section className="home-hero">
        <div className="home-hero-inner">
          <span className="hero-badge">
            <FireOutlined /> 记录技术与生活
          </span>
          <h1 className="hero-title">探索技术，记录生活</h1>
          <p className="hero-subtitle">
            这里是我的个人博客，分享前端学习笔记、旅行见闻、美食攻略与读书感悟。
          </p>

          <div className="hero-search">
            <Input.Search
              size="large"
              placeholder="搜索文章标题、内容、标签或作者…"
              enterButton={
                <Button type="primary" size="large" icon={<SearchOutlined />}>
                  搜索
                </Button>
              }
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onSearch={handleSearch}
              allowClear
              aria-label="搜索文章"
            />
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <FileTextOutlined />
              <strong>{posts.length}</strong>
              <span>篇文章</span>
            </div>
            <div className="hero-stat">
              <TagsOutlined />
              <strong>{categoriesCount}</strong>
              <span>个分类</span>
            </div>
            <div className="hero-stat">
              <ReadOutlined />
              <strong>{authorsCount}</strong>
              <span>位作者</span>
            </div>
          </div>
        </div>
      </section>

      <div className="home-container">
        {/* 筛选面板 */}
        <div className="filter-panel card-surface fade-in-up">
          <div className="filter-row">
            <span className="filter-label">分类</span>
            <Segmented
              value={category || 'all'}
              onChange={(value) => updateParams({ category: value === 'all' ? '' : value })}
              options={[
                { label: '全部', value: 'all' },
                ...categories.map((c) => ({ label: c, value: c })),
              ]}
            />
          </div>

          <div className="filter-row">
            <span className="filter-label">标签</span>
            <div className="filter-tags">
              {hotTags.map((t) => (
                <Tag.CheckableTag
                  key={t}
                  checked={tag === t}
                  onChange={() => handleTagClick(t)}
                  className="filter-tag"
                >
                  #{t}
                </Tag.CheckableTag>
              ))}
            </div>
          </div>

          <div className="filter-toolbar">
            <span className="filter-result">
              共找到 <strong>{total}</strong> 篇文章
              {q && (
                <>
                  ，关键词「<strong>{q}</strong>」
                </>
              )}
            </span>
            <Space wrap>
              <Select
                value={sort}
                onChange={(value) => updateParams({ sort: value === 'new' ? '' : value })}
                style={{ width: 130 }}
                options={[
                  { value: 'new', label: '最新发布' },
                  { value: 'old', label: '最早发布' },
                  { value: 'hot', label: '最多阅读' },
                ]}
                aria-label="排序方式"
              />
              {hasFilter && (
                <Button icon={<ClearOutlined />} onClick={handleReset}>
                  清空筛选
                </Button>
              )}
              {user && (
                <Button type="primary" icon={<EditOutlined />} onClick={() => navigate('/write')}>
                  写文章
                </Button>
              )}
            </Space>
          </div>
        </div>

        {/* 文章列表 */}
        {pagePosts.length > 0 ? (
          <>
            <Row gutter={[24, 24]} className="post-grid">
              {pagePosts.map((post, index) => (
                <Col xs={24} sm={12} lg={8} key={post.id}>
                  <PostCard post={post} index={index} />
                </Col>
              ))}
            </Row>

            <div className="home-pagination">
              <Pagination
                current={currentPage}
                pageSize={PAGE_SIZE}
                total={total}
                onChange={handlePageChange}
                showSizeChanger={false}
                showTotal={(t) => `共 ${t} 篇 · 第 ${currentPage} / ${totalPages} 页`}
              />
            </div>
          </>
        ) : (
          <div className="home-empty card-surface fade-in-up">
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={
                <span>
                  没有找到符合条件的文章
                  {q && (
                    <>
                      ，换个关键词试试吧（当前：<strong>{q}</strong>）
                    </>
                  )}
                </span>
              }
            >
              <Button type="primary" onClick={handleReset}>
                查看全部文章
              </Button>
            </Empty>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
