// src/pages/Auth/index.jsx
// 登录 / 注册页面：使用 Ant Design Form 完成表单与校验，
// 登录成功后跳回来源页面（路由守卫记录的 state.from）
import React from 'react';
import { Navigate, useLocation, useSearchParams } from 'react-router-dom';
import {
  Card,
  Tabs,
  Form,
  Input,
  Button,
  Checkbox,
  Alert,
  Divider,
  Space,
  App as AntdApp,
} from 'antd';
import {
  UserOutlined,
  LockOutlined,
  SmileOutlined,
  LoginOutlined,
  UserAddOutlined,
  ReadOutlined,
  EditOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';
import './index.css';

const Auth = () => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, login, register } = useAuth();
  const { message } = AntdApp.useApp();

  const [loginForm] = Form.useForm();

  // 路由守卫跳转过来时保存的原访问路径
  const from = location.state?.from;
  const fromPath = from?.pathname && from.pathname !== '/auth' ? from.pathname : '/';
  const redirectTo = fromPath === '/' ? '/' : `${fromPath}${from?.search || ''}${from?.hash || ''}`;

  const activeTab = searchParams.get('tab') === 'register' ? 'register' : 'login';

  // 已登录用户访问登录页：直接跳走
  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleTabChange = (key) => {
    if (key === 'register') {
      setSearchParams({ tab: 'register' }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  // 登录提交
  const handleLogin = (values) => {
    const res = login(values.username, values.password, values.remember);
    if (res.ok) {
      message.success(`欢迎回来，${res.user.nickname}！`);
    } else {
      message.error(res.message);
    }
  };

  // 注册提交（成功后自动登录）
  const handleRegister = (values) => {
    const res = register({
      username: values.username,
      nickname: values.nickname,
      password: values.password,
    });
    if (res.ok) {
      message.success('注册成功，已自动为您登录！');
    } else {
      message.error(res.message);
    }
  };

  // 一键填入演示账号
  const fillDemo = (username, password) => {
    loginForm.setFieldsValue({ username, password, remember: true });
    message.info(`已填入演示账号：${username}`);
  };

  // -------------- 登录表单 --------------
  const loginPane = (
    <Form
      form={loginForm}
      name="login"
      layout="vertical"
      size="large"
      requiredMark={false}
      initialValues={{ remember: true }}
      onFinish={handleLogin}
      autoComplete="off"
    >
      <Form.Item
        name="username"
        label="用户名"
        rules={[{ required: true, message: '请输入用户名' }]}
      >
        <Input prefix={<UserOutlined />} placeholder="请输入用户名" allowClear />
      </Form.Item>

      <Form.Item
        name="password"
        label="密码"
        rules={[{ required: true, message: '请输入密码' }]}
      >
        <Input.Password prefix={<LockOutlined />} placeholder="请输入密码" />
      </Form.Item>

      <Form.Item name="remember" valuePropName="checked" className="auth-remember">
        <Checkbox>记住我（登录状态保存到 localStorage）</Checkbox>
      </Form.Item>

      <Form.Item style={{ marginBottom: 12 }}>
        <Button type="primary" htmlType="submit" block icon={<LoginOutlined />}>
          登录
        </Button>
      </Form.Item>

      <Alert
        type="info"
        showIcon
        message="演示账号（Mock 数据）"
        description={
          <div className="demo-accounts">
            <div>
              <Space wrap>
                <span>管理员：<code>admin</code> / <code>admin123</code></span>
                <Button size="small" onClick={() => fillDemo('admin', 'admin123')}>
                  填入
                </Button>
              </Space>
            </div>
            <div>
              <Space wrap>
                <span>普通用户：<code>test</code> / <code>test123</code></span>
                <Button size="small" onClick={() => fillDemo('test', 'test123')}>
                  填入
                </Button>
              </Space>
            </div>
            <div className="demo-note">管理员可以编辑、删除所有文章，普通用户只能管理自己的文章。</div>
          </div>
        }
      />
    </Form>
  );

  // -------------- 注册表单 --------------
  const registerPane = (
    <Form
      name="register"
      layout="vertical"
      size="large"
      requiredMark={false}
      onFinish={handleRegister}
      autoComplete="off"
    >
      <Form.Item
        name="username"
        label="用户名"
        rules={[
          { required: true, message: '请输入用户名' },
          {
            pattern: /^[a-zA-Z0-9_]{3,12}$/,
            message: '用户名需为 3-12 位字母、数字或下划线',
          },
        ]}
      >
        <Input prefix={<UserOutlined />} placeholder="3-12 位字母、数字或下划线" allowClear />
      </Form.Item>

      <Form.Item
        name="nickname"
        label="昵称"
        rules={[
          { required: true, message: '请输入昵称' },
          { min: 2, max: 10, message: '昵称长度需在 2-10 个字符之间' },
        ]}
      >
        <Input prefix={<SmileOutlined />} placeholder="展示在文章作者与导航栏中" allowClear />
      </Form.Item>

      <Form.Item
        name="password"
        label="密码"
        rules={[
          { required: true, message: '请输入密码' },
          {
            pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&._-]{6,20}$/,
            message: '密码需 6-20 位，且同时包含字母和数字',
          },
        ]}
      >
        <Input.Password prefix={<LockOutlined />} placeholder="6-20 位，需包含字母和数字" />
      </Form.Item>

      <Form.Item
        name="confirm"
        label="确认密码"
        dependencies={['password']}
        rules={[
          { required: true, message: '请再次输入密码' },
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue('password') === value) {
                return Promise.resolve();
              }
              return Promise.reject(new Error('两次输入的密码不一致'));
            },
          }),
        ]}
      >
        <Input.Password prefix={<LockOutlined />} placeholder="请再次输入密码" />
      </Form.Item>

      <Form.Item style={{ marginBottom: 8 }}>
        <Button type="primary" htmlType="submit" block icon={<UserAddOutlined />}>
          注册并登录
        </Button>
      </Form.Item>
      <div className="register-tip">注册即表示同意将数据保存在本地浏览器中（仅用于课程演示）。</div>
    </Form>
  );

  return (
    <div className="auth-page">
      <div className="auth-wrap fade-in-up">
        {/* 左侧品牌介绍 */}
        <div className="auth-side">
          <div className="auth-side-logo">B</div>
          <h2>欢迎来到 My Blog</h2>
          <p className="auth-side-desc">
            一个使用 React + Ant Design 构建的个人博客系统，
            <br />
            在这里记录技术、生活与热爱。
          </p>
          <ul className="auth-features">
            <li>
              <ReadOutlined /> 阅读与搜索博客文章
            </li>
            <li>
              <EditOutlined /> 登录后发布和编辑自己的文章
            </li>
            <li>
              <SafetyCertificateOutlined /> 路由守卫保护需要登录的页面
            </li>
          </ul>
          <div className="auth-side-circle circle-1" />
          <div className="auth-side-circle circle-2" />
        </div>

        {/* 右侧表单卡片 */}
        <Card className="auth-card" bordered={false}>
          <Tabs
            activeKey={activeTab}
            onChange={handleTabChange}
            centered
            items={[
              {
                key: 'login',
                label: '登录',
                children: loginPane,
              },
              {
                key: 'register',
                label: '注册',
                children: registerPane,
              },
            ]}
          />
          <Divider plain className="auth-divider">
            使用 Mock 数据模拟后端接口
          </Divider>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
