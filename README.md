# My Blog · 个人博客系统（React + Ant Design · Mock 数据版）

一个基于 **React 19 + Ant Design 5** 的个人博客单页应用（SPA），采用纯前端 + Mock 数据的方式实现，不依赖后端服务。系统模拟了真实博客的核心业务流程：注册、登录，浏览、搜索、筛选文章，查看文章详情；登录后可以发布、编辑、删除自己的文章，查看按年 / 月归档的文章时间线与统计图表，并在个人中心查看和修改个人资料。所有数据通过 `localStorage` 持久化，刷新页面后不会丢失。

> 在线演示：<https://zeroslit.github.io/my-blog/>（由 GitHub Actions 自动构建并发布到 GitHub Pages）

## 功能特性

- **用户认证**：登录、注册（Ant Design `Form` 规则校验）、退出登录；演示账号一键填入；「记住我」在 `localStorage` / `sessionStorage` 之间切换
- **文章浏览**：文章卡片列表、分页、多关键词全文搜索、分类筛选、热门标签筛选、排序（最新 / 最早 / 最多阅读）；筛选条件同步到 URL 查询参数，刷新或分享链接后仍保留
- **文章详情**：富文本正文、上一篇 / 下一篇、同分类相关文章、浏览量、阅读时长
- **文章管理**：富文本编辑器写文章 / 编辑文章、分类与多标签、摘要、实时预览、字数统计、删除二次确认
- **文章归档**：4 个统计卡片、Recharts 图表（每月发文量柱状图、分类占比饼图）、按「年 → 月」分组的 Collapse + Timeline 时间线、归档内搜索与筛选
- **个人中心**：资料展示、Modal 编辑资料、我的文章管理、创作数据图表
- **权限控制**：`PrivateRoute` 路由守卫，未登录重定向到登录页并记录来源，登录后自动跳回原页面；作者本人或管理员才能编辑 / 删除文章；403 与 404 页面
- **加分项**：响应式布局（移动端抽屉导航、卡片 1 / 2 / 3 列自适应）、暗色主题、Recharts 图表统计、搜索优化、卡片渐入与页面切换动画

## 技术栈

| 类别 | 技术选型 |
| --- | --- |
| 前端框架 | React 19（函数组件 + Hooks） |
| UI 组件库 | Ant Design 5 + @ant-design/icons |
| 路由 | React Router 7（`BrowserRouter`） |
| 状态管理 | Context API + `useState`（AuthContext / PostsContext / ThemeContext） |
| 数据图表 | Recharts 2 |
| 数据持久化 | localStorage / sessionStorage |
| 构建工具 | Create React App（react-scripts 5 / Webpack） |
| 样式方案 | 原生 CSS + CSS 变量 + 媒体查询 |

## 快速开始

环境要求：Node.js 18 / 20 LTS 或更高版本。

```bash
# 1. 安装依赖
npm install --legacy-peer-deps

# 2. 启动开发服务器
npm start
```

> `react-scripts 5` 对 React 19 的 peer 依赖声明较旧，因此安装依赖时需要加上 `--legacy-peer-deps`。

启动后浏览器访问 <http://localhost:3000>。

### 演示账号

| 角色 | 用户名 | 密码 | 昵称 |
| --- | --- | --- | --- |
| 管理员 | `admin` | `admin123` | pigStar |
| 普通用户 | `test` | `test123` | 测试用户 |
| 普通用户 | `xiaoming` | `123456` | 小明 |

登录页的演示账号区域提供「填入」按钮，可一键填充表单。

## 构建与部署

```bash
npm run build
```

构建完成后，静态文件输出在 `build/` 目录。

### GitHub Pages 自动部署

仓库已配置 GitHub Actions 工作流 `.github/workflows/deploy.yml`：每次推送到 `main` 分支（或在 Actions 页面手动触发）时自动执行：

1. `npm ci --legacy-peer-deps` 安装依赖
2. `npm run build` 构建（同时触发 `postbuild` 脚本）
3. 把 `build/` 作为 Pages 制品上传并发布

访问地址：<https://zeroslit.github.io/my-blog/>

针对 GitHub Pages 的三处适配：

- **子路径前缀**：站点地址带 `/my-blog/` 前缀，`.env.production` 中设置 `PUBLIC_URL=/my-blog`（仅生产构建生效，不影响本地 `npm start`），`src/App.js` 中 `BrowserRouter` 的 `basename` 也取自 `PUBLIC_URL`，路由跳转与静态资源路径都能正确拼接
- **SPA 路由回退**：GitHub Pages 没有服务端重写规则，`scripts/postbuild.js` 在构建后把 `build/index.html` 复制为 `build/404.html`，直接访问或刷新 `/post/:id`、`/archive` 等深层地址时仍由前端路由接管
- **构建环境**：工作流使用 Node.js 20，并设置 `CI: false`，避免 CRA 把 ESLint 警告当成构建错误

其他平台的部署说明：

项目使用 `BrowserRouter`（History 路由），部署到静态托管平台时需要配置「所有路径回退到 `index.html`」：

- **Vercel / Netlify**：导入 Git 仓库，Build Command 填 `npm run build`，Output Directory 填 `build`，平台默认支持 SPA 回退；Netlify 也可以添加 `public/_redirects` 文件，内容为 `/* /index.html 200`。
- **Nginx**：在 `server` 块中配置 `try_files $uri $uri/ /index.html;`。
- **GitHub Pages（本项目已采用）**：见上方「GitHub Pages 自动部署」。

## 项目结构

```text
myapp/
├── public/
│   ├── index.html              # HTML 模板，lang="zh-CN"，标题 My Blog
│   ├── manifest.json
│   └── favicon.ico 等静态资源
├── src/
│   ├── api/
│   │   └── mockData.js         # Mock 数据：默认资料模板、分类、推荐标签、用户、文章
│   ├── components/             # 公共组件
│   │   ├── ArchiveItem/        # 归档时间线中的文章项
│   │   ├── Charts/             # MonthlyBarChart、CategoryPieChart
│   │   ├── Footer/             # 页脚
│   │   ├── Header/             # 顶部导航（含主题开关、用户菜单、移动端抽屉）
│   │   ├── PostCard/           # 首页文章卡片
│   │   ├── PrivateRoute/       # 路由守卫
│   │   └── RichTextEditor/     # 轻量富文本编辑器
│   ├── context/                # 全局状态
│   │   ├── AuthContext.js      # 认证与个人资料
│   │   ├── PostsContext.js     # 文章增删改查与权限判断
│   │   └── ThemeContext.js     # 主题（浅色 / 暗色）
│   ├── pages/                  # 页面
│   │   ├── About/              # 个人中心
│   │   ├── Archive/            # 文章归档
│   │   ├── Auth/               # 登录 / 注册
│   │   ├── Home/               # 首页
│   │   ├── NotFound/           # 404
│   │   ├── PostDetail/         # 文章详情
│   │   └── WritePost/          # 写文章 / 编辑文章
│   ├── utils/
│   │   └── helpers.js          # 存储封装、日期、HTML 处理、颜色等工具函数
│   ├── App.js                  # 根组件：Mock 初始化、Provider、主题、路由
│   ├── App.css                 # 全局变量、布局、动画、文章排版
│   ├── index.js                # 入口
│   └── index.css               # 基础样式
├── scripts/
│   └── postbuild.js            # 构建后把 build/index.html 复制为 404.html（GitHub Pages 路由回退）
├── .github/workflows/
│   └── deploy.yml              # GitHub Actions：构建并发布到 GitHub Pages
├── .env.production             # 生产构建的 PUBLIC_URL=/my-blog
├── package.json
└── README.md
```

## 实现说明

- **数据持久化**：文章、用户、登录状态、主题偏好均保存在浏览器存储中，键名为 `blog_users`、`blog_posts`、`blog_current_user`、`blog_theme`、`blog_seed_version`；清除本站点数据后会重新写入 Mock 初始数据。
- **权限规则**：文章的作者本人（`user.id === post.authorId`）或管理员（`role === 'admin'`）可以编辑 / 删除文章，其他用户只能浏览。新增文章时以时间戳字符串作为 id，作者信息取自当前登录用户。
- **演示数据**：Mock 数据共 20 篇文章，时间跨度 2024 年 5 月至 2026 年 12 月，覆盖技术 / 旅行 / 美食 / 读书 / 随笔 5 个分类。
- **安全提示**：用户密码仅用于演示，明文保存在本地 `localStorage` 中，请勿用于真实场景。
