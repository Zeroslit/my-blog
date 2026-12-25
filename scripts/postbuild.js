// 构建后处理：把 build/index.html 复制为 build/404.html
// GitHub Pages 没有服务端路由，访问 /my-blog/post/123 这类深层地址时会返回 404.html；
// 让 404.html 与 index.html 内容一致，前端路由（BrowserRouter + basename）就能接管并渲染正确页面。
const fs = require('fs');
const path = require('path');

const buildDir = path.resolve(__dirname, '..', 'build');
const indexFile = path.join(buildDir, 'index.html');
const notFoundFile = path.join(buildDir, '404.html');

if (!fs.existsSync(indexFile)) {
  console.error('postbuild: 未找到 build/index.html，请先执行 npm run build');
  process.exit(1);
}

fs.copyFileSync(indexFile, notFoundFile);
console.log('postbuild: 已生成 build/404.html（由 build/index.html 复制）');
