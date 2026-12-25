// src/pages/NotFound/index.jsx
// 404 页面：访问不存在的路由时展示
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Result, Button, Space } from 'antd';
import { HomeOutlined, ArrowLeftOutlined, CompassOutlined } from '@ant-design/icons';
import './index.css';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found-container page-enter">
      <Result
        status="404"
        title="404"
        subTitle="抱歉，你访问的页面不存在，可能已被移动或删除。"
        extra={
          <Space wrap style={{ justifyContent: 'center' }}>
            <Button type="primary" size="large" icon={<HomeOutlined />} onClick={() => navigate('/')}>
              返回首页
            </Button>
            <Button size="large" icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>
              返回上一页
            </Button>
            <Button size="large" icon={<CompassOutlined />} onClick={() => navigate('/archive')}>
              去看看归档
            </Button>
          </Space>
        }
      />
    </div>
  );
};

export default NotFound;
