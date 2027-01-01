# Hexo 搭建的个人网站

[访问博客](https://cccccrz.github.io/) · [项目](https://cccccrz.github.io/projects/) · [留言与反馈](https://cccccrz.github.io/message/)

## 本地构建

源码维护在 `main`，GitHub Pages 从 `develop` 发布静态文件。主题是锁定提交的 amazingremake Git 子模块，不要直接更新其上游版本。

推荐使用 Node.js 24 LTS（已验证 24.24.0，随附 npm 11.21.3）。

```bash
git clone --recurse-submodules https://github.com/cccccrz/cccccrz.github.io.git
cd cccccrz.github.io
npm ci --ignore-scripts
npm run clean
npm run build
node tools/check-build.cjs
npm run server -- --ip 127.0.0.1
```

已有工作目录可用 `git submodule update --init --recursive` 获取固定主题版本。构建结果在 `public/`。请先本地检查链接、搜索、移动端页面和代码块，再通过审核发布；不要把源码直接推到 `develop`。

CI 只构建和验证，不部署。依赖按 lockfile 安装，不自动升级；不要使用 `npm audit fix --force` 直接修改 Hexo 大版本。老版本构建依赖仍有安全公告，仅在可信源码、隔离环境中运行；不要对外开放本地开发服务器。

访问统计使用第三方不蒜子；未返回时显示 —，UV/PV 不代表经过验证的独立自然人。普通页面导航已关闭 PJAX 以避免重复绑定事件。
