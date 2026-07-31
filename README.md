# 🏢 corp-web · 企业官网模板

> 基于 Svelte + Vite + TypeScript 的开箱即用企业官网模板

<p align="center">
  <img src="https://img.shields.io/badge/Svelte-4-FF3E00?style=flat-square&logo=svelte">
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript">
  <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square">
</p>

## ✨ 特性

- 🎨 开箱即用 — 填入公司信息即可上线
- 📱 完整页面：首页 / 合作案例 / 新闻动态 / 关于我们 / 联系我们
- 🔤 思源黑体 + Font Awesome 图标
- 🤖 push 即部署（Cloudflare Pages / GitHub Pages 均可）

## 📱 页面

| 页面 | 路由 | 说明 |
|------|------|------|
| 🏠 首页 | `/` | Banner 轮播 + 公司介绍 + 核心服务 |
| 🤝 合作案例 | `#/partner` | 合作伙伴展示 |
| 📰 新闻动态 | `#/news` | 新闻列表 + 详情 |
| 📋 关于我们 | `#/about-us` | 公司介绍 + 荣誉资质 |
| 📞 联系我们 | `#/contact` | 联系表单 + 地图 |

## 🚀 快速开始

```bash
npm install
npm run dev        # 本地开发 http://localhost:5000
npm run build      # 构建到 dist/
```

## ✏️ 定制你的公司信息

打开以下文件，把 `{{占位内容}}` 替换为你的真实信息：

| 文件 | 内容 |
|------|------|
| `index.html` | 站点标题、SEO 描述 |
| `src/pages/home/AboutCompany.svelte` | 公司简介文案 |
| `src/pages/home/CoreServices.svelte` | 核心服务 |
| `src/pages/layout/Header.svelte` | Logo |
| `src/pages/layout/Footer.svelte` | 联系方式 |
| `src/pages/contact/ContactPage.svelte` | 地址、电话、邮箱、地图 |
| `public/assets/image/logo.png` | 替换为公司 Logo |

## 📄 第三方资源

所有第三方资源许可见 [THIRD_PARTY_LICENSES.md](./THIRD_PARTY_LICENSES.md)。

**注意**：模板已移除所有商业字体（方正等），可放心商用。使用 Font Awesome 图标需保留其 CC BY 4.0 版权声明。

## 🛠 技术栈

- Svelte 4 + Vite 5 + TypeScript
- svelte-spa-router
- Swiper 轮播

## 📄 License

MIT
