# corp-web

[English](#corp-web) | [简体中文](#简体中文)

Maintainer: [gonwe](https://github.com/gonwe) · [Project standards](https://github.com/gonwe/gonwe/blob/main/PROJECT_STANDARDS.md)

A static corporate website template built with Svelte 4, Vite 5 and TypeScript. Build to static HTML assets and deploy to a static host.

[Live demo](https://corp-web-o2u.pages.dev)

## Features

- Home, case studies, news, about and contact pages.
- Centralized content configuration in `config.yaml`.
- Reusable Svelte components, CSS variables and hash-based SPA routing.
- Static deployment to GitHub Pages, Cloudflare Pages, Netlify or Vercel.

## Quick start

```bash
npm install
npm run dev
npm run build
npm run publish
```

The dev server runs at http://localhost:5000. Build output is in `dist/`; the publish script packages it as a ZIP. Configure static hosting to build with `npm run build` and serve `dist`.

## Customization

Edit `config.yaml` for site metadata, company profile, advantages, statistics, services, calls to action, about, partners, news and contact details. Replace images under `public/assets/image/` and update the corresponding paths. Rebuild after making changes.

The build script `scripts/gen-config.mjs` generates configuration used in `src/generated/`; do not edit generated files directly. Pages are in `src/pages/`, design tokens in `src/style/main.css`. To integrate a backend, configure `API_BASE` in `src/utils/request.ts` and replace static data with the relevant API calls.

## License

MIT. See [third-party licenses](THIRD_PARTY_LICENSES.md) for bundled assets, including Source Han Sans (SIL OFL 1.1).

## 简体中文

> 用 Svelte 开发，构建输出纯静态 HTML — 部署到任意静态托管

<p align="center">
  <img src="https://img.shields.io/badge/Svelte-4-FF3E00?style=flat-square&logo=svelte">
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript">
  <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square">
  <a href="https://corp-web-o2u.pages.dev"><img src="https://img.shields.io/badge/Live_Demo-静水科技-4f46e5?style=flat-square"></a>
</p>

## 🎬 在线演示

**[corp-web-o2u.pages.dev](https://corp-web-o2u.pages.dev)** — 以「静水科技」为演示数据的完整站点，包含首页 / 合作案例 / 新闻动态 / 关于我们 / 联系我们全部页面。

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

**只需编辑根目录 `config.yaml`**，所有站点内容（公司信息、服务、联系方式、新闻、合作伙伴等）都在里面集中配置。修改后重新 `npm run build` 即可，无需改动任何源码。

`config.yaml` 包含：

| 配置块 | 内容 |
|--------|------|
| `site` | 站点标题、SEO 描述、Logo、ICP 备案号、版权年份 |
| `company` | 公司名称、定位、简介、愿景、行业 |
| `advantages` | 首页核心优势列表 |
| `stats` | 首页/关于页数据统计 |
| `services` | 核心服务（图标 + 标题 + 描述） |
| `cta` | 首页 CTA 文案 |
| `about` | 关于页：发展历程、业务范围、荣誉、价值观 |
| `partner` | 合作伙伴 logo 墙、合作流程 |
| `news` | 新闻列表（标题/日期/摘要/正文） |
| `contact` | 电话、邮箱、地址、工作时间、地图 iframe |

图片替换：Logo、二维码等图片放在 `public/assets/image/` 下，在 `config.yaml` 中更新路径即可。

### 接入后端

页面数据目前来自 `config.yaml`（静态）。接入后端时：

1. 在 `src/utils/request.ts` 中设置 `API_BASE`
2. 调用对应 API 函数（`getNews` / `getBanner` 等）替换静态配置

## 📁 项目结构

```
├── config.yaml            # 🎯 唯一配置源 — 改这里即可
├── index.html             # 入口 HTML（title/desc/favicon 由脚本自动更新）
├── scripts/gen-config.mjs # 配置生成脚本
├── src/
│   ├── main.ts            # 应用入口
│   ├── App.svelte         # 路由配置
│   ├── style/main.css     # 设计系统 (CSS 变量 + 工具类)
│   ├── generated/         # 自动生成的 config.ts（勿手动修改）
│   ├── utils/             # 工具函数 (request 等)
│   └── pages/
│       ├── layout/        # Header / Footer
│       ├── home/          # 首页
│       ├── about-us/      # 关于我们
│       ├── news/          # 新闻动态
│       ├── partner/       # 合作案例
│       ├── contact/       # 联系我们
│       └── router/        # SPA 路由
└── public/assets/         # 静态资源 (图片/字体)
```

## 📄 第三方资源

所有第三方资源许可见 [THIRD_PARTY_LICENSES.md](./THIRD_PARTY_LICENSES.md)。模板已移除所有商业字体与图标库，可放心商用。

## 🛠 技术栈

- Svelte 4 + Vite 5 + TypeScript
- svelte-spa-router（hash 路由，支持纯静态部署）
- 思源黑体（SIL OFL 1.1）

## 📄 License

MIT
