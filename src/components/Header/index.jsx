// src/components/Header/index.jsx
// 顶部导航栏：品牌、导航菜单、主题切换、用户菜单；移动端折叠为抽屉菜单
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Layout,
  Menu,
  Button,
  Avatar,
  Dropdown,
  Drawer,
  Switch,
  Space,
  Grid,
  Divider,
  App as AntdApp,
} from 'antd';
import {
  HomeOutlined,
  FolderOpenOutlined,
  EditOutlined,
  UserOutlined,
  LoginOutlined,
  LogoutOutlined,
  MenuOutlined,
  MoonOutlined,
  SunOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { getAvatarColor, getInitial } from '../../utils/helpers';
import './index.css';

const { Header: AntHeader } = Layout;
const { useBreakpoint } = Grid;

const navItems = [
  { key: '/', label: '首页', icon: <HomeOutlined /> },
  { key: '/archive', label: '归档', icon: <FolderOpenOutlined /> },
  { key: '/write', label: '写文章', icon: <EditOutlined /> },
  { key: '/about', label: '我的', icon: <UserOutlined /> },
];

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const screens = useBreakpoint();
  const isMobile = !screens.md;
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { message } = AntdApp.useApp();

  // 根据当前路径计算高亮的导航项
  const selectedKey = location.pathname.startsWith('/post')
    ? '/'
    : navItems.find((item) => location.pathname.startsWith(item.key))?.key || '';

  const go = (path) => {
    navigate(path);
    setDrawerOpen(false);
  };

  const handleLogout = () => {
    logout();
    message.success('已退出登录');
    setDrawerOpen(false);
    navigate('/');
  };

  const userMenuItems = [
    { key: 'about', icon: <UserOutlined />, label: '个人中心' },
    { key: 'write', icon: <EditOutlined />, label: '写文章' },
    { type: 'divider' },
    { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true },
  ];

  const onUserMenuClick = ({ key }) => {
    if (key === 'about') navigate('/about');
    if (key === 'write') navigate('/write');
    if (key === 'logout') handleLogout();
  };

  // 桌面端导航菜单（水平）
  const desktopMenuItems = navItems.map((item) => ({
    key: item.key,
    icon: item.icon,
    label: <Link to={item.key}>{item.label}</Link>,
  }));

  // 抽屉内导航菜单（垂直）
  const drawerMenuItems = navItems.map((item) => ({
    key: item.key,
    icon: item.icon,
    label: item.label,
  }));

  // 用户头像（有头像地址则显示图片，否则显示首字）
  const renderAvatar = (size) => {
    const about = user?.about || {};
    return (
      <Avatar
        size={size}
        src={about.avatar}
        style={{ backgroundColor: getAvatarColor(user?.nickname || '') }}
      >
        {getInitial(user?.nickname || about.name || '')}
      </Avatar>
    );
  };

  const themeSwitch = (
    <Switch
      checked={isDark}
      onChange={toggleTheme}
      checkedChildren={<MoonOutlined />}
      unCheckedChildren={<SunOutlined />}
      aria-label="切换深色/浅色主题"
    />
  );

  return (
    <AntHeader className="site-header">
      <div className="header-inner">
        {/* 品牌 Logo */}
        <Link to="/" className="site-brand">
          <span className="brand-logo">B</span>
          <span className="brand-name">My Blog</span>
        </Link>

        {/* 桌面端导航 */}
        {!isMobile && (
          <Menu
            mode="horizontal"
            selectedKeys={[selectedKey]}
            items={desktopMenuItems}
            className="header-menu"
          />
        )}

        {/* 右侧操作区 */}
        <Space size={12} className="header-actions">
          {!isMobile && themeSwitch}

          {user ? (
            <Dropdown
              menu={{ items: userMenuItems, onClick: onUserMenuClick }}
              placement="bottomRight"
              trigger={['click']}
            >
              <button type="button" className="user-trigger">
                {renderAvatar(28)}
                {!isMobile && <span className="user-name">{user.nickname}</span>}
              </button>
            </Dropdown>
          ) : (
            !isMobile && (
              <Space size={8}>
                <Button type="text" icon={<LoginOutlined />} onClick={() => navigate('/auth')}>
                  登录
                </Button>
                <Button type="primary" onClick={() => navigate('/auth?tab=register')}>
                  注册
                </Button>
              </Space>
            )
          )}

          {isMobile && (
            <Button
              type="text"
              icon={<MenuOutlined />}
              onClick={() => setDrawerOpen(true)}
              aria-label="打开导航菜单"
            />
          )}
        </Space>
      </div>

      {/* 移动端抽屉菜单 */}
      <Drawer
        title="My Blog"
        placement="right"
        width={260}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Menu
          mode="inline"
          selectedKeys={[selectedKey]}
          items={drawerMenuItems}
          onClick={({ key }) => go(key)}
          style={{ borderInlineEnd: 'none' }}
        />

        <Divider />

        <div className="drawer-row">
          <span>深色模式</span>
          {themeSwitch}
        </div>

        <Divider />

        {user ? (
          <div className="drawer-user">
            <div className="drawer-user-info">
              {renderAvatar(40)}
              <div>
                <div className="drawer-user-name">{user.nickname}</div>
                <div className="drawer-user-role">{user.role === 'admin' ? '管理员' : '普通用户'}</div>
              </div>
            </div>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button block icon={<PlusOutlined />} type="primary" onClick={() => go('/write')}>
                写文章
              </Button>
              <Button block icon={<LogoutOutlined />} danger onClick={handleLogout}>
                退出登录
              </Button>
            </Space>
          </div>
        ) : (
          <Space direction="vertical" style={{ width: '100%' }}>
            <Button block type="primary" icon={<LoginOutlined />} onClick={() => go('/auth')}>
              登录
            </Button>
            <Button block onClick={() => go('/auth?tab=register')}>
              注册
            </Button>
          </Space>
        )}
      </Drawer>
    </AntHeader>
  );
};

export default Header;
