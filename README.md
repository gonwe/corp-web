# 🏢 corp-web · Svelte 静态企业官网模板

> 用 Svelte 开发，构建输出纯静态 HTML — 部署到任意静态托管

<p align="center">
  <img src="https://img.shields.io/badge/Svelte-4-FF3E00?style=flat-square&logo=svelte">
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript">
  <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square">
</p>

## ✨ 特性

- 🎨 **开箱即用** — 填入 `【占位内容】` 即可上线
- 📱 **完整页面**：首页 / 合作案例 / 新闻动态 / 关于我们 / 联系我们
- 🧱 **纯静态输出** — `npm run build` 生成 `dist/`，可部署到 GitHub Pages / Cloudflare Pages / Netlify / 任意静态托管
- 🖼️ **零商业依赖** — 无商业字体、无版权风险，全部资源可商用
- 📦 **组件化** — Svelte 组件 + 统一设计系统（CSS 变量）

## 🚀 快速开始

```bash
npm install
npm run dev        # 本地开发 (http://localhost:5000)
npm run build      # 构建静态站点到 dist/
npm run publish    # 打包为 zip
```

### 部署

构建产物在 `dist/`，上传到任意静态托管即可：

| 平台 | 方式 |
|------|------|
| GitHub Pages | 仓库 Settings → Pages → 选择 `dist/` 或 Actions 构建 |
| Cloudflare Pages | 连接 Git 仓库，构建命令 `npm run build`，输出目录 `dist` |
| Netlify / Vercel | 拖拽 `dist/` 或连接仓库 |

## ✏️ 定制你的公司信息

模板中所有 `【占位内容】` 都是你需要替换的地方：

| 文件 | 内容 |
|------|------|
| `index.html` | 站点标题、SEO 描述、favicon |
| `src/pages/layout/Header.svelte` | Logo、导航 |
| `src/pages/layout/Footer.svelte` | 联系方式、ICP 备案号 |
| `src/pages/home/HomePage.svelte` | 首页 hero、服务、统计数据 |
| `src/pages/about-us/AboutPage.svelte` | 公司简介、价值观 |
| `src/pages/news/news-data.ts` | 新闻数据（或接入后端 API） |
| `src/pages/contact/ContactPage.svelte` | 地址、电话、邮箱、地图 |
| `src/utils/request.ts` | API_BASE（如接入后端） |
| `public/assets/image/logo.png` | 替换为公司 Logo |

### 接入后端

页面数据目前为静态占位。接入后端时：

1. 在 `src/utils/request.ts` 中设置 `API_BASE`
2. 调用对应 API 函数（`getNews` / `getBanner` 等）替换静态数据

## 📁 项目结构

```
├── index.html              # 入口 HTML
├── src/
│   ├── main.ts             # 应用入口
│   ├── App.svelte          # 路由配置
│   ├── style/main.css      # 设计系统 (CSS 变量 + 工具类)
│   ├── utils/              # 工具函数 (request 等)
│   └── pages/
│       ├── layout/         # Header / Footer
│       ├── home/           # 首页
│       ├── about-us/       # 关于我们
│       ├── news/           # 新闻动态
│       ├── partner/        # 合作案例
│       ├── contact/        # 联系我们
│       └── router/         # SPA 路由
└── public/assets/          # 静态资源 (图片/字体)
```

## 📄 第三方资源

所有第三方资源许可见 [THIRD_PARTY_LICENSES.md](./THIRD_PARTY_LICENSES.md)。模板已移除所有商业字体与图标库，可放心商用。

## 🛠 技术栈

- Svelte 4 + Vite 5 + TypeScript
- svelte-spa-router（hash 路由，支持纯静态部署）
- 思源黑体（SIL OFL 1.1）

## 📄 License

MIT
