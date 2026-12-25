// src/pages/WritePost/index.jsx
// 写文章 / 编辑文章页面：标题、分类、多标签、摘要、富文本正文、实时预览
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Form,
  Input,
  Select,
  Button,
  Card,
  Row,
  Col,
  Space,
  Switch,
  Alert,
  Result,
  Empty,
  App as AntdApp,
} from 'antd';
import {
  SaveOutlined,
  ArrowLeftOutlined,
  EyeOutlined,
  EditOutlined,
  TagsOutlined,
  FileTextOutlined,
  BulbOutlined,
} from '@ant-design/icons';
import RichTextEditor from '../../components/RichTextEditor';
import { usePosts } from '../../context/PostsContext';
import { useAuth } from '../../context/AuthContext';
import { categories, presetTags } from '../../api/mockData';
import { stripHtml, countWords } from '../../utils/helpers';
import './index.css';

const WritePost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const { message } = AntdApp.useApp();
  const { user } = useAuth();
  const { getPost, addPost, updatePost, canEditPost } = usePosts();

  const [showPreview, setShowPreview] = useState(false);
  const content = Form.useWatch('content', form) || '';

  const isEditing = !!id;
  const editingPost = isEditing ? getPost(id) : null;

  // 编辑模式：把文章数据回填到表单
  useEffect(() => {
    if (editingPost) {
      form.setFieldsValue({
        title: editingPost.title,
        category: editingPost.category,
        tags: editingPost.tags || [],
        summary: editingPost.summary,
        content: editingPost.content,
      });
    }
  }, [editingPost, form]);

  // 编辑不存在的文章
  if (isEditing && !editingPost) {
    return (
      <div className="write-container">
        <Result
          status="404"
          title="文章不存在"
          subTitle="要编辑的文章可能已被删除。"
          extra={
            <Space>
              <Button type="primary" onClick={() => navigate('/write')}>
                写新文章
              </Button>
              <Button onClick={() => navigate('/')}>返回首页</Button>
            </Space>
          }
        />
      </div>
    );
  }

  // 无权限编辑他人的文章
  if (isEditing && !canEditPost(editingPost)) {
    return (
      <div className="write-container">
        <Result
          status="403"
          title="无权限编辑"
          subTitle="你只能编辑自己发布的文章（管理员除外）。"
          extra={
            <Button type="primary" onClick={() => navigate('/')}>
              返回首页
            </Button>
          }
        />
      </div>
    );
  }

  const words = countWords(content);
  const readMinutes = Math.max(1, Math.ceil(words / 300));
  const isAdminEditingOthers =
    isEditing && user?.role === 'admin' && editingPost.authorId !== user?.id;

  const handleSubmit = (values) => {
    const payload = {
      title: values.title.trim(),
      category: values.category,
      tags: (values.tags || []).map((t) => String(t).trim()).filter(Boolean),
      summary: values.summary.trim(),
      content: values.content || '',
    };

    if (isEditing) {
      updatePost(editingPost.id, payload);
      message.success('文章已更新');
      navigate(`/post/${editingPost.id}`);
    } else {
      const created = addPost(payload);
      message.success('文章发布成功！');
      navigate(`/post/${created.id}`);
    }
  };

  return (
    <div className="write-container page-enter">
      <div className="write-header">
        <div>
          <h2 className="write-title">
            {isEditing ? <EditOutlined /> : <FileTextOutlined />}
            {isEditing ? '编辑文章' : '发布新文章'}
          </h2>
          <p className="write-subtitle">
            {isEditing ? '修改文章内容后保存，修改将立即生效。' : '分享你的想法、经验与故事，写下值得记录的一刻。'}
          </p>
        </div>
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(isEditing ? `/post/${id}` : '/')}>
          {isEditing ? '返回文章' : '返回首页'}
        </Button>
      </div>

      {isAdminEditingOthers && (
        <Alert
          type="warning"
          showIcon
          style={{ marginBottom: 16 }}
          message={`你正在以管理员身份编辑 ${editingPost.author} 的文章`}
        />
      )}

      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleSubmit}
        initialValues={{
          title: '',
          category: '技术',
          tags: [],
          summary: '',
          content: '',
        }}
        scrollToFirstError
      >
        <Row gutter={[24, 24]}>
          {/* 左侧：正文编辑 */}
          <Col xs={24} lg={16}>
            <Card className="write-card" bordered={false}>
              <Form.Item
                name="title"
                label="文章标题"
                rules={[
                  { required: true, whitespace: true, message: '请输入文章标题' },
                  { min: 5, max: 60, message: '标题长度需在 5-60 个字符之间' },
                ]}
              >
                <Input
                  size="large"
                  placeholder="起一个吸引人的标题吧"
                  maxLength={60}
                  showCount
                />
              </Form.Item>

              <Form.Item
                name="content"
                label="文章正文"
                className="write-content-item"
                rules={[
                  { required: true, message: '请输入文章正文' },
                  {
                    validator: (_, value) => {
                      const text = stripHtml(value || '');
                      if (!text || text.length < 10) {
                        return Promise.reject(new Error('正文内容至少需要 10 个字符'));
                      }
                      return Promise.resolve();
                    },
                  },
                ]}
                extra={`当前正文约 ${words} 字，预计阅读 ${readMinutes} 分钟。支持加粗、斜体、标题、引用、列表与链接等富文本格式。`}
              >
                <RichTextEditor placeholder="开始写点什么吧… 可以使用上方工具栏设置标题、加粗、列表等格式" />
              </Form.Item>
            </Card>

            {/* 实时预览 */}
            <Card
              className="write-card write-preview-card"
              bordered={false}
              title={
                <Space>
                  <EyeOutlined />
                  实时预览
                </Space>
              }
              extra={
                <Space>
                  <span className="preview-switch-label">{showPreview ? '已开启' : '已关闭'}</span>
                  <Switch checked={showPreview} onChange={setShowPreview} />
                </Space>
              }
            >
              {showPreview ? (
                content && stripHtml(content) ? (
                  <div
                    className="post-content write-preview-content"
                    dangerouslySetInnerHTML={{ __html: content }}
                  />
                ) : (
                  <Empty description="还没有正文内容，写点内容再预览吧" />
                )
              ) : (
                <div className="preview-placeholder">打开右上角开关，预览文章发布后的效果</div>
              )}
            </Card>
          </Col>

          {/* 右侧：发布设置 */}
          <Col xs={24} lg={8}>
            <Card className="write-card write-side-card" bordered={false} title="发布设置">
              <Form.Item
                name="category"
                label="文章分类"
                rules={[{ required: true, message: '请选择文章分类' }]}
              >
                <Select
                  placeholder="请选择分类"
                  size="large"
                  options={categories.map((c) => ({ value: c, label: c }))}
                />
              </Form.Item>

              <Form.Item
                name="tags"
                label={
                  <Space size={6}>
                    <TagsOutlined />
                    文章标签
                  </Space>
                }
                rules={[
                  { required: true, type: 'array', min: 1, message: '请至少选择或输入一个标签' },
                ]}
                extra="最多 5 个标签，可直接选择推荐标签，也可输入后按回车创建新标签"
              >
                <Select
                  mode="tags"
                  size="large"
                  placeholder="选择或输入标签"
                  maxCount={5}
                  tokenSeparators={[',', '，', ' ']}
                  options={presetTags.map((t) => ({ value: t, label: t }))}
                  allowClear
                />
              </Form.Item>

              <Form.Item
                name="summary"
                label="文章摘要"
                rules={[
                  { required: true, whitespace: true, message: '请输入文章摘要' },
                  { max: 200, message: '摘要不能超过 200 个字符' },
                ]}
              >
                <Input.TextArea
                  placeholder="用一两句话概括文章内容，展示在文章卡片上"
                  rows={4}
                  maxLength={200}
                  showCount
                />
              </Form.Item>

              <Space direction="vertical" style={{ width: '100%' }} size={12}>
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  block
                  icon={<SaveOutlined />}
                >
                  {isEditing ? '保存修改' : '发布文章'}
                </Button>
                <Button
                  size="large"
                  block
                  icon={<ArrowLeftOutlined />}
                  onClick={() => navigate(isEditing ? `/post/${id}` : '/')}
                >
                  取消
                </Button>
              </Space>
            </Card>

            <Card className="write-card write-tips-card" bordered={false}>
              <h4>
                <BulbOutlined /> 写作小贴士
              </h4>
              <ul>
                <li>标题简洁明确，5-60 个字符最佳</li>
                <li>选择合适的分类与 1-3 个精准标签</li>
                <li>摘要会展示在首页文章卡片中</li>
                <li>正文支持二级标题、引用、列表与链接</li>
                <li>发布后可在文章详情页随时编辑或删除</li>
              </ul>
              {!isEditing && (
                <div className="write-tip-link">
                  想先看看别人的文章？<Link to="/">去首页逛逛</Link>
                </div>
              )}
            </Card>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default WritePost;
