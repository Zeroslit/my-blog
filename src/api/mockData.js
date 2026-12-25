// src/api/mockData.js
// 博客系统 Mock 数据：用户、文章、分类、默认个人资料
// 首次打开项目时会把这些数据写入 localStorage，之后的增删改查都在 localStorage 中进行

// ---------- 默认个人资料模板（来自需求文档） ----------
export const defaultAboutInfoTemplate = {
  name: '未设置昵称',
  avatar: 'https://tu.tuhenmei.com/zb_users/upload/2023/06/202306131686617233591030.jpg',
  intro: '这个人很神秘，什么也没留下。',
  details: '欢迎来到我的博客！请登陆后完善您的个人信息！',
  email: '未设置邮箱',
  techStack: '暂无',
  interests: '暂无',
  github: '#',
  linkedin: '#',
  personalHomepage: '#',
};

// ---------- 文章分类 ----------
export const categories = ['技术', '旅行', '美食', '读书', '随笔'];

// ---------- 预设标签（写文章时可从中选择，也支持自定义） ----------
export const presetTags = [
  'React', 'JavaScript', 'CSS', '前端', 'Ant Design', 'React Router',
  'Git', '性能优化', '路由', '权限', 'Hooks', 'UI',
  '旅行', '美食', '攻略', '读书', '书单', '随笔', '效率', '成长',
];

// ---------- Mock 用户（含演示账号） ----------
// 演示账号：admin / admin123（管理员）  test / test123（普通用户）
export const mockUsers = [
  {
    id: 'u1',
    username: 'admin',
    password: 'admin123',
    nickname: 'pigStar',
    role: 'admin',
    about: {
      ...defaultAboutInfoTemplate,
      name: 'pigStar',
      email: 'pigstar@example.com',
      intro: '热爱前端与生活的开发者，记录技术与日常。',
      details:
        '你好，我是 pigStar，一名前端开发爱好者。平时喜欢研究 React、写博客、拍照片、探店美食。这个博客用来记录学习笔记与生活碎片，希望对你有所帮助。',
      techStack: 'React / JavaScript / Ant Design / Node.js',
      interests: '摄影、美食、旅行、跑步',
      github: 'https://github.com/',
      linkedin: 'https://www.linkedin.com/',
      personalHomepage: 'https://example.com/',
    },
  },
  {
    id: 'u2',
    username: 'test',
    password: 'test123',
    nickname: '测试用户',
    role: 'user',
    about: {
      ...defaultAboutInfoTemplate,
      name: '测试用户',
      email: 'test@example.com',
      intro: '一个正在学习前端的小白。',
      details: '正在学习 React 与 Ant Design，希望早日独立完成一个完整项目。',
      techStack: 'HTML / CSS / JavaScript',
      interests: '追剧、听歌',
    },
  },
  {
    id: 'u3',
    username: 'xiaoming',
    password: '123456',
    nickname: '小明',
    role: 'user',
    about: {
      ...defaultAboutInfoTemplate,
      name: '小明',
      intro: '喜欢到处走走的旅行爱好者。',
      details: '用脚步丈量世界，用文字记录风景。',
      techStack: '暂无',
      interests: '旅行、摄影',
    },
  },
];

// ---------- Mock 文章数据 ----------
// 字段说明：id、title、author、authorId、date、category、tags、summary、content(HTML)、views
export const mockPosts = [
  {
    id: '1766735622630',
    title: '武汉美食打卡全攻略：在烟火气里吃透江湖味',
    author: 'pigStar',
    authorId: 'u1',
    date: '2025-12-26 15:53:42',
    category: '美食',
    tags: ['武汉', '美食', '攻略'],
    views: 328,
    summary:
      '武汉的美食，从来都藏在市井烟火里。热干面的芝麻酱香飘满老巷，糊汤粉的鲜气裹着油条钻进鼻腔，小龙虾的麻辣在夏夜的排档里沸腾——这座被长江与汉水滋养的城市，连美食都带着江湖的豪爽与鲜活。这份超全武汉美食攻略，带你从清晨吃到深夜，吃透武汉的专属味道。',
    content: `<h2>过早：武汉人的清晨仪式</h2>
<p>来武汉的第一件事，一定是去“过早”。热干面、豆皮、面窝、糊汤粉、蛋酒……琳琅满目的早点能让你连吃一周不重样。</p>
<p><strong>热干面</strong>是武汉的名片。碱水面过油晾凉，吃之前用沸水烫热，淋上芝麻酱、香油、蒜水、酸豆角和葱花，趁热拌匀，酱香浓郁、面条筋道。</p>
<blockquote>推荐去处：粮道街、户部巷、山海关路，都是本地人爱去的老牌早点街。</blockquote>
<h2>正餐：江湖气里的鲜与辣</h2>
<p>武汉人把吃叫作“撮”，可见对美食的随性与热爱。排骨藕汤是家常菜里的代表，粉糯的莲藕吸饱了排骨的肉香，一口下去暖到胃里。</p>
<ul>
<li><strong>武昌鱼</strong>：清蒸最能体现鲜味，鱼肉细嫩，汤汁清甜</li>
<li><strong>油焖大虾</strong>：夏夜排档的灵魂，麻辣鲜香</li>
<li><strong>三鲜豆皮</strong>：外脆里糯，蛋香扑鼻</li>
</ul>
<h2>夜宵：江边的烟火与晚风</h2>
<p>夜幕降临后，吉庆街、万松园路热闹起来。约上三五好友，点一份小龙虾、几串烧烤，再来一瓶冰镇啤酒，吹着江风聊天，这就是武汉的夜晚。</p>
<h2>小贴士</h2>
<ul>
<li>过早尽量在上午九点前，热门摊位排队较长</li>
<li>热干面建议现拌现吃，放久了会坨</li>
<li>夏季吃虾记得搭配凉茶或绿豆汤</li>
</ul>
<p>武汉是一座需要慢慢“吃”的城市，愿你也能在烟火气里，吃出属于自己的江湖味。</p>`,
  },
  {
    id: '1766735622631',
    title: 'React 19 新特性上手指南：从 Hooks 到 Actions',
    author: 'pigStar',
    authorId: 'u1',
    date: '2026-12-18 10:20:00',
    category: '技术',
    tags: ['React', '前端', 'JavaScript'],
    views: 256,
    summary:
      'React 19 带来了 Actions、use()、useOptimistic 等一批新能力，让表单提交和数据加载更加自然。本文结合实际代码，带你快速了解 React 19 的核心变化以及迁移时的注意事项。',
    content: `<h2>React 19 带来了什么</h2>
<p>React 19 是近年来变化较大的一次版本更新，重点在于让<strong>数据交互</strong>和<strong>表单处理</strong>写起来更顺手。对于课程设计这样的小型项目，最直观的感受是代码量变少了。</p>
<h2>Async Actions</h2>
<p>在 React 19 中，你可以在 transition 中直接处理异步函数，配合 useActionState 管理表单状态，不再需要手写一堆 loading 与 error 的样板代码。</p>
<blockquote>提示：Action 本质上是把“提交 → 等待 → 更新结果”这一步收敛到框架层，让状态流转更清晰。</blockquote>
<h2>use() 与 Suspense</h2>
<p>新的 use() Hook 可以在组件中读取 Promise 或 Context，配合 Suspense 实现更细粒度的加载状态控制。</p>
<ul>
<li>use() 可以读取 Promise，比 useEffect + useState 更简洁</li>
<li>服务端组件中的 use(Context) 用法更灵活</li>
<li>需要配合 Suspense 边界使用</li>
</ul>
<h2>迁移注意事项</h2>
<ul>
<li>部分依赖 ReactDOM.render 的第三方库需要升级到兼容版本</li>
<li>Ant Design 5.x 建议使用 App 组件上下文来调用 message、modal，避免静态方法兼容问题</li>
<li>ref 可以直接作为 prop 传递，函数组件不再需要 forwardRef</li>
</ul>
<h2>小结</h2>
<p>React 19 并不要求你立刻用上所有新特性，但理解 Actions 与 use() 的设计思路，能帮助我们在写表单和数据请求时写出更清晰的代码。</p>`,
  },
  {
    id: '1766735622632',
    title: '用 Ant Design 5 搭建高颜值后台管理系统',
    author: '测试用户',
    authorId: 'u2',
    date: '2026-11-30 09:15:00',
    category: '技术',
    tags: ['Ant Design', 'React', 'UI'],
    views: 184,
    summary:
      'Ant Design 提供了一整套开箱即用的企业级组件。本文从布局、表格、表单、主题四个方面，总结如何用 Ant Design 快速搭建一个整洁美观的管理系统界面。',
    content: `<h2>为什么选择 Ant Design</h2>
<p>对于一个课程项目来说，时间有限，自己从零实现所有交互组件并不现实。Ant Design 的优势在于<strong>组件齐全、文档完善、风格统一</strong>。</p>
<h2>Layout 布局</h2>
<p>常见的后台布局是“侧边栏 + 顶部栏 + 内容区”。使用 Layout、Sider、Header、Content 四个组件即可快速完成，再配合 Menu 管理导航高亮。</p>
<h2>Table 与 Form</h2>
<p>数据展示的核心是 Table，通过 columns 配置可以轻松实现排序、筛选、分页和自定义渲染。表单则由 Form 统一管理数据与校验规则：</p>
<ul>
<li>required、min、max 等内置规则覆盖大部分场景</li>
<li>validateFields 返回 Promise，方便处理提交</li>
<li>Form.useForm 可以在弹窗中回填与重置数据</li>
</ul>
<h2>主题配置</h2>
<p>通过 ConfigProvider 的 theme.token 可以统一修改主色、圆角、字体等设计变量。结合 theme.darkAlgorithm 还能一键切换暗色模式，无需额外编写样式。</p>
<blockquote>建议把主题配置抽出成独立对象，方便在浅色与暗色之间切换。</blockquote>
<h2>总结</h2>
<p>Ant Design 能帮我们快速把注意力集中在业务逻辑上。熟悉常用组件的 API 之后，搭建一个界面整洁、交互完整的管理系统并不困难。</p>`,
  },
  {
    id: '1766735622633',
    title: '深秋的西湖：一场说走就走的旅行',
    author: '小明',
    authorId: 'u3',
    date: '2026-11-12 18:30:00',
    category: '旅行',
    tags: ['杭州', '西湖', '旅行'],
    views: 142,
    summary:
      '十一月的杭州，秋意正浓。没有盛夏的燥热，也没有假期的拥挤，租一辆自行车沿着西湖慢慢骑行，看残荷、落叶与湖面上的薄雾，是这个秋天最惬意的事。',
    content: `<h2>出发前的准备</h2>
<p>这次去杭州是完全临时起意，提前两天订了高铁票和湖边的民宿。十一月中旬的杭州气温在十到十八度之间，早晚有些凉，带一件薄外套刚刚好。</p>
<h2>骑行西湖</h2>
<p>从断桥出发，沿着白堤一路骑到孤山，再到苏堤。湖边的梧桐和银杏都黄了，风一吹，叶子落在水面上，像一幅慢慢展开的画。</p>
<ul>
<li><strong>断桥</strong>：清晨人少，适合拍照</li>
<li><strong>孤山</strong>：可以顺路去西泠印社看看</li>
<li><strong>苏堤</strong>：全长近三公里，骑行很舒服</li>
</ul>
<blockquote>建议早上七点前出门，湖面上的晨雾还没有散，景色最好。</blockquote>
<h2>灵隐寺与龙井村</h2>
<p>第二天去了灵隐寺，山间空气清新。下午到龙井村喝了杯新茶，坐在茶农的小院里晒太阳，一下午就这么过去了。</p>
<h2>美食记录</h2>
<ul>
<li>片儿川：面条劲道，雪菜和笋片很鲜</li>
<li>西湖醋鱼：酸甜口，见仁见智</li>
<li>葱包桧：街边小吃，适合当点心</li>
</ul>
<p>旅行不一定要去很远的地方，有时候换个城市走一走，就能把生活的电量重新充满。</p>`,
  },
  {
    id: '1766735622634',
    title: '《活着》读后感：在苦难中寻找生命的意义',
    author: 'pigStar',
    authorId: 'u1',
    date: '2026-10-25 21:05:00',
    category: '读书',
    tags: ['余华', '读后感', '文学'],
    views: 203,
    summary:
      '余华的《活着》用平静的笔调讲述了一个普通人福贵的一生。读完久久不能平静，那些关于苦难、坚韧与亲情的片段，让人重新思考“活着”本身的意义。',
    content: `<h2>一个普通人的一生</h2>
<p>《活着》讲述的是地主少爷福贵从纨绔子弟到一无所有，再到亲人一个个离去的漫长一生。余华没有刻意煽情，而是用一种近乎冷静的语调，把时代的变迁与个人的命运交织在一起。</p>
<h2>苦难不是主题，活着才是</h2>
<p>书中最打动我的，是福贵在一次次失去之后依然选择活下去的姿态。他的坚韧不是豪言壮语，而是日出而作、日落而息的日常。</p>
<blockquote>人是为活着本身而活着的，而不是为了活着之外的任何事物所活着。</blockquote>
<h2>那些温暖的细节</h2>
<ul>
<li>家珍始终如一的陪伴，是福贵生命里最重要的光</li>
<li>有庆的懂事与善良，让人格外心疼</li>
<li>老牛“福贵”的结局，是整本书最温柔的注脚</li>
</ul>
<h2>读完之后的思考</h2>
<p>我们常常为成绩、工作、未来的不确定性焦虑，却忽略了生活本身已经给予我们很多东西。珍惜身边的人，认真过好每一天，或许就是对“活着”最好的回答。</p>`,
  },
  {
    id: '1766735622635',
    title: 'CSS 布局进化史：从 Float 到 Grid',
    author: '测试用户',
    authorId: 'u2',
    date: '2026-10-08 14:40:00',
    category: '技术',
    tags: ['CSS', '前端', '布局'],
    views: 167,
    summary:
      '网页布局技术经历了从表格、浮动、定位到 Flexbox 再到 Grid 的演变。回顾这段历史，不仅能帮助我们理解旧代码，也能更清楚地知道在不同场景下该选择哪种布局方案。',
    content: `<h2>早期：表格与浮动</h2>
<p>在 CSS 布局还不成熟的年代，人们用 table 来排版，后来又流行用 float 实现多栏布局。浮动布局需要额外清除浮动，稍不注意就会出现高度塌陷。</p>
<pre><code>.left { float: left; width: 200px; }
.clearfix::after { content: ""; display: table; clear: both; }</code></pre>
<h2>Flexbox：一维布局的利器</h2>
<p>Flexbox 的出现解决了对齐、分布与自适应顺序的问题，非常适合导航栏、工具条、卡片内部排版这类一维布局。</p>
<ul>
<li>justify-content 控制主轴对齐</li>
<li>align-items 控制交叉轴对齐</li>
<li>flex: 1 让子项自动平分剩余空间</li>
</ul>
<h2>Grid：二维布局的新时代</h2>
<p>Grid 是为二维布局设计的。通过 grid-template-columns 与 repeat、minmax、auto-fit 等函数，可以轻松写出自适应的卡片网格。</p>
<pre><code>.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}</code></pre>
<h2>如何选择</h2>
<p>简单记：<strong>内容驱动的线性排列用 Flex，整体页面骨架的网格划分用 Grid</strong>。两者不是替代关系，实际项目中经常配合使用。</p>`,
  },
  {
    id: '1766735622636',
    title: '程序员的一天：如何高效管理时间',
    author: 'pigStar',
    authorId: 'u1',
    date: '2026-09-20 08:00:00',
    category: '随笔',
    tags: ['效率', '时间管理', '程序员'],
    views: 121,
    summary:
      '每天都有写不完的代码、开不完的会、回不完的消息，时间到底去了哪里？分享几个我亲测有效的时间管理小习惯，帮你把精力花在真正重要的事情上。',
    content: `<h2>早晨：先做最重要的一件事</h2>
<p>每天早上到工位后的一小时是注意力最集中的时候。我习惯先不打开聊天软件，而是把当天最重要的一件事先推进掉，比如完成一个核心功能或解决一个卡了一天的问题。</p>
<h2>番茄工作法</h2>
<p>以 25 分钟为一个专注单元，中间休息 5 分钟。对于写代码这种需要沉浸的任务，也可以调整为 45 + 10。</p>
<ul>
<li>开始前写下这 25 分钟要完成的具体目标</li>
<li>手机静音，关闭无关的网页标签</li>
<li>被临时打断时记在便签上，休息时再处理</li>
</ul>
<h2>减少上下文切换</h2>
<p>频繁在多个任务之间切换，会消耗大量精力。能合并的事情尽量合并，比如把回消息、提问题集中在固定时间段处理。</p>
<blockquote>一天能完成两件真正重要的事，就已经是高效的一天。</blockquote>
<h2>下班前的复盘</h2>
<p>花五分钟记录今天完成了什么、卡在哪里、明天第一件事做什么。第二天早上打开笔记，就能立刻进入状态。</p>`,
  },
  {
    id: '1766735622637',
    title: '成都三日游：火锅、熊猫与慢生活',
    author: '小明',
    authorId: 'u3',
    date: '2026-09-02 20:10:00',
    category: '旅行',
    tags: ['成都', '熊猫', '美食'],
    views: 178,
    summary:
      '“少不入川，老不出蜀。”成都的慢节奏真的会让人上瘾。三天时间，看大熊猫、吃火锅、逛宽窄巷子，再找个茶馆坐一下午，行程不紧不慢刚刚好。',
    content: `<h2>第一天：宽窄巷子与春熙路</h2>
<p>到达成都已是中午，放下行李先去吃了顿冒菜。下午逛宽窄巷子，青砖灰瓦、川西民居，巷子里有不少手工艺小店。晚上去春熙路看熊猫爬楼，顺便吃了第一顿火锅。</p>
<h2>第二天：大熊猫繁育研究基地</h2>
<p>看熊猫一定要早起！建议七点半前到门口，熊猫上午最活跃，十点以后很多都开始睡觉了。</p>
<ul>
<li>提前在公众号预约门票</li>
<li>园区很大，穿舒适的鞋子</li>
<li>月亮产房的熊猫宝宝最受欢迎</li>
</ul>
<h2>第三天：人民公园喝茶</h2>
<p>最后一天不安排景点，去人民公园鹤鸣茶社点一杯盖碗茶，体验一次采耳，看看本地人打牌聊天，感受成都真正的慢生活。</p>
<blockquote>成都的节奏是：慢慢来，比较快。</blockquote>
<h2>美食清单</h2>
<ul>
<li>火锅：牛油锅底配毛肚、鸭肠</li>
<li>串串香：按签计价，适合晚上当宵夜</li>
<li>钟水饺、龙抄手、担担面：小吃一次尝个遍</li>
</ul>`,
  },
  {
    id: '1766735622638',
    title: 'React Router 7 路由实战：从入门到权限控制',
    author: 'pigStar',
    authorId: 'u1',
    date: '2026-08-15 16:20:00',
    category: '技术',
    tags: ['React Router', '路由', '权限'],
    views: 289,
    summary:
      '单页应用的核心之一就是路由。本文以 React Router 7 为例，介绍基础路由配置、动态路由、编程式导航，以及如何结合登录状态实现路由守卫和未登录回跳。',
    content: `<h2>安装与基础配置</h2>
<p>React Router 7 仍然提供了熟悉的 BrowserRouter、Routes、Route 等组件，与 React 19 可以很好地配合使用。</p>
<pre><code>import { BrowserRouter, Routes, Route } from 'react-router-dom';

&lt;BrowserRouter&gt;
  &lt;Routes&gt;
    &lt;Route path="/" element={&lt;Home /&gt;} /&gt;
    &lt;Route path="/post/:id" element={&lt;PostDetail /&gt;} /&gt;
  &lt;/Routes&gt;
&lt;/BrowserRouter&gt;</code></pre>
<h2>动态路由与编程式导航</h2>
<p>使用 useParams 获取地址栏参数，比如文章 id；使用 useNavigate 在提交表单后跳转到详情页。</p>
<h2>嵌套路由与布局</h2>
<p>把 Header、Footer 抽取为布局组件，通过 Outlet 渲染子路由页面，可以避免在每个页面重复写导航栏。</p>
<h2>路由守卫</h2>
<p>所谓路由守卫，本质上是条件渲染：未登录时不渲染目标页面，而是渲染 Navigate 组件跳转到登录页。</p>
<pre><code>function PrivateRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) {
    return &lt;Navigate to="/auth" replace state={{ from: location }} /&gt;;
  }
  return children;
}</code></pre>
<h2>登录后回跳原页面</h2>
<p>跳转时把当前 location 放进 state，登录成功后从 location.state.from 取出原路径并跳转，就能实现“登录后回到原访问页面”的体验。</p>
<blockquote>注意：渲染过程中不要直接调用 navigate，用 Navigate 组件或放在 useEffect 中更稳妥。</blockquote>`,
  },
  {
    id: '1766735622639',
    title: '家常红烧肉的做法，肥而不腻的秘诀',
    author: '测试用户',
    authorId: 'u2',
    date: '2026-07-28 11:45:00',
    category: '美食',
    tags: ['家常菜', '红烧肉', '食谱'],
    views: 156,
    summary:
      '红烧肉是一道看似简单、做好却不容易的家常菜。关键在选肉、炒糖色和火候控制。按这个步骤做，出锅色泽红亮、肥而不腻，配米饭能吃两碗。',
    content: `<h2>食材准备</h2>
<ul>
<li>五花肉 500 克（选肥瘦相间的三层肉）</li>
<li>冰糖 20 克、生抽 2 勺、老抽 1 勺、料酒 2 勺</li>
<li>葱、姜、八角 2 个、香叶 2 片</li>
</ul>
<h2>步骤</h2>
<ol>
<li>五花肉切成麻将大小的块，冷水下锅，加姜片和料酒焯水三分钟，捞出洗净沥干。</li>
<li>锅里少放油，小火下冰糖慢慢炒至琥珀色，注意不要炒糊。</li>
<li>倒入五花肉翻炒上色，加入葱姜、八角、香叶炒香。</li>
<li>加生抽、老抽、料酒翻炒均匀，倒入没过肉的热水，大火烧开后转小火炖 50 分钟。</li>
<li>最后开大火收汁，汤汁浓稠裹在肉上即可出锅。</li>
</ol>
<h2>肥而不腻的三个秘诀</h2>
<ul>
<li><strong>焯水要冷水下锅</strong>，逼出多余血水和油脂</li>
<li><strong>炒糖色用小火</strong>，颜色红亮不发苦</li>
<li><strong>收汁不要过早</strong>，让肉充分吸收汤汁再收浓</li>
</ul>
<blockquote>炖肉时加几片山楂或一小勺醋，可以让肉更容易软烂。</blockquote>
<p>撒上一把葱花，一碗热腾腾的红烧肉就做好了，快去试试吧！</p>`,
  },
  {
    id: '1766735622640',
    title: '从零开始学 Git：常用命令速查手册',
    author: '小明',
    authorId: 'u3',
    date: '2026-07-05 09:30:00',
    category: '技术',
    tags: ['Git', '版本控制', '工具'],
    views: 214,
    summary:
      'Git 是每个开发者都必须掌握的工具。本文整理了日常开发中最常用的 Git 命令，包括初始化、提交、分支、合并、远程仓库和撤销操作，适合作为入门速查手册。',
    content: `<h2>初始化与提交</h2>
<pre><code>git init
git add .
git commit -m "feat: 初始化项目"
git log --oneline</code></pre>
<h2>分支操作</h2>
<ul>
<li>git branch：查看分支</li>
<li>git switch -c feature/login：创建并切换到新分支</li>
<li>git merge feature/login：合并分支到当前分支</li>
<li>git branch -d feature/login：删除已合并的分支</li>
</ul>
<h2>远程仓库</h2>
<pre><code>git remote add origin https://gitee.com/user/blog.git
git push -u origin master
git pull origin master</code></pre>
<h2>撤销与回退</h2>
<ul>
<li>git restore file：丢弃工作区的修改</li>
<li>git reset HEAD~1：撤销最近一次提交，保留修改</li>
<li>git revert &lt;commit&gt;：生成一个新提交来撤销指定提交</li>
</ul>
<blockquote>注意：已推送到远程仓库的提交，尽量使用 revert 而不是 reset，避免影响其他协作者。</blockquote>
<h2>提交信息规范</h2>
<p>推荐使用 feat、fix、docs、style、refactor、chore 等前缀，让提交记录一目了然。</p>`,
  },
  {
    id: '1766735622641',
    title: '夏日书单推荐：五本适合慢读的书',
    author: 'pigStar',
    authorId: 'u1',
    date: '2026-06-18 19:00:00',
    category: '读书',
    tags: ['书单', '阅读', '推荐'],
    views: 132,
    summary:
      '夏天适合读一些节奏舒缓、读起来让人安静的书。整理了最近读过的五本书，涵盖散文、小说与随笔，每一本都值得在午后配一杯冰饮慢慢翻看。',
    content: `<h2>1.《人间草木》——汪曾祺</h2>
<p>汪曾祺的文字平淡而有味，写草木、写吃食、写故乡，字里行间都是对生活的热爱。适合睡前读一两篇。</p>
<h2>2.《我们仨》——杨绛</h2>
<p>一本很薄的书，写一家人相守相助的点滴。语言克制，情感却格外深沉。</p>
<h2>3.《小王子》——圣埃克苏佩里</h2>
<p>不同的年纪读会有不同的感受。愿你永远记得自己也曾是个孩子。</p>
<h2>4.《月亮与六便士》——毛姆</h2>
<p>关于理想与现实的追问。读完不妨问问自己：我的“月亮”是什么？</p>
<h2>5.《山茶文具店》——小川糸</h2>
<p>镰仓的一家文具店，替人代笔写信的故事。温柔治愈，适合夏天。</p>
<blockquote>读书不必追求数量，能有一两句话留在心里，就已经很好了。</blockquote>`,
  },
  {
    id: '1766735622642',
    title: '我的 2026 上半年复盘',
    author: '测试用户',
    authorId: 'u2',
    date: '2026-06-01 22:15:00',
    category: '随笔',
    tags: ['复盘', '总结', '成长'],
    views: 98,
    summary:
      '不知不觉 2026 年已经过去一半。回顾这半年的学习、生活与心态变化，记录一些做得好的地方和需要改进的地方，为下半年定个小目标。',
    content: `<h2>学习方面</h2>
<p>上半年系统学习了 React 基础与 Ant Design 的使用，独立完成了几个小练习。最大的收获是养成了看官方文档的习惯。</p>
<ul>
<li>完成 React 基础学习并做了笔记</li>
<li>熟悉了 Hooks 的常见用法</li>
<li>开始尝试写技术博客</li>
</ul>
<h2>生活方面</h2>
<p>坚持每周运动三次，读完了六本书。作息比去年规律了不少，但偶尔还是会熬夜。</p>
<h2>需要改进的地方</h2>
<ul>
<li>学习计划有时过于理想化，执行不到位</li>
<li>遇到问题容易先搜答案，缺乏独立调试的耐心</li>
<li>碎片化刷手机的时间偏多</li>
</ul>
<h2>下半年的小目标</h2>
<p>完成一个完整的课程项目；每周输出一篇学习笔记；坚持早睡早起。</p>`,
  },
  {
    id: '1766735622643',
    title: 'JavaScript 异步编程：回调、Promise 与 async/await',
    author: 'pigStar',
    authorId: 'u1',
    date: '2026-04-22 15:10:00',
    category: '技术',
    tags: ['JavaScript', '异步', 'Promise'],
    views: 245,
    summary:
      'JavaScript 是单线程语言，异步编程是绕不开的话题。本文梳理从回调函数到 Promise 再到 async/await 的演进过程，并结合常见场景讲解异步代码的写法与错误处理。',
    content: `<h2>回调函数</h2>
<p>最早的异步写法是回调。当异步操作嵌套层级过多时，代码会形成所谓的“回调地狱”，难以阅读和维护。</p>
<h2>Promise</h2>
<p>Promise 把异步结果包装成一个对象，支持链式调用，把嵌套变成了串联：</p>
<pre><code>fetch('/api/posts')
  .then(res =&gt; res.json())
  .then(data =&gt; console.log(data))
  .catch(err =&gt; console.error(err));</code></pre>
<h2>async / await</h2>
<p>async/await 是基于 Promise 的语法糖，让异步代码写起来像同步一样，配合 try/catch 处理错误更加直观。</p>
<pre><code>async function loadPosts() {
  try {
    const res = await fetch('/api/posts');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('加载失败', err);
    return [];
  }
}</code></pre>
<h2>常见坑</h2>
<ul>
<li>forEach 中不能直接 await，应使用 for...of 或 Promise.all</li>
<li>多个互不依赖的请求可以用 Promise.all 并发执行</li>
<li>忘记 return Promise 会导致调用方无法捕获错误</li>
</ul>
<blockquote>理解事件循环是掌握异步编程的基础：同步代码先执行，宏任务与微任务按规则排队执行。</blockquote>`,
  },
  {
    id: '1766735622644',
    title: '春日踏青：去婺源看油菜花',
    author: '小明',
    authorId: 'u3',
    date: '2026-03-28 10:00:00',
    category: '旅行',
    tags: ['婺源', '春天', '旅行'],
    views: 115,
    summary:
      '三月的婺源，油菜花开满了梯田，白墙黛瓦的徽派村落点缀在金色花海之间。周末两天一夜，看篁岭晒秋、江岭花海，感受春天最明媚的样子。',
    content: `<h2>最佳观赏时间</h2>
<p>婺源的油菜花期通常在三月中下旬，江岭与篁岭是最经典的两个观景地。建议避开周末高峰，清晨光线最好。</p>
<h2>行程安排</h2>
<ul>
<li><strong>第一天上午</strong>：江岭观景台，层层叠叠的梯田花海</li>
<li><strong>第一天下午</strong>：篁岭古村，看晒秋人家与索道</li>
<li><strong>第二天上午</strong>：李坑、汪口，逛徽派古村落</li>
</ul>
<h2>拍照小技巧</h2>
<p>清晨有薄雾时出片效果最好，可以等一缕阳光穿过云层照在花海上。穿浅色衣服，与金黄色的花田更搭配。</p>
<h2>注意事项</h2>
<ul>
<li>花田里泥土松软，穿防滑的运动鞋</li>
<li>景区内餐饮偏贵，可以自带一些干粮</li>
<li>赏花请走栈道，不要踩踏农作物</li>
</ul>
<blockquote>花期很短，春天也很短，想去看的花就趁早出发吧。</blockquote>`,
  },
  {
    id: '1766735622645',
    title: '深夜食堂：一碗阳春面的温暖',
    author: 'pigStar',
    authorId: 'u1',
    date: '2026-02-14 23:20:00',
    category: '美食',
    tags: ['面食', '深夜食堂', '生活'],
    views: 109,
    summary:
      '加班到深夜，楼下那家开了十几年的小面馆还亮着灯。一碗热气腾腾的阳春面，一勺猪油、一把葱花、一点酱油，简单却足以抚慰疲惫。',
    content: `<h2>简单的食材</h2>
<p>阳春面用料极简：细面、猪油、酱油、葱花、高汤。正因为简单，每一个细节都显得重要。</p>
<h2>好吃的关键</h2>
<ul>
<li><strong>猪油</strong>：一小勺猪油是灵魂，香气全靠它</li>
<li><strong>汤底</strong>：用骨头汤或鸡汤，没有的话开水加一点虾皮也行</li>
<li><strong>面条</strong>：细面下锅，煮到断生即可，捞出前加一勺凉水</li>
<li><strong>葱花</strong>：一定要最后撒，保持翠绿和清香</li>
</ul>
<h2>做法</h2>
<ol>
<li>碗里放一勺猪油、一勺生抽、少许盐和葱花</li>
<li>冲入滚烫的高汤，把调料化开</li>
<li>另起锅煮面，煮熟后捞入碗中</li>
<li>滴几滴香油，拌匀即可</li>
</ol>
<blockquote>很多时候，治愈人的不是山珍海味，而是一碗熟悉的味道。</blockquote>
<p>下次加班晚归，也给自己煮一碗热汤面吧。</p>`,
  },
  {
    id: '1766735622646',
    title: '2025 年度总结：在变化中成长',
    author: 'pigStar',
    authorId: 'u1',
    date: '2025-12-31 20:00:00',
    category: '随笔',
    tags: ['年度总结', '2025', '成长'],
    views: 174,
    summary:
      '又到一年年末。回看 2025 年，有收获也有遗憾，有迷茫也有坚持。写下这一年的关键词与故事，感谢一路同行的自己，也期待更好的 2026。',
    content: `<h2>年度关键词</h2>
<p>如果用一个词概括 2025，我想是“变化”。从学习方向到生活习惯，很多事情都和年初设想的有所不同。</p>
<h2>做得不错的事</h2>
<ul>
<li>坚持写博客，累计输出二十多篇文章</li>
<li>系统学习了前端工程化相关知识</li>
<li>去了三座没去过的城市</li>
</ul>
<h2>留下的遗憾</h2>
<ul>
<li>读书计划只完成了一半</li>
<li>运动习惯断断续续</li>
<li>面对变化时容易焦虑，需要更多耐心</li>
</ul>
<h2>写给 2026</h2>
<blockquote>不必和别人比较，按照自己的节奏，把每一件小事做好。</blockquote>
<p>新的一年，希望能保持好奇、保持学习、保持热爱。</p>`,
  },
  {
    id: '1766735622647',
    title: '前端性能优化清单：让页面飞起来',
    author: '测试用户',
    authorId: 'u2',
    date: '2025-11-10 13:50:00',
    category: '技术',
    tags: ['性能优化', '前端', '工程化'],
    views: 198,
    summary:
      '页面加载慢、交互卡顿是常见的前端性能问题。本文从资源加载、渲染、代码三个层面整理了一份可落地的性能优化清单，帮助你在项目中逐项排查和优化。',
    content: `<h2>资源加载优化</h2>
<ul>
<li>压缩图片，优先使用 WebP 格式</li>
<li>开启代码分割与懒加载，减少首屏资源体积</li>
<li>静态资源使用 CDN 与长缓存策略</li>
</ul>
<h2>渲染优化</h2>
<ul>
<li>列表渲染提供稳定的 key，减少不必要的重渲染</li>
<li>长列表使用虚拟滚动或分页</li>
<li>避免频繁操作 DOM，批量更新样式</li>
</ul>
<h2>代码层面</h2>
<ul>
<li>使用 React.memo、useMemo、useCallback 优化重复计算和渲染</li>
<li>按需引入组件库，避免全量打包</li>
<li>生产构建开启压缩与 tree-shaking</li>
</ul>
<blockquote>性能优化要遵循“先测量，再优化”的原则，使用 Lighthouse 等工具定位真正的瓶颈。</blockquote>
<h2>小结</h2>
<p>性能优化不是一次性工作，而是贯穿开发始终的习惯。建立清单，逐项检查，你会发现页面能明显变快。</p>`,
  },
  {
    id: '1766735622648',
    title: '《置身事内》读书笔记：读懂中国经济的底层逻辑',
    author: 'pigStar',
    authorId: 'u1',
    date: '2025-08-20 21:30:00',
    category: '读书',
    tags: ['经济学', '读书笔记', '中国'],
    views: 160,
    summary:
      '兰小欢的《置身事内》以通俗的语言讲述了中国地方政府与经济发展的关系。读完对地方政府、土地财政、城市化等问题有了更具体的理解。',
    content: `<h2>为什么值得读</h2>
<p>这本书最大的特点是“接地气”。它没有停留在抽象的经济学模型上，而是从地方政府的具体行为出发，解释了我们在新闻里常看到的种种现象。</p>
<h2>核心内容梳理</h2>
<ul>
<li><strong>地方政府的权力与事务</strong>：事权划分与财政支出的关系</li>
<li><strong>土地财政</strong>：土地如何成为城市化的重要资金来源</li>
<li><strong>政府投融资</strong>：城投公司的运作方式与风险</li>
<li><strong>产业政策</strong>：政府与市场在产业发展中的角色</li>
</ul>
<h2>印象最深的一段</h2>
<blockquote>了解现实，才能理解政策；理解政策，才能更好地预判未来。</blockquote>
<h2>读后感想</h2>
<p>经济学并不遥远，它和每个人的工作、城市化进程、产业发展息息相关。推荐给想了解中国现实经济运行的读者。</p>`,
  },
  {
    id: '1766735622649',
    title: '青岛看海：啤酒、海风与红瓦绿树',
    author: '小明',
    authorId: 'u3',
    date: '2024-05-03 09:00:00',
    category: '旅行',
    tags: ['青岛', '海边', '旅行'],
    views: 187,
    summary:
      '五一假期的青岛，海风里带着啤酒的麦芽香。沿着海边栈道慢慢走，看红瓦绿树、碧海蓝天，在老城区的小巷里找一家咖啡馆，度过悠闲的假期。',
    content: `<h2>第一天：栈桥与八大关</h2>
<p>栈桥是青岛的标志，回澜阁立在海中央。下午去八大关，十条以关命名的街道两侧种满了各色树木，各国建筑风格迥异，很适合散步。</p>
<h2>第二天：崂山与啤酒博物馆</h2>
<p>上午爬崂山仰口景区，山海相连，视野开阔。下午回到市区，参观了青岛啤酒博物馆，了解百年酿造历史，还尝到了刚下线的原浆啤酒。</p>
<ul>
<li>崂山建议坐索道上山，节省体力</li>
<li>啤酒博物馆的门票包含两杯啤酒</li>
</ul>
<h2>第三天：信号山与大学路</h2>
<p>信号山不高，但可以俯瞰整个老城区的红瓦屋顶。下山后逛大学路，咖啡馆与小书店很多，适合慢慢消磨时间。</p>
<h2>美食推荐</h2>
<ul>
<li>辣炒蛤蜊、鲅鱼水饺、海菜凉粉</li>
<li>街头袋装啤酒，边走边喝</li>
</ul>
<blockquote>海边的风吹走了所有烦恼，这就是旅行最好的意义。</blockquote>`,
  },
];

// 默认导出（方便按需引用）
export default {
  defaultAboutInfoTemplate,
  categories,
  presetTags,
  mockUsers,
  mockPosts,
};
