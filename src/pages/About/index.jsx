// src/pages/About/index.jsx
// 个人中心：展示个人资料（Descriptions）、编辑资料（Modal + Form）、
// 我的文章列表（查看/编辑/删除）与个人创作数据图表
import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Avatar,
  Button,
  Card,
  Col,
  Descriptions,
  Empty,
  Form,
  Input,
  Modal,
  Row,
  Space,
  Tag,
  Tooltip,
  App as AntdApp,
} from 'antd';
import {
  EditOutlined,
  PlusOutlined,
  MailOutlined,
  GithubOutlined,
  LinkOutlined,
  GlobalOutlined,
  UserOutlined,
  EyeOutlined,
  DeleteOutlined,
  FileTextOutlined,
  CrownOutlined,
  BarChartOutlined,
  PieChartOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';
import { usePosts } from '../../context/PostsContext';
import { defaultAboutInfoTemplate } from '../../api/mockData';
import { MonthlyBarChart, CategoryPieChart } from '../../components/Charts';
import {
  formatShort,
  formatViews,
  getAvatarColor,
  getInitial,
  getCategoryColor,
  parseDateParts,
  timeAgo,
} from '../../utils/helpers';
import './index.css';

// 校验链接：允许留空或 "#"，否则需以 http(s):// 开头
const linkValidator = (_, value) => {
  const v = String(value || '').trim();
  if (!v || v === '#' || /^https?:\/\/.+/i.test(v)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error('请输入以 http:// 或 https:// 开头的链接'));
};

// 渲染一个外部链接，未设置或为 "#" 时显示占位文案
const renderLink = (url, icon, placeholder = '未设置') => {
  const v = String(url || '').trim();
  if (!v || v === '#') return <span className="about-empty-text">{placeholder}</span>;
  return (
    <a href={v} target="_blank" rel="noopener noreferrer" className="about-link">
      {icon} {v}
    </a>
  );
};

const About = () => {
  const navigate = useNavigate();
  const { user, updateProfile } = useAuth();
  const { posts, deletePost } = usePosts();
  const { message, modal } = AntdApp.useApp();

  const [editOpen, setEditOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form] = Form.useForm();

  // 合并默认模板，避免字段缺失
  const about = useMemo(
    () => ({ ...defaultAboutInfoTemplate, ...(user?.about || {}) }),
    [user]
  );

  // 当前用户的文章（按时间倒序）
  const myPosts = useMemo(() => {
    if (!user) return [];
    return posts
      .filter((p) => p.authorId === user.id)
      .sort((a, b) => parseDateParts(b.date).timestamp - parseDateParts(a.date).timestamp);
  }, [posts, user]);

  const stats = useMemo(() => {
    const totalViews = myPosts.reduce((sum, p) => sum + (p.views || 0), 0);
    const categoryCount = new Set(myPosts.map((p) => p.category)).size;
    const tagCount = new Set(myPosts.flatMap((p) => p.tags || [])).size;
    return { totalViews, categoryCount, tagCount };
  }, [myPosts]);

  const statCards = [
    { key: 'posts', label: '我的文章', value: myPosts.length, suffix: '篇', icon: <FileTextOutlined />, color: '#6366f1', bg: 'rgba(99,102,241,0.12)' },
    { key: 'views', label: '累计浏览', value: formatViews(stats.totalViews), suffix: '次', icon: <EyeOutlined />, color: '#06b6d4', bg: 'rgba(6,182,212,0.12)' },
    { key: 'category', label: '文章分类', value: stats.categoryCount, suffix: '个', icon: <BarChartOutlined />, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
    { key: 'tag', label: '使用标签', value: stats.tagCount, suffix: '个', icon: <UserOutlined />, color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
  ];

  // ---------- 编辑资料 ----------
  const openEdit = () => {
    form.setFieldsValue({
      name: about.name,
      email: about.email,
      avatar: about.avatar,
      intro: about.intro,
      details: about.details,
      techStack: about.techStack,
      interests: about.interests,
      github: about.github,
      linkedin: about.linkedin,
      personalHomepage: about.personalHomepage,
    });
    setEditOpen(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      setSaving(true);
      // 清空首尾空格（链接为 "#" 时保留占位）
      const cleaned = { ...values };
      ['name', 'email', 'avatar', 'intro', 'details', 'techStack', 'interests', 'github', 'linkedin', 'personalHomepage'].forEach(
        (k) => {
          if (typeof cleaned[k] === 'string') cleaned[k] = cleaned[k].trim();
        }
      );
      updateProfile(cleaned);
      message.success('个人资料已更新');
      setEditOpen(false);
    } catch (e) {
      // 表单校验未通过时无需额外提示
    } finally {
      setSaving(false);
    }
  };

  // ---------- 删除文章 ----------
  const handleDelete = (post) => {
    modal.confirm({
      title: '确认删除这篇文章吗？',
      content: `《${post.title}》删除后无法恢复。`,
      okText: '删除',
      okButtonProps: { danger: true },
      cancelText: '取消',
      onOk: () => {
        deletePost(post.id);
        message.success('文章已删除');
      },
    });
  };

  if (!user) return null;

  const roleTag =
    user.role === 'admin' ? (
      <Tag color="gold" icon={<CrownOutlined />} bordered={false}>
        管理员
      </Tag>
    ) : (
      <Tag color="blue" bordered={false}>
        普通用户
      </Tag>
    );

  const descItems = [
    { key: 'name', label: '姓名', children: about.name || '未设置' },
    {
      key: 'email',
      label: '邮箱',
      children: about.email && about.email !== '未设置邮箱' ? (
        <a href={`mailto:${about.email}`} className="about-link">
          <MailOutlined /> {about.email}
        </a>
      ) : (
        <span className="about-empty-text">未设置</span>
      ),
    },
    {
      key: 'techStack',
      label: '技术栈',
      children: about.techStack && about.techStack !== '暂无' ? about.techStack : <span className="about-empty-text">暂无</span>,
    },
    {
      key: 'interests',
      label: '兴趣爱好',
      children: about.interests && about.interests !== '暂无' ? about.interests : <span className="about-empty-text">暂无</span>,
    },
    { key: 'github', label: 'GitHub', children: renderLink(about.github, <GithubOutlined />) },
    { key: 'linkedin', label: 'LinkedIn', children: renderLink(about.linkedin, <LinkOutlined />) },
    {
      key: 'personalHomepage',
      label: '个人主页',
      children: renderLink(about.personalHomepage, <GlobalOutlined />),
    },
    {
      key: 'details',
      label: '个人简介',
      span: 2,
      children: about.details ? (
        <span className="about-details-text">{about.details}</span>
      ) : (
        <span className="about-empty-text">这个人很神秘，什么也没留下。</span>
      ),
    },
  ];

  return (
    <div className="about-container page-enter">
      {/* 个人资料头部 */}
      <div className="about-hero fade-in-up">
        <div className="about-hero-main">
          <Avatar
            size={96}
            src={about.avatar}
            className="about-avatar"
            style={{ backgroundColor: getAvatarColor(user.nickname || user.username) }}
          >
            {getInitial(user.nickname || user.username)}
          </Avatar>
          <div className="about-hero-info">
            <div className="about-name-row">
              <h2 className="about-name">{about.name || user.nickname}</h2>
              {roleTag}
            </div>
            <div className="about-username">@{user.username} · 昵称：{user.nickname}</div>
            <p className="about-intro">{about.intro || '这个人很神秘，什么也没留下。'}</p>
            <div className="about-hero-meta">
              <span>
                <MailOutlined /> {about.email || '未设置邮箱'}
              </span>
              <span>
                <FileTextOutlined /> 已发布 {myPosts.length} 篇文章
              </span>
            </div>
          </div>
        </div>
        <Space wrap className="about-hero-actions">
          <Button icon={<EditOutlined />} onClick={openEdit}>
            编辑资料
          </Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/write')}>
            写文章
          </Button>
        </Space>
      </div>

      {/* 数据概览 */}
      <Row gutter={[16, 16]} className="about-stats">
        {statCards.map((item) => (
          <Col xs={12} md={6} key={item.key}>
            <Card className="about-stat-card fade-in-up" bordered={false}>
              <div className="about-stat-top">
                <span className="about-stat-icon" style={{ color: item.color, background: item.bg }}>
                  {item.icon}
                </span>
                <span className="about-stat-label">{item.label}</span>
              </div>
              <div className="about-stat-value">
                {item.value}
                <span className="about-stat-suffix">{item.suffix}</span>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]} className="about-body">
        {/* 个人资料 */}
        <Col xs={24} lg={15}>
          <Card
            className="about-card"
            bordered={false}
            title={<span className="about-card-title"><UserOutlined /> 个人资料</span>}
            extra={
              <Button type="link" size="small" icon={<EditOutlined />} onClick={openEdit}>
                编辑
              </Button>
            }
          >
            <Descriptions
              items={descItems}
              column={{ xs: 1, sm: 2 }}
              colon={false}
              styles={{
                label: { width: 96, color: 'var(--text-tertiary)', flexShrink: 0 },
                content: { color: 'var(--text-primary)' },
              }}
            />
          </Card>
        </Col>

        {/* 我的文章 */}
        <Col xs={24} lg={9}>
          <Card
            className="about-card about-posts-card"
            bordered={false}
            title={
              <span className="about-card-title">
                <FileTextOutlined /> 我的文章
                <span className="about-count-badge">{myPosts.length}</span>
              </span>
            }
            extra={
              <Button type="link" size="small" icon={<PlusOutlined />} onClick={() => navigate('/write')}>
                写文章
              </Button>
            }
          >
            {myPosts.length > 0 ? (
              <div className="about-post-list">
                {myPosts.map((post) => (
                  <div className="about-post-item" key={post.id}>
                    <div className="about-post-main">
                      <Link to={`/post/${post.id}`} className="about-post-title" title={post.title}>
                        {post.title}
                      </Link>
                      <div className="about-post-meta">
                        <Tag color={getCategoryColor(post.category)} bordered={false}>
                          {post.category}
                        </Tag>
                        <span>{timeAgo(post.date)}</span>
                        <span>
                          <EyeOutlined /> {formatViews(post.views || 0)}
                        </span>
                        <span>{formatShort(post.date)}</span>
                      </div>
                    </div>
                    <Space size={4} className="about-post-actions">
                      <Tooltip title="查看">
                        <Button
                          type="text"
                          size="small"
                          icon={<EyeOutlined />}
                          onClick={() => navigate(`/post/${post.id}`)}
                        />
                      </Tooltip>
                      <Tooltip title="编辑">
                        <Button
                          type="text"
                          size="small"
                          icon={<EditOutlined />}
                          onClick={() => navigate(`/write/${post.id}`)}
                        />
                      </Tooltip>
                      <Tooltip title="删除">
                        <Button
                          type="text"
                          size="small"
                          danger
                          icon={<DeleteOutlined />}
                          onClick={() => handleDelete(post)}
                        />
                      </Tooltip>
                    </Space>
                  </div>
                ))}
              </div>
            ) : (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="还没有发布过文章"
                className="about-empty"
              >
                <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/write')}>
                  写第一篇文章
                </Button>
              </Empty>
            )}
          </Card>
        </Col>
      </Row>

      {/* 创作数据图表 */}
      {myPosts.length > 0 && (
        <Row gutter={[16, 16]} className="about-charts">
          <Col xs={24} lg={14}>
            <Card
              className="about-card"
              bordered={false}
              title={<span className="about-card-title"><BarChartOutlined /> 我的每月发文量</span>}
            >
              <MonthlyBarChart posts={myPosts} />
            </Card>
          </Col>
          <Col xs={24} lg={10}>
            <Card
              className="about-card"
              bordered={false}
              title={<span className="about-card-title"><PieChartOutlined /> 我的文章分类分布</span>}
            >
              <CategoryPieChart posts={myPosts} />
            </Card>
          </Col>
        </Row>
      )}

      {/* 编辑资料弹窗 */}
      <Modal
        title="编辑个人资料"
        open={editOpen}
        onOk={handleSave}
        onCancel={() => setEditOpen(false)}
        confirmLoading={saving}
        okText="保存修改"
        cancelText="取消"
        width={640}
        forceRender
        maskClosable={false}
      >
        <Form form={form} layout="vertical" requiredMark={false} className="about-edit-form">
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="name"
                label="姓名 / 昵称"
                rules={[
                  { required: true, whitespace: true, message: '请输入姓名或昵称' },
                  { max: 20, message: '不超过 20 个字符' },
                ]}
              >
                <Input placeholder="展示在个人资料中的名字" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="email"
                label="邮箱"
                rules={[{ type: 'email', message: '请输入正确的邮箱格式' }]}
              >
                <Input placeholder="example@mail.com" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="avatar"
            label="头像地址"
            rules={[
              linkValidator,
            ]}
          >
            <Input placeholder="https://... 头像图片链接（留空则显示昵称首字头像）" allowClear />
          </Form.Item>

          <Form.Item
            name="intro"
            label="个性签名"
            rules={[{ max: 60, message: '个性签名不超过 60 个字符' }]}
          >
            <Input placeholder="一句话介绍自己" maxLength={60} showCount />
          </Form.Item>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="techStack"
                label="技术栈"
                rules={[{ max: 100, message: '不超过 100 个字符' }]}
              >
                <Input placeholder="例如：React / JavaScript / Ant Design" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="interests"
                label="兴趣爱好"
                rules={[{ max: 100, message: '不超过 100 个字符' }]}
              >
                <Input placeholder="例如：摄影、旅行、读书" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="details" label="个人简介" rules={[{ max: 500, message: '不超过 500 个字符' }]}>
            <Input.TextArea rows={4} placeholder="详细介绍一下自己吧" maxLength={500} showCount />
          </Form.Item>

          <Row gutter={16}>
            <Col xs={24} sm={8}>
              <Form.Item name="github" label="GitHub" rules={[{ validator: linkValidator }]}>
                <Input placeholder="https://github.com/..." />
              </Form.Item>
            </Col>
            <Col xs={24} sm={8}>
              <Form.Item name="linkedin" label="LinkedIn" rules={[{ validator: linkValidator }]}>
                <Input placeholder="https://www.linkedin.com/..." />
              </Form.Item>
            </Col>
            <Col xs={24} sm={8}>
              <Form.Item
                name="personalHomepage"
                label="个人主页"
                rules={[{ validator: linkValidator }]}
              >
                <Input placeholder="https://example.com" />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </div>
  );
};

export default About;
