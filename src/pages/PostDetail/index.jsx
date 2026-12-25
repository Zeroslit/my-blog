// src/pages/PostDetail/index.jsx
// 文章详情页：展示完整正文（post.content 中的 HTML），支持编辑/删除与上下篇导航
import React, { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Breadcrumb,
  Card,
  Tag,
  Space,
  Avatar,
  Button,
  Divider,
  Row,
  Col,
  Result,
  App as AntdApp,
} from 'antd';
import {
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  ClockCircleOutlined,
  ArrowLeftOutlined,
  CalendarOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';
import PostCard from '../../components/PostCard';
import { usePosts } from '../../context/PostsContext';
import { useAuth } from '../../context/AuthContext';
import {
  getCategoryColor,
  getAvatarColor,
  getInitial,
  formatDateTime,
  countWords,
  formatViews,
  parseDateParts,
} from '../../utils/helpers';
import './index.css';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { posts, getPost, deletePost, canEditPost } = usePosts();
  const { users } = useAuth();
  const { message, modal } = AntdApp.useApp();

  const post = getPost(id);
  const authorUser = post ? users.find((u) => u.id === post.authorId) : null;

  // 按时间排序，计算上一篇 / 下一篇和同分类相关文章
  const { prevPost, nextPost, relatedPosts } = useMemo(() => {
    if (!post) return { prevPost: null, nextPost: null, relatedPosts: [] };
    const sorted = [...posts].sort(
      (a, b) => parseDateParts(a.date).timestamp - parseDateParts(b.date).timestamp
    );
    const idx = sorted.findIndex((p) => String(p.id) === String(post.id));
    const related = posts
      .filter((p) => p.category === post.category && String(p.id) !== String(post.id))
      .sort((a, b) => parseDateParts(b.date).timestamp - parseDateParts(a.date).timestamp)
      .slice(0, 3);
    return {
      prevPost: idx > 0 ? sorted[idx - 1] : null,
      nextPost: idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null,
      relatedPosts: related,
    };
  }, [posts, post]);

  if (!post) {
    return (
      <div className="detail-container">
        <Result
          status="404"
          title="文章不存在"
          subTitle="这篇文章可能已被删除，或者链接地址有误。"
          extra={
            <Button type="primary" onClick={() => navigate('/')}>
              返回首页
            </Button>
          }
        />
      </div>
    );
  }

  const canEdit = canEditPost(post);
  const readMinutes = Math.max(1, Math.ceil(countWords(post.content) / 300));

  const handleDelete = () => {
    modal.confirm({
      title: '确认删除这篇文章吗？',
      content: `《${post.title}》删除后将无法恢复。`,
      okText: '确认删除',
      okButtonProps: { danger: true },
      cancelText: '取消',
      onOk: () => {
        deletePost(post.id);
        message.success('文章已删除');
        navigate('/');
      },
    });
  };

  return (
    <div className="detail-container page-enter">
      <Breadcrumb
        className="detail-breadcrumb"
        items={[
          { title: <Link to="/">首页</Link> },
          { title: post.category },
          { title: post.title },
        ]}
      />

      <Card className="detail-card" bordered={false}>
        <div className="detail-head">
          <Space size={6} wrap>
            <Tag color={getCategoryColor(post.category)} bordered={false}>
              {post.category}
            </Tag>
            {(post.tags || []).map((tag) => (
              <Tag
                key={tag}
                bordered={false}
                className="detail-tag"
                onClick={() => navigate(`/?tag=${encodeURIComponent(tag)}`)}
              >
                #{tag}
              </Tag>
            ))}
          </Space>

          {canEdit && (
            <Space className="detail-actions">
              <Button
                type="primary"
                icon={<EditOutlined />}
                onClick={() => navigate(`/write/${post.id}`)}
              >
                编辑
              </Button>
              <Button danger icon={<DeleteOutlined />} onClick={handleDelete}>
                删除
              </Button>
            </Space>
          )}
        </div>

        <h1 className="detail-title">{post.title}</h1>

        <div className="detail-meta">
          <Space size={10}>
            <Avatar
              size={36}
              src={authorUser?.about?.avatar}
              style={{ backgroundColor: getAvatarColor(post.author) }}
            >
              {getInitial(post.author)}
            </Avatar>
            <div>
              <div className="detail-author">{post.author}</div>
              <div className="detail-date">
                <CalendarOutlined /> 发布于 {formatDateTime(post.date)}
              </div>
            </div>
          </Space>

          <Space size={16} className="detail-stats">
            <span>
              <EyeOutlined /> {formatViews(post.views)} 次阅读
            </span>
            <span>
              <ClockCircleOutlined /> 约 {readMinutes} 分钟读完
            </span>
          </Space>
        </div>

        <Divider />

        {/* 文章正文：writePost 保存的 post.content（HTML） */}
        <div
          className="post-content detail-content"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </Card>

      {/* 上一篇 / 下一篇 */}
      <Row gutter={[16, 16]} className="detail-neighbors">
        <Col xs={24} sm={12}>
          {prevPost ? (
            <Link to={`/post/${prevPost.id}`}>
              <Card hoverable size="small" className="neighbor-card">
                <div className="neighbor-label">
                  <ArrowLeftOutlined /> 上一篇
                </div>
                <div className="neighbor-title">{prevPost.title}</div>
              </Card>
            </Link>
          ) : (
            <Card size="small" className="neighbor-card neighbor-empty">
              <div className="neighbor-label">
                <ArrowLeftOutlined /> 上一篇
              </div>
              <div className="neighbor-title">已经是最早的文章了</div>
            </Card>
          )}
        </Col>
        <Col xs={24} sm={12}>
          {nextPost ? (
            <Link to={`/post/${nextPost.id}`}>
              <Card hoverable size="small" className="neighbor-card neighbor-next">
                <div className="neighbor-label">
                  下一篇 <ArrowRightOutlined />
                </div>
                <div className="neighbor-title">{nextPost.title}</div>
              </Card>
            </Link>
          ) : (
            <Card size="small" className="neighbor-card neighbor-empty neighbor-next">
              <div className="neighbor-label">
                下一篇 <ArrowRightOutlined />
              </div>
              <div className="neighbor-title">已经是最新的文章了</div>
            </Card>
          )}
        </Col>
      </Row>

      <div className="detail-back">
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/')}>
          返回文章列表
        </Button>
      </div>

      {/* 相关文章 */}
      {relatedPosts.length > 0 && (
        <section className="detail-related">
          <h3 className="section-title">相关文章</h3>
          <Row gutter={[24, 24]}>
            {relatedPosts.map((p, index) => (
              <Col xs={24} sm={12} lg={8} key={p.id}>
                <PostCard post={p} index={index} />
              </Col>
            ))}
          </Row>
        </section>
      )}
    </div>
  );
};

export default PostDetail;
