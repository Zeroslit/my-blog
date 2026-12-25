// src/components/RichTextEditor/index.jsx
// 轻量富文本编辑器：基于 contentEditable 与 document.execCommand 实现
// 支持加粗、斜体、下划线、删除线、标题、引用、列表、链接、清除格式、撤销/重做
// 使用方式与 Ant Design Form 兼容：<Form.Item name="content"><RichTextEditor /></Form.Item>
import React, { useEffect, useRef } from 'react';
import { Tooltip, Button, Divider } from 'antd';
import {
  BoldOutlined,
  ItalicOutlined,
  UnderlineOutlined,
  StrikethroughOutlined,
  UnorderedListOutlined,
  OrderedListOutlined,
  LinkOutlined,
  ClearOutlined,
  UndoOutlined,
  RedoOutlined,
  FontSizeOutlined,
  MessageOutlined,
} from '@ant-design/icons';
import './index.css';

const RichTextEditor = ({ value = '', onChange, placeholder = '开始写点什么吧…' }) => {
  const editorRef = useRef(null);

  // 外部 value 变化时同步到编辑区（例如编辑文章时的回填、表单重置）
  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    if (value !== el.innerHTML) {
      el.innerHTML = value || '';
    }
  }, [value]);

  const emitChange = () => {
    const el = editorRef.current;
    if (el && typeof onChange === 'function') {
      onChange(el.innerHTML);
    }
  };

  // 执行编辑命令
  const exec = (command, arg = null) => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    try {
      document.execCommand(command, false, arg);
    } catch (e) {
      console.warn('富文本命令执行失败:', command, e);
    }
    emitChange();
  };

  // 插入链接
  const handleLink = () => {
    const url = window.prompt('请输入链接地址（例如 https://example.com）', 'https://');
    if (url) {
      exec('createLink', url);
    }
  };

  // 工具栏按钮配置
  const toolButtons = [
    { key: 'bold', title: '加粗', icon: <BoldOutlined />, onClick: () => exec('bold') },
    { key: 'italic', title: '斜体', icon: <ItalicOutlined />, onClick: () => exec('italic') },
    { key: 'underline', title: '下划线', icon: <UnderlineOutlined />, onClick: () => exec('underline') },
    { key: 'strike', title: '删除线', icon: <StrikethroughOutlined />, onClick: () => exec('strikeThrough') },
    { divider: true },
    {
      key: 'h2',
      title: '二级标题',
      icon: <FontSizeOutlined />,
      onClick: () => exec('formatBlock', '<h2>'),
    },
    {
      key: 'quote',
      title: '引用',
      icon: <MessageOutlined />,
      onClick: () => exec('formatBlock', '<blockquote>'),
    },
    {
      key: 'ul',
      title: '无序列表',
      icon: <UnorderedListOutlined />,
      onClick: () => exec('insertUnorderedList'),
    },
    {
      key: 'ol',
      title: '有序列表',
      icon: <OrderedListOutlined />,
      onClick: () => exec('insertOrderedList'),
    },
    { divider: true },
    { key: 'link', title: '插入链接', icon: <LinkOutlined />, onClick: handleLink },
    { key: 'clear', title: '清除格式', icon: <ClearOutlined />, onClick: () => exec('removeFormat') },
    { divider: true },
    { key: 'undo', title: '撤销', icon: <UndoOutlined />, onClick: () => exec('undo') },
    { key: 'redo', title: '重做', icon: <RedoOutlined />, onClick: () => exec('redo') },
  ];

  return (
    <div className="rte">
      <div className="rte-toolbar" role="toolbar" aria-label="富文本工具栏">
        {toolButtons.map((btn, idx) =>
          btn.divider ? (
            <Divider key={`divider-${idx}`} type="vertical" />
          ) : (
            <Tooltip key={btn.key} title={btn.title}>
              <Button
                type="text"
                size="small"
                icon={btn.icon}
                onMouseDown={(e) => e.preventDefault()}
                onClick={btn.onClick}
                aria-label={btn.title}
              />
            </Tooltip>
          )
        )}
      </div>

      <div
        ref={editorRef}
        className="rte-content post-content"
        contentEditable
        suppressContentEditableWarning
        data-placeholder={placeholder}
        onInput={emitChange}
        onBlur={emitChange}
        role="textbox"
        aria-multiline="true"
        aria-label="文章正文"
      />
    </div>
  );
};

export default RichTextEditor;
