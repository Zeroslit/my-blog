// src/components/ArchiveItem/index.jsx
// 归档项组件：在归档时间线中展示一篇文章的标题、分类、标签与作者
import React from 'react';
import { Link } from 'react-router-dom';
import { Tag, Space } from 'antd';
import { UserOutlined, ClockCircleOutlined } from '@ant-design/icons';
import {
  getCategoryColor,
  formatShort,
  countWords,
} from '../../utils/helpers';
import './index.css';

const ArchiveItem = ({ post }) => {
  const readMinutes = Math.max(1, Math.ceil(countWords(post.content) / 300));
  return (
    <div className="archive-item">
      <div className="archive-item-head">
        <Link to={`/post/${post.id}`} className="archive-item-title">
          {post.title}
        </Link>
        <Space size={6} className="archive-item-time">
          <ClockCircleOutlined />
          <span>{formatShort(post.date)}</span>
        </Space>
      </div>
      <div className="archive-item-meta">
        <Tag color={getCategoryColor(post.category)} bordered={false}>
          {post.category}
        </Tag>
        {(post.tags || []).map((tag) => (
          <Tag key={tag} bordered={false} className="archive-item-tag">
            #{tag}
          </Tag>
        ))}
        <span className="archive-item-author">
          <UserOutlined /> {post.author}
        </span>
        <span className="archive-item-read">约 {readMinutes} 分钟</span>
      </div>
    </div>
  );
};

export default ArchiveItem;
