// src/components/PostCard/index.jsx
// 文章卡片组件：封面渐变色、分类、标题、摘要、标签、作者、日期
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, Tag, Space, Avatar, Tooltip } from 'antd';
import { EyeOutlined, ClockCircleOutlined } from '@ant-design/icons';
import {
  getCategoryColor,
  getAvatarColor,
  getInitial,
  formatDate,
  countWords,
  formatViews,
} from '../../utils/helpers';
import './index.css';

// 不同分类对应的封面渐变色与图标
const COVER_STYLES = {
  技术: { gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', icon: '💻' },
  旅行: { gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)', icon: '🧳' },
  美食: { gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)', icon: '🍜' },
  读书: { gradient: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)', icon: '📚' },
  随笔: { gradient: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)', icon: '✍️' },
};

const DEFAULT_COVER = {
  gradient: 'linear-gradient(135deg, #64748b 0%, #334155 100%)',
  icon: '📝',
};

const PostCard = ({ post, index = 0 }) => {
  const navigate = useNavigate();
  const cover = COVER_STYLES[post.category] || DEFAULT_COVER;
  const readMinutes = Math.max(1, Math.ceil(countWords(post.content) / 300));

  return (
    <Card
      hoverable
      className="post-card fade-in-up"
      style={{ animationDelay: `${Math.min(index, 8) * 70}ms` }}
      onClick={() => navigate(`/post/${post.id}`)}
      cover={
        <div className="post-cover" style={{ background: cover.gradient }}>
          <span className="post-cover-icon">{cover.icon}</span>
          <span className="post-cover-category">{post.category}</span>
        </div>
      }
    >
      <div className="post-card-tags">
        <Tag color={getCategoryColor(post.category)} bordered={false}>
          {post.category}
        </Tag>
        {(post.tags || []).slice(0, 2).map((tag) => (
          <Tag key={tag} bordered={false} className="post-tag-light">
            #{tag}
          </Tag>
        ))}
      </div>

      <h3 className="post-card-title">
        <Link to={`/post/${post.id}`} onClick={(e) => e.stopPropagation()}>
          {post.title}
        </Link>
      </h3>

      <p className="post-card-summary">{post.summary}</p>

      <div className="post-card-footer">
        <Space size={8}>
          <Avatar
            size={26}
            style={{ backgroundColor: getAvatarColor(post.author) }}
          >
            {getInitial(post.author)}
          </Avatar>
          <span className="post-card-author">{post.author}</span>
        </Space>
        <Space size={12} className="post-card-meta">
          <Tooltip title="阅读时长">
            <span>
              <ClockCircleOutlined /> {readMinutes} 分钟
            </span>
          </Tooltip>
          <Tooltip title="浏览量">
            <span>
              <EyeOutlined /> {formatViews(post.views)}
            </span>
          </Tooltip>
        </Space>
      </div>

      <div className="post-card-date">{formatDate(post.date)}</div>
    </Card>
  );
};

export default PostCard;
