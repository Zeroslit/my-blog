// src/components/Footer/index.jsx
// 页脚组件：版权信息与快捷链接
import React from 'react';
import { Link } from 'react-router-dom';
import { Layout, Space } from 'antd';
import { HeartFilled } from '@ant-design/icons';
import './index.css';

const { Footer: AntFooter } = Layout;

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <AntFooter className="site-footer">
      <div className="footer-inner">
        <Space split={<span className="footer-dot">·</span>} wrap className="footer-links">
          <Link to="/">首页</Link>
          <Link to="/archive">归档</Link>
          <Link to="/write">写文章</Link>
          <Link to="/about">我的</Link>
        </Space>
        <p className="footer-copy">
          My Blog ©{year} · 基于 React + Ant Design 构建
          <HeartFilled className="footer-heart" /> 数据仅保存在本地浏览器
        </p>
      </div>
    </AntFooter>
  );
};

export default Footer;
