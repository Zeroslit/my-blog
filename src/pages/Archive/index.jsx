// src/pages/Archive/index.jsx
// 文章归档页面：统计卡片 + Recharts 图表 + 按「年 → 月」分组的时间线
import React, { useMemo, useState } from 'react';
import { Card, Row, Col, Collapse, Timeline, Empty, Input, Select } from 'antd';
import {
  FileTextOutlined,
  AppstoreOutlined,
  TagsOutlined,
  CalendarOutlined,
  BarChartOutlined,
  PieChartOutlined,
  SearchOutlined,
  HistoryOutlined,
} from '@ant-design/icons';
import ArchiveItem from '../../components/ArchiveItem';
import { MonthlyBarChart, CategoryPieChart } from '../../components/Charts';
import { usePosts } from '../../context/PostsContext';
import { categories } from '../../api/mockData';
import { parseDateParts, formatViews } from '../../utils/helpers';
import './index.css';

const DOT_COLORS = ['#6366f1', '#06b6d4', '#f59e0b', '#a855f7', '#10b981', '#ec4899'];

// 把文章按「年 → 月」分组，年份与月份均按时间倒序
function groupPostsByYearMonth(posts) {
  const sorted = [...posts].sort(
    (a, b) => parseDateParts(b.date).timestamp - parseDateParts(a.date).timestamp
  );
  const years = [];
  const yearMap = {};

  sorted.forEach((post) => {
    const { year, month } = parseDateParts(post.date);
    if (!yearMap[year]) {
      yearMap[year] = { year, count: 0, months: [], monthMap: {} };
      years.push(yearMap[year]);
    }
    const y = yearMap[year];
    y.count += 1;

    if (!y.monthMap[month]) {
      y.monthMap[month] = { month, posts: [] };
      y.months.push(y.monthMap[month]);
    }
    y.monthMap[month].posts.push(post);
  });

  years.forEach((y) => y.months.sort((a, b) => b.month - a.month));
  years.sort((a, b) => b.year - a.year);
  return years;
}

const Archive = () => {
  const { posts } = usePosts();
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('all');

  // 总体统计（不受筛选条件影响）
  const stats = useMemo(() => {
    const tagSet = new Set();
    posts.forEach((p) => (p.tags || []).forEach((t) => tagSet.add(t)));
    const years = [...new Set(posts.map((p) => parseDateParts(p.date).year))].sort((a, b) => a - b);
    const totalViews = posts.reduce((sum, p) => sum + (p.views || 0), 0);
    return {
      total: posts.length,
      categoryCount: new Set(posts.map((p) => p.category)).size,
      tagCount: tagSet.size,
      years,
      totalViews,
    };
  }, [posts]);

  // 按关键词与分类筛选
  const filteredPosts = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return posts.filter((post) => {
      const matchCategory = category === 'all' || post.category === category;
      if (!matchCategory) return false;
      if (!kw) return true;
      const haystack = [post.title, post.summary, post.author, post.category, ...(post.tags || [])]
        .join(' ')
        .toLowerCase();
      return haystack.includes(kw);
    });
  }, [posts, keyword, category]);

  const grouped = useMemo(() => groupPostsByYearMonth(filteredPosts), [filteredPosts]);
  const filteredCount = filteredPosts.length;

  const yearRange =
    stats.years.length > 1
      ? `${stats.years[0]} - ${stats.years[stats.years.length - 1]}`
      : stats.years.length === 1
        ? String(stats.years[0])
        : '—';

  const statCards = [
    {
      key: 'total',
      label: '文章总数',
      value: stats.total,
      suffix: '篇',
      icon: <FileTextOutlined />,
      color: '#6366f1',
      bg: 'rgba(99, 102, 241, 0.12)',
      extra: `累计浏览 ${formatViews(stats.totalViews)} 次`,
    },
    {
      key: 'category',
      label: '文章分类',
      value: stats.categoryCount,
      suffix: '个',
      icon: <AppstoreOutlined />,
      color: '#06b6d4',
      bg: 'rgba(6, 182, 212, 0.12)',
      extra: `覆盖分类：${[...new Set(posts.map((p) => p.category))].join('、') || '—'}`,
    },
    {
      key: 'tag',
      label: '使用标签',
      value: stats.tagCount,
      suffix: '个',
      icon: <TagsOutlined />,
      color: '#f59e0b',
      bg: 'rgba(245, 158, 11, 0.12)',
      extra: '不同标签去重统计',
    },
    {
      key: 'year',
      label: '覆盖年份',
      value: stats.years.length,
      suffix: '年',
      icon: <CalendarOutlined />,
      color: '#10b981',
      bg: 'rgba(16, 185, 129, 0.12)',
      extra: `时间跨度：${yearRange}`,
    },
  ];

  // 年份折叠面板
  const collapseItems = grouped.map((yearGroup) => ({
    key: String(yearGroup.year),
    label: (
      <div className="archive-year-label">
        <span className="archive-year-num">{yearGroup.year}</span>
        <span className="archive-year-unit">年</span>
        <span className="archive-year-count">{yearGroup.count} 篇文章</span>
      </div>
    ),
    children: (
      <div className="archive-year-body">
        {yearGroup.months.map((monthGroup) => (
          <div className="archive-month" key={monthGroup.month}>
            <div className="archive-month-head">
              <span className="archive-month-title">
                {yearGroup.year} 年 {String(monthGroup.month).padStart(2, '0')} 月
              </span>
              <span className="archive-month-count">{monthGroup.posts.length} 篇</span>
            </div>
            <Timeline
              className="archive-timeline"
              items={monthGroup.posts.map((post, idx) => ({
                key: post.id,
                color: DOT_COLORS[idx % DOT_COLORS.length],
                children: <ArchiveItem post={post} />,
              }))}
            />
          </div>
        ))}
      </div>
    ),
  }));

  return (
    <div className="archive-container page-enter">
      {/* 顶部横幅 */}
      <div className="archive-hero fade-in-up">
        <div>
          <h2 className="archive-hero-title">
            <HistoryOutlined /> 文章归档
          </h2>
          <p className="archive-hero-desc">
            以时间为线索，回顾每一篇认真写下的文章。按年份与月份整理，见证一步一步的成长。
          </p>
        </div>
        <div className="archive-hero-count">
          <span className="archive-hero-num">{stats.total}</span>
          <span className="archive-hero-unit">篇文章 · {yearRange}</span>
        </div>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[16, 16]} className="archive-stats">
        {statCards.map((item) => (
          <Col xs={12} md={6} key={item.key}>
            <Card className="archive-stat-card fade-in-up" bordered={false}>
              <div className="archive-stat-top">
                <span className="archive-stat-icon" style={{ color: item.color, background: item.bg }}>
                  {item.icon}
                </span>
                <span className="archive-stat-label">{item.label}</span>
              </div>
              <div className="archive-stat-value">
                {item.value}
                <span className="archive-stat-suffix">{item.suffix}</span>
              </div>
              <div className="archive-stat-extra" title={item.extra}>
                {item.extra}
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 图表统计 */}
      <Row gutter={[16, 16]} className="archive-charts">
        <Col xs={24} lg={14}>
          <Card
            className="archive-chart-card"
            bordered={false}
            title={
              <span className="archive-card-title">
                <BarChartOutlined /> 每月发文量
              </span>
            }
          >
            {posts.length > 0 ? (
              <MonthlyBarChart posts={posts} />
            ) : (
              <Empty description="暂无数据" />
            )}
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card
            className="archive-chart-card"
            bordered={false}
            title={
              <span className="archive-card-title">
                <PieChartOutlined /> 分类占比
              </span>
            }
          >
            {posts.length > 0 ? <CategoryPieChart posts={posts} /> : <Empty description="暂无数据" />}
          </Card>
        </Col>
      </Row>

      {/* 归档时间线 */}
      <Card className="archive-timeline-card" bordered={false}>
        <div className="archive-toolbar">
          <div className="archive-toolbar-title">
            <span className="archive-card-title">归档时间线</span>
            <span className="archive-toolbar-count">
              {filteredCount === posts.length
                ? `共 ${posts.length} 篇`
                : `筛选出 ${filteredCount} / ${posts.length} 篇`}
            </span>
          </div>
          <div className="archive-filters">
            <Input
              allowClear
              prefix={<SearchOutlined />}
              placeholder="搜索标题、摘要、标签或作者"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="archive-search"
            />
            <Select
              allowClear
              placeholder="按分类筛选"
              value={category === 'all' ? undefined : category}
              onChange={(v) => setCategory(v || 'all')}
              options={categories.map((c) => ({ value: c, label: c }))}
              className="archive-category-select"
            />
          </div>
        </div>

        {grouped.length > 0 ? (
          <Collapse
            className="archive-collapse"
            defaultActiveKey={grouped.map((g) => String(g.year))}
            items={collapseItems}
          />
        ) : (
          <Empty
            className="archive-empty"
            description={posts.length === 0 ? '还没有文章，快去写第一篇吧' : '没有找到符合条件的文章'}
          />
        )}
      </Card>
    </div>
  );
};

export default Archive;
