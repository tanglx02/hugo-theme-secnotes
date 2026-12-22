# SecNotes

[![Hugo](https://img.shields.io/badge/Hugo-%E2%89%A5%200.158.0-FF4088?logo=hugo&logoColor=white)](https://gohugo.io/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

一款清爽的 **Halo 风格** Hugo 博客主题：顶部横幅插画 + 左图右文文章列表 + 侧栏个人卡 / 分类目录 / 热门文章 / 标签云，带明暗双主题、客户端搜索与阅读体验细节。

> 设计灵感来自 Halo 官网与默认主题 Earth 的排版语言，视觉在原创原型 `13-halo-pro` 上定稿；主题内所有插画、图标均为原创内联 SVG，无第三方字体与 CDN 依赖。

| 亮色 | 暗色 |
| --- | --- |
| ![首页 · 亮色](images/01-home-light.png) | ![首页 · 暗色](images/02-home-dark.png) |

<details>
<summary>更多截图（文章页 / 列表页 / 移动端）</summary>

| 文章页 | 列表页 |
| --- | --- |
| ![文章页](images/03-article.png) | ![列表页](images/04-list.png) |

![移动端首页](images/05-mobile.png)

</details>

<details>
<summary>目录与常见任务速查</summary>

**上手**

- [特性](#特性)
- [环境要求](#环境要求)
- [第一次用 Hugo？](#第一次用-hugo)
- [快速开始](#快速开始)
- [部署](#部署)

**配置与写作**

- [完整配置参考](#完整配置参考)
- [Front Matter 字段](#front-matter-字段)
- [内容组织与菜单](#内容组织与菜单)
- [短代码](#短代码)
- [日常写作工作流](#日常写作工作流)

**设计入深**

- [设计系统](#设计系统)
- [自定义主题](#自定义主题)
- [升级主题](#升级主题)
- [浏览器兼容性](#浏览器兼容性)

**维护与排错**

- [exampleSite 与本地开发](#examplesite-与本地开发)
- [测试与 CI](#测试与-ci)
- [常见问题](#常见问题)
- [更新日志](#更新日志)
- [已知限制](#已知限制)
- [反馈与贡献](#反馈与贡献)
- [许可证](#许可证)

**我想…… → 看这一节**

| 我想…… | 看这一节 |
| --- | --- |
| 完全没用过 Hugo | [第一次用 Hugo？](#第一次用-hugo) |
| 三分钟把主题跑起来 | [快速开始](#快速开始) |
| 改站点标题 / 菜单 / 头像 / 简介 | [完整配置参考](#完整配置参考) |
| 写一篇新文章 | [日常写作工作流](#日常写作工作流) |
| 不想让某篇文章显示目录 | [Front Matter 字段](#front-matter-字段) |
| 让搜索工作 | [完整配置参考](#完整配置参考) 的 `[outputs]` |
| 改配色 | [自定义主题](#自定义主题) |
| 部署到 GitHub Pages | [部署](#部署) |
| 报错了看不懂 | [常见问题](#常见问题) |

</details>

---

## 特性

1. **首页**：横幅（默认原创内联 SVG 插画；也可在 `params.home.bannerImages` 填多张图片直链，按天 / 周 / 月自动轮换）+「最新文章」左图右文单列文章列表 + 分页 + 侧栏（个人卡 / 分类目录 / 热门文章 / 标签云）。横幅可用 `params.home.banner = false` 关闭。
2. **文章页**：1400px 宽容器 + 简洁的标题区（分类徽章 / 标题 / 日期 · 阅读时长 · 作者，跟随明暗主题；仅配置 `cover` 图时才叠加图片蒙层与白字）、阅读进度条、宽幅正文卡片（1440 视口约 1048px）、侧栏作者卡 + 粘性目录卡（标题「本文目录」+ 阅读进度百分比，随滚动高亮）、斜体感标签行、上一篇 / 下一篇、评论占位；`params.toc.position` 可选 `left` / `right` / `none`。
3. **列表页 / 分类与标签**：`/posts/` 为按年份分组的**时间线**视图（日期 · 标题 · 分类 · 阅读时长，保留筛选 chips 与分页）；`/categories/`、`/categories/<term>/`、`/tags/`、`/tags/<term>/` 沿用卡片列表与缩略图规则；首页的分类筛选改为侧栏「分类目录」卡片（分类名 + 文章数）。
4. **明暗双主题**：右上角太阳 / 月亮按钮切换；首次访问跟随系统偏好（`params.appearance.colorScheme` 可改为固定 `light` / `dark`）；选择写入 `localStorage` 的 `theme` 键。
5. **客户端搜索**：`/` 键或顶栏搜索按钮打开；读取构建期生成的 `/index.json`，按标题 / 摘要 / 标签 / 分类做包含匹配；空结果与索引不可用都有文案提示。**需要 `[outputs] home` 包含 `JSON`**（见配置）。
6. **阅读体验**：按正文字符数估算阅读时长（默认 400 字/分钟，可配）；长文自动生成目录（`h2`/`h3`，位置可用 `params.toc.position` 设为 `left` / `right` / `none`，也可在单页用 `toc: false` 关闭）；代码块带语言标签与复制按钮；`/` 快捷键唤起搜索；移动端导航抽屉支持 Esc 关闭；回到顶部。
7. **i18n**：内置 `zh-cn` 与 `en` 两份文案；界面文案全部走 `i18n/`，新增语言只需复制一份 TOML 并保持 key 一致。
8. **响应式**：≥1024 三栏（主内容 + 288px 侧栏）；768–1023 单栏并隐藏侧栏；≤767 折叠导航、缩略图 100×120、隐藏摘要。
9. **无障碍与偏好**：跳转正文链接、语义地标、`aria-current`、可见 `:focus-visible`、`prefers-reduced-motion`、`prefers-contrast: more`、`forced-colors`、`prefers-reduced-transparency` 均有对应规则。
10. **零前端依赖**：没有 jQuery、没有 Google Fonts、没有外部图片；样式与脚本由 Hugo Pipes 合并、压缩并带内容指纹 + SRI。
11. **站点标识**：Favicon 可在 `params.favicon` 自由替换（路径或直链，按扩展名自动识别 `svg / ico / png / webp / gif`，可另配 iOS 主屏图标）；页脚最下方可按配置显示 ICP 备案号（`params.footer.icp`，留空不显示）。
12. **社交图标与页脚开关**：侧栏作者卡的社交按钮由 `[[params.social]]` 配置（`name` / `icon` / `url` / `enabled`），内置 `github`、`telegram`、`email`、`rss`、`x`、`bilibili`、`zhihu`、`weibo`、`youtube`、`discord`、`facebook`、`instagram`、`mastodon` 等图标，可自由增删、排序、逐项开关（`enabled = false`）；未配置时沿用旧版 `profile.github` + RSS + `profile.email`。页脚导航（RSS / GitHub / 关于）可用 `params.footer.links = false` 整体关闭，只保留版权。

## 环境要求

| 项目 | 要求 |
| --- | --- |
| Hugo | **≥ 0.158.0**（现代模板系统 `layouts/*.html` + `layouts/_partials/` + `Language.Locale` API） |
| Hugo Extended | **不需要**（主题只使用原生 CSS，不编译 Sass） |
| 已测试版本 | `v0.172.3`（日常开发）、`v0.158.0`（最低版本回归） |
| 运行时依赖 | 无。主题不引入任何外部 CDN / 第三方脚本 |

> `theme.toml` 与 `hugo.toml` 里的 `min_version = "0.158.0"` 会在低于该版本时直接报错，而不是悄悄产出坏页面。

## 第一次用 Hugo？

> 已经用过 Hugo 的读者可以跳到 [快速开始](#快速开始)。

**Hugo 是什么？** 一个用 Go 写的静态网站生成器：你把 Markdown 文件放在 `content/`，Hugo 把它们套进主题模板，生成一堆 HTML / CSS / JS 到 `public/`，把这个目录丢给任何静态托管就能上线。主题就是「一套模板 + 样式 + 资源」。

**1. 安装 Hugo**（任选一种，装完都执行 `hugo version` 确认能看到版本号且 ≥ 0.158.0）

```bash
# Windows（任选其一）
winget install Hugo.Hugo
scoop install hugo

# macOS
brew install hugo

# Linux（snap）
sudo snap install hugo
```

**2. 站点目录长什么样？**（这是你以后每天打交道的地方）

```text
my-blog/
├── hugo.toml              # 站点配置（最重要，全部配置都在这里）
├── content/               # 你写的所有 Markdown
│   ├── posts/             # 「文章」这个 section（列表、分类都会读它）
│   │   ├── _index.md      # /posts/ 列表页的标题与描述
│   │   └── my-post.md
│   ├── about.md           # 「关于」独立页（/about/）
│   ├── categories/_index.md   # 分类页标题
│   └── tags/_index.md         # 标签页标题
├── themes/
│   └── hugo-theme-secnotes/   # 主题（就是本仓库）
├── static/                # 你的图片、favicon 等原样复制的文件（可选）
├── .gitignore
└── public/                # 构建产物（不要提交进 git）
```

**3. 配置到底写在哪？——三类配置别搞混**

| 类型 | 写在哪 | 谁定义的 | 例子 |
| --- | --- | --- | --- |
| Hugo 内置项 | `hugo.toml` **顶层** | Hugo 官方 | `baseURL`、`title`、`theme`、`[outputs]`、`[taxonomies]`、`[menus]` |
| 主题参数 | `hugo.toml` 的 **`[params]`** 下 | 本主题 | `params.profile.bio`、`params.home.title`、`params.search.enabled` |
| 文章字段 | 每个 `.md` 顶部的 Front Matter | Hugo + 本主题 | `title`、`date`、`tags`、`pinned`、`cover` |

口诀：**顶层是 Hugo 的，`[params]` 下是主题的，`.md` 顶部是文章的。**

**4. 预览与构建**

| 命令 | 作用 |
| --- | --- |
| `hugo server -D` | 本地预览（`-D` = 把草稿也显示出来），默认 http://localhost:1313 |
| `hugo server -D --port 1314` | 1313 端口被占用时换端口 |
| `hugo` / `hugo --gc --minify` | 正式构建，输出到 `public/`（**不包含**草稿） |

**5. 草稿的坑：为什么本地看得到、部署后消失了？**

`hugo new` 生成的页面默认 `draft: true`。

| 命令 | `draft: true` | `draft: false` |
| --- | --- | --- |
| `hugo server` | ❌ 看不到 | ✅ |
| `hugo server -D` | ✅ | ✅ |
| `hugo`（正式构建） | ❌ 不生成 | ✅ |

**6. `.gitignore` 该忽略什么？**

```gitignore
public/
resources/
.hugo_build.lock
hugo_stats.json
```

`public/` 是构建产物，随时能重新生成；`resources/` 是 Hugo 的资源处理缓存。用 git submodule 安装主题时，`.gitmodules` 和主题的 gitlink 是**应该提交**的。

## 快速开始

### 第 0 步：准备一个站点

```bash
hugo new site my-blog
cd my-blog
```

### 第 1 步：安装主题（四选一）

```bash
# A. Git submodule（推荐：升级方便）
git init
git submodule add https://github.com/tanglx02/hugo-theme-secnotes.git themes/hugo-theme-secnotes

# B. 直接克隆
git clone https://github.com/tanglx02/hugo-theme-secnotes.git themes/hugo-theme-secnotes

# C. 下载仓库 ZIP，解压后把目录放到 themes/hugo-theme-secnotes/
```

（D 方案 Hugo Modules 见 [升级主题](#升级主题)，需要 Go 环境。）

> 主题目录名必须与 `hugo.toml` 中 `theme = "hugo-theme-secnotes"` 一致；如果把目录改名了，`theme` 的值也要跟着改。

### 第 2 步：写入最小可用配置

把站点根目录的 `hugo.toml` 整个替换成下面这份（把 `baseURL` 和 `title` 改成你的）：

```toml
# ---------- 站点基本信息（必改） ----------
baseURL = "https://example.com/"     # 你的最终访问地址；子路径部署见「部署」一节
title = "我的博客"
theme = "hugo-theme-secnotes"
defaultContentLanguage = "zh-cn"
locale = "zh-CN"

# ---------- ⚠️ 搜索依赖：漏了它首页 JSON 不会生成，搜索会提示索引不可用 ----------
[outputs]
  home = ["HTML", "RSS", "JSON"]

# ---------- ⚠️ 筛选 chips / 标签云依赖这两个 taxonomy ----------
[taxonomies]
  category = "categories"
  tag = "tags"

# ---------- 顶栏导航 ----------
[menus]
  [[menus.main]]
    name = "首页"
    pageRef = "/"
    weight = 5
  [[menus.main]]
    name = "文章"
    pageRef = "/posts"
    weight = 10
  [[menus.main]]
    name = "关于"
    pageRef = "/about"
    weight = 20
```

### 第 3 步：写第一篇文章

```bash
hugo new content posts/hello.md
```

把生成的 `content/posts/hello.md` 改成（注意把 `draft` 改成 `false` 才能被正式构建收录）：

```markdown
---
title: "我的第一篇文章"
date: 2025-11-18T09:00:00+08:00
draft: false
description: "这是列表里显示的一行摘要。"
categories: ["随笔"]
tags: ["开始"]
---

## 第一节

正文写在这里，支持 **加粗**、`行内代码`、表格与代码块。
```

### 第 4 步：预览

```bash
hugo server
```

打开 <http://localhost:1313>，看到横幅、文章列表、侧栏就说明装好了。按 `Ctrl+C` 停止。

构建正式产物：

```bash
hugo --gc --minify
```

产物在 `public/`。

## 部署

Hugo 站点是纯静态文件，任何静态托管都能放。

1. **构建**：`hugo --gc --minify`，发布目录是 `public/`。
2. **`baseURL` 必须写对**：
   - 独立域名 / 根路径：`baseURL = "https://blog.yourdomain.com/"`
   - 子路径（例如 GitHub Pages 项目站点）：`baseURL = "https://你的用户名.github.io/你的仓库名/"`
   - 写错会出现「样式全丢 / 图片 404 / 搜索索引 404」。
3. **托管**：
   - **Netlify / Vercel / Cloudflare Pages**：构建命令 `hugo --gc --minify`，输出目录 `public`；
   - **GitHub Pages**：在仓库里加 `.github/workflows/pages.yml`（见下方示例），仓库 Settings → Pages → Source 选 GitHub Actions。
4. **上线检查清单**：
   - [ ] 首页 200、CSS/JS 200（浏览器 Network 面板没有 404）
   - [ ] 点一篇文章能打开、目录能跳转
   - [ ] `/posts/`、`/categories/`、`/tags/` 可访问
   - [ ] 搜索能搜到文章（`https://你的站点/index.json` 能打开）
   - [ ] 手机宽度没有横向滚动条
   - [ ] 文章不是 `draft: true`

<details>
<summary>GitHub Pages 示例 workflow（把 baseURL 改成你的地址后再用）</summary>

```yaml
# .github/workflows/pages.yml
name: Deploy Hugo site to Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: false
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          submodules: recursive
      - uses: peaceiris/actions-hugo@v3
        with:
          hugo-version: '0.172.3'
      - run: hugo --gc --minify
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./public
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

</details>

## 完整配置参考

下面是一份**单块可直接复制**的完整 `hugo.toml`（含注释与默认值）。不需要的段落删掉即可；没写的项使用括号里的默认值。

```toml
# ==========================================================================
# 站点基本信息
# ==========================================================================
baseURL = "https://example.com/"     # 你的站点地址（子路径部署要带 /repo/）
title = "SecNotes"
theme = "hugo-theme-secnotes"
defaultContentLanguage = "zh-cn"
locale = "zh-CN"                     # <html lang> 与日期本地化用；带连字符，如 zh-CN / en-US

# ********** ⚠️ 搜索必须：首页额外输出 JSON；漏了它搜索会提示索引不可用 **********
[outputs]
  home = ["HTML", "RSS", "JSON"]

# ********** 分类 / 标签：侧栏分类目录、/posts/ 筛选 chips、标签云、标签页依赖 **********
[taxonomies]
  category = "categories"
  tag = "tags"

# 每页文章数（首页与列表页都用它分页）
[pagination]
  pagerSize = 10                     # 示例站设为 4 便于演示分页

[params]
  description = "把每一次攻防，写成可复用的笔记。"   # 站点描述；横幅副标题缺省值、meta description 兜底
  contentSections = ["posts"]        # 首页与列表聚合的 section；也可写成单个字符串 "posts"

  # ---------- 首页横幅（params.home） ----------
  [params.home]
    banner = true                    # false 关闭横幅（首页仍保留无障碍 h1）；也可直接写图片地址数组
    eyebrow = "SECNOTES · 安全札记"  # 眉标（缺省为站点标题）
    title = "把每一次攻防，写成可复用的笔记"  # H1（缺省为站点标题）
    subtitle = "一名安全工程师的技术笔记 · CTF / 内网渗透 / 应急响应"  # 缺省为 params.description
    # 多图轮播（可选）：填了 bannerImages 就替代上面的内置 SVG 插画；留空则继续用 SVG。
    # 每项可写图片直链字符串，或 { url, title, subtitle, eyebrow, alt, day } 表（没写的文案用上面的全局值）。
    # 图片放图床（不占仓库体积）；加载失败自动换 bannerFallback 指定的兜底图。
    # weekday 模式按星期几固定换图：从文件名自动识别 mon/tue/wed/thu/fri/sat/sun，
    # 也可在表里写 day = "mon" 显式指定；当天没配图则按天轮换兜底。
    bannerInterval = "weekday"       # weekday（按星期几）| day（每天轮换）| week（每周一，默认）| month（每月 1 号）
    bannerFallback = "/images/banner-fallback.webp"  # 兜底图（放 static/ 下）：轮播图加载失败时自动替换
    bannerImages = [
      "https://example.com/banner-01_mon.webp",      # 文件名带 _mon- 自动归为周一
      { url = "https://example.com/banner-02.webp", title = "第二张的标题", subtitle = "第二张的副标题", eyebrow = "SECNOTES · 第二期", alt = "横幅图说明", day = "tue" },
    ]

  # ---------- 侧栏个人卡（params.profile） ----------
  [params.profile]
    name = "SecNotes"                # 缺省为站点标题
    bio = "白天写代码，晚上写报告，偶尔打 CTF。"   # 缺省不显示简介
    avatar = "🧑‍💻"                   # 无图片时的字符 / emoji 头像；也可直接填图片地址
    avatarImage = ""                 # 可选：头像图片直链 / 站内路径（优先于 avatar；必须写在 [params.profile] 下）
    github = "https://github.com/tanglx02"   # 可选：社交按钮；留空不显示
    email = "tanglx@aliyun.com"              # 可选：邮件按钮；留空不显示

  # ---------- 分类页默认分类（params.categories） ----------
  [params.categories]
    # 还没被任何文章用到的分类也会显示在 /categories/ 页（虚线占位 chip、标注 0）；有文章后自动变成正常链接
    defaults = ["内网渗透", "工具分享", "CTF", "应急响应", "行业观察"]

  # ---------- 侧栏开关（params.sidebar） ----------
  [params.sidebar]
    profile = true                   # false 隐藏个人卡
    categories = true                # false 隐藏侧栏「分类目录」
    hotPosts = true                  # false 隐藏热门文章
    hotCount = 5                     # 热门文章条数，超出 1–12 会被截到边界
    tags = true                      # false 隐藏标签云
    tagCount = 12                    # 标签云最多显示几个，1–30

  # ---------- 列表缩略图（params.thumbnails） ----------
  [params.thumbnails]
    enabled = true                   # false 关闭列表缩略图（首页 / 文章 / 分类 / 标签列表一律不显示）

  # ---------- 客户端搜索（params.search） ----------
  [params.search]
    enabled = true                   # false 隐藏顶栏搜索按钮与弹层（同时依赖 [outputs] JSON）

  # ---------- 文章目录（params.toc） ----------
  [params.toc]
    enabled = true                   # false 全站关闭；单篇可用 Front Matter `toc: false` 覆盖
    position = "right"               # right（右侧，默认）| left（左侧）| none（不显示目录，正文居中）

  # ---------- 评论区（params.comments） ----------
  # provider = "twikoo" 时启用 Twikoo 评论（前端脚本已自托管在 static/js/twikoo.min.js）
  # provider = "placeholder"（默认）时只显示一个占位说明框
  [params.comments]
    enabled = false                  # 默认关闭；true 时文章页显示评论区（关于等独立页不显示）
    provider = "twikoo"              # twikoo | placeholder
    envId = "https://twikoo.example.com"  # Twikoo 后端地址（Cloudflare Worker 自定义域名或 CloudBase envId）
    lang = "zh-CN"                   # 评论界面语言
    # js = "js/twikoo.min.js"        # 可选：自定义 Twikoo 脚本地址（默认主题自带的 v2.0.20）
    note = "评论区由第三方评论系统提供。"   # provider=placeholder 时的占位文案

  # ---------- 阅读时长（params.reading） ----------
  [params.reading]
    charsPerMinute = 400             # 正文字符数 / 每分钟字符数，向上取整；≤0 会回退 400

  # ---------- 配色（params.appearance） ----------
  [params.appearance]
    colorScheme = "auto"             # auto | light | dark；非法值回退 auto

  # ---------- 站点图标 Favicon（可自由替换） ----------
  [params.favicon]
    path = "/favicon.svg"            # 站内路径（放 static/ 下）或 https 直链；可换 .ico / .png / .svg
    # type = "image/svg+xml"         # 可选；留空按扩展名自动判断
    # apple = "/apple-touch-icon.png" # 可选：iOS 添加到主屏的图标

  # ---------- 页脚（params.footer） ----------
  [params.footer]
    links = true                     # false 隐藏页脚导航（RSS / GitHub / 关于），只保留版权
    icp = ""                         # 例如 "滇ICP备xxxxxxxx号-1"；显示在页脚最下方并链接到 beian.miit.gov.cn

  # ---------- 侧栏社交链接（params.social：可自由增删、开关、排序） ----------
  # icon 可选：github / telegram / email / rss / x(twitter) / bilibili / zhihu / weibo
  #           / youtube / discord / facebook / instagram / mastodon / link（未知值默认地球图标）
  [[params.social]]
    name = "GitHub"
    icon = "github"
    url = "https://github.com/tanglx02"
    enabled = true
  [[params.social]]
    name = "RSS"
    icon = "rss"
    url = "/index.xml"
    enabled = true
  [[params.social]]
    name = "邮箱"
    icon = "email"
    url = "mailto:tanglx@aliyun.com"
    enabled = true
  # 示例：填上自己的 Telegram 后把 enabled 改为 true 即可显示
  [[params.social]]
    name = "Telegram"
    icon = "telegram"
    url = "https://t.me/yourname"
    enabled = false

# ==========================================================================
# 菜单
# ==========================================================================
[menus]
  [[menus.main]]                     # 顶栏导航
    name = "首页"
    pageRef = "/"
    weight = 5
  [[menus.main]]
    name = "文章"
    pageRef = "/posts"               # 指向内容页/分类页；也可以改用 url = "/posts/"
    weight = 10
  [[menus.main]]
    name = "分类"
    pageRef = "/categories"
    weight = 20
  [[menus.main]]
    name = "标签"
    pageRef = "/tags"
    weight = 30
  [[menus.main]]
    name = "关于"
    pageRef = "/about"
    weight = 40

  [[menus.footer]]                   # 页脚链接（留空时不显示导航，只保留版权）
    name = "RSS"
    url = "/index.xml"
    weight = 10
  [[menus.footer]]
    name = "GitHub"
    url = "https://github.com/tanglx02"
    weight = 20
  [[menus.footer]]
    name = "关于"
    pageRef = "/about"
    weight = 30
```

**配置项行为速查**

| 参数 | 类型 | 默认 | 非法 / 空值行为 |
| --- | --- | --- | --- |
| `params.contentSections` | string[] | `["posts"]` | 写成单个字符串会当作只含这一项的数组 |
| `params.home.banner` | bool / string[] | `true` | 也可直接写图片直链数组（等价于 `bannerImages`）；非布尔非数组按 true 处理 |
| `params.home.title` 等 | string | 站点标题 / 站点描述 | 空串回退默认值 |
| `params.home.bannerImages` | string[] / table[] | 空（用内置 SVG） | 每项可写图片直链，或 `{ url, title, subtitle, eyebrow, alt, day }` 表；最多取前 12 张，无效项忽略 |
| `params.home.bannerInterval` | string | `week` | `weekday`（按星期几固定换图）/ `day` / `week` / `month`（兼容 daily / weekly / monthly），其它值回退 `week` |
| `params.home.bannerFallback` | string | `/images/banner-fallback.webp` | 轮播图加载失败时自动替换的兜底图（建议放 `static/` 随仓库发布）；兜底图也失败才隐藏该图 |
| `params.categories.defaults` | string[] | 空 | 分类页占位展示的默认分类；未命中真实分类时显示为不可点击的 0 篇 chip |
| `params.profile.avatar` / `avatarImage` | string | emoji 兜底 | 都可填图片地址（`https://`、`//`、`/` 开头）；`avatarImage` 优先，`avatar` 填了地址也会当图片用 |
| `params.sidebar.categories` | bool | `true` | `false` 时首页侧栏不显示「分类目录」卡片 |
| `params.sidebar.hotCount` | int | `5` | 小于 1 取 1，大于 12 取 12（非法字符串会导致构建报错，请填数字） |
| `params.sidebar.tagCount` | int | `12` | 小于 1 取 1，大于 30 取 30 |
| `params.thumbnails.enabled` | bool | `true` | 列表缩略图总开关（首页 / 文章 / 分类 / 标签列表共用）；`false` 时完全不渲染缩略图，文章行占满整行；也兼容直接写 `params.thumbnails = false` |
| `params.search.enabled` | bool | `true` | 缺 `[outputs] home JSON` 时搜索弹层提示索引不可用 |
| `params.toc.enabled` | bool | `true` | 单篇 `toc: false` 优先生效 |
| `params.toc.position` | string | `right` | 可选 `left`（左侧）/ `right`（右侧）/ `none`（关闭）；也兼容中文 `左侧` / `右侧` / `关闭` 与 `off` / `false`，非法值回退 `right`；≤1023 宽度下目录仍按原样隐藏 |
| `params.comments.enabled` | bool | `false` | 关闭时不输出评论按钮与评论区；开启后仅文章页渲染（独立页不渲染） |
| `params.comments.provider` | string | `placeholder` | `twikoo` 启用 Twikoo（读取 `envId`）；`placeholder` 保持旧版占位说明框；填了 `envId` 未写 `provider` 时自动按 `twikoo` 处理 |
| `params.comments.envId` | string | 空 | Twikoo 后端地址：Cloudflare Workers 自定义域名 / CloudBase 环境 ID / Vercel 地址（含 `https://`）；也兼容 `env` / `env_id` |
| `params.comments.lang` | string | `zh-CN` | 传给 `twikoo.init` 的界面语言 |
| `params.comments.js` | string | `js/twikoo.min.js` | Twikoo 前端脚本地址（默认主题自托管 `twikoo@2.0.20`，不依赖外部 CDN） |
| `params.reading.charsPerMinute` | int | `400` | ≤0 回退 400 |
| `params.appearance.colorScheme` | string | `auto` | 非 `light/dark/auto` 回退 `auto` |
| `params.favicon.path` | string | `favicon.svg`（主题内置） | 站内路径或 `https://` 直链；`.svg` / `.png` / `.ico` / `.webp` / `.gif` 自动识别 `type`；也兼容直接写 `params.favicon = "/x.png"` |
| `params.favicon.type` | string | 按扩展名推断 | 可选，手动指定 `<link rel="icon" type>` |
| `params.favicon.apple` | string | 空 | 可选，iOS 主屏图标（`apple-touch-icon`） |
| `params.footer.icp` | string | 空 | ICP 备案号（也兼容 `params.icp`）；非空时显示在页脚最下方并链接到 `https://beian.miit.gov.cn/`，留空整行不渲染 |
| `params.footer.links` | bool | `true` | `false` 时不输出页脚导航（RSS / GitHub / 关于 等 `menus.footer` 项），只保留品牌与版权 |
| `params.social` | table[] | 未配置时回落 | 侧栏社交按钮列表：每项 `{ name, icon, url, enabled }`；`enabled` 缺省 `true`；设为 `[]` 可全部关闭；也支持表形式 `{ enabled = true, items = [...] }`（全局 `enabled = false` 可一键关闭） |
| `params.social[].icon` | string | `link` | 可选 `github / telegram / email(mail) / rss / x(twitter) / bilibili / zhihu / weibo / youtube / discord / facebook / instagram / mastodon / link`，未知值回退地球图标 |

**最常用的三行改写**

```toml
# 只改站点标题、头像、简介
title = "我的博客"
[params.profile]
  name = "你的名字"
  bio = "一句话介绍自己"
  avatarImage = "https://picture.tanglx.cn/web/2026/avatar.webp"   # 头像直链（写 avatar = "…" 也可以）

# 首页横幅：多张图直链，按天自动切换
[params.home]
  bannerInterval = "day"           # day | week | month
  bannerImages = [
    "https://picture.tanglx.cn/web/2026/banner-01.webp",
    { url = "https://picture.tanglx.cn/web/2026/banner-02.webp", title = "我的博客", subtitle = "一句话副标题" },
  ]
```

## Front Matter 字段

### 全量示例（复制后删掉不用的字段）

```markdown
---
title: "一次内网渗透中的信息收集复盘"
date: 2025-11-18T09:00:00+08:00
draft: false
slug: ""                 # 可选：自定义 URL 片段；留空用文件名（推荐文件名用英文连字符）
description: "列表里显示的摘要，也会作为 meta description。"   # 留空则取正文自动摘要
author: "陈默"           # 留空则用 params.profile.name，再兜底站点标题
categories: ["内网渗透"]
tags: ["内网", "复盘", "信息收集"]

# ---- 可选展示数据：主题不会自动统计，只是把 Front Matter 里的数字展示出来 ----
views: 359               # 列表 / 文章页「N 阅读」，也用于热门文章排序
likes: 6                 # 点赞数初始值
comment_count: 1         # 评论数展示值
pinned: true             # true：列表项显示红色 TOP 徽章

# ---- 封面 / 缩略图：留空时自动用正文第一张图片；正文也没图就不显示缩略图 ----
cover: ""                # 可选：手动指定封面/头图地址（如 /images/cover.jpg 或 https://…）
cover_text: "0x01"       # 已废弃（旧版无图渐变占位文字，现不再渲染）
cover_style: "c1"        # 已废弃（旧版渐变配色，现不再渲染）

# ---- 目录 ----
toc: true                # false 关闭本页右侧目录（文章页自动居中加宽）
---
```

### 最小示例（只要这些也能跑）

```markdown
---
title: "我的第一篇文章"
date: 2025-11-18
draft: false
---
```

写正文即可。缺省的 `description` 会用正文自动摘要，缺省的 `categories` / `tags` 不会显示对应的徽章与标签行。

### 字段速查

| 字段 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `title` | string | 文件名 | 标题 |
| `date` | datetime | — | 排序与展示日期 |
| `draft` | bool | `true`（`hugo new` 生成） | `true` 不会被正式构建收录 |
| `slug` | string | 文件名 | 自定义 URL 片段 |
| `description` | string | 正文摘要 | 列表摘要 / meta description |
| `author` | string | `params.profile.name` | 展示作者名 |
| `categories` | string[] | — | 对应 `categories` taxonomy；列表项显示第一个分类徽章 |
| `tags` | string[] | — | 对应 `tags` taxonomy；文章页底部显示标签行 |
| `views` / `likes` / `comment_count` | int | 不显示 | 纯 Front Matter 展示值；缺省整项省略（不显示 0） |
| `pinned` | bool | `false` | `true` 显示 `TOP` 徽章 |
| `cover` | string | 正文第一张图片 | 手动指定封面 / 缩略图；不填时自动取正文第一张有效图片（忽略 `src="#"` 等占位），正文无图则不显示缩略图 |
| `cover_text` | string | — | 已废弃：旧版渐变占位缩略图文字，不再生效 |
| `cover_style` | string | — | 已废弃：旧版渐变占位缩略图配色，不再生效 |
| `toc` | bool | `true` | `false` 关闭本页目录 |

## 内容组织与菜单

- **文章**放 `content/posts/`，属于 `posts` section（`params.contentSections` 默认值）。想加一个「笔记」板块：

  ```text
  content/notes/_index.md      → /notes/ 列表页（复用主题列表模板）
  content/notes/my-note.md     → /notes/my-note/
  ```

  然后在 `hugo.toml` 里：

  ```toml
  [params]
    contentSections = ["posts", "notes"]
  ```

  首页和列表就会同时聚合两个 section；菜单里再加一个 `pageRef = "/notes"` 即可。
- **独立页**：`content/about.md` → `/about/`。使用与文章页相同的宽版布局（标题区 + 宽幅正文卡片 + 右侧作者卡 / 本页目录，目录位置同样跟随 `params.toc.position`）；页内如果没有 `h2`/`h3` 标题则正文自动单列居中加宽。
- **列表页标题与描述**：写在各 section 的 `_index.md`（如 `content/posts/_index.md` 的 `title: "文章归档"`）。
- **分类页 / 标签页标题**：写 `content/categories/_index.md` 与 `content/tags/_index.md`。
- **菜单**：顶栏 `[[menus.main]]`、页脚 `[[menus.footer]]`；`pageRef` 指向内容路径，`url` 直接写地址（外链、`/index.xml` 等）。
- **首页**：`content/_index.md` 的 `description` 会在缺少 `params.description` 时作为兜底。

## 短代码

主题内置一个 `notice` 提示块（`layouts/_shortcodes/notice.html`）：

```markdown
{{< notice type="warn" title="一个小提醒" >}}
扫描之前先和客户确认时间窗口与限速。
{{< /notice >}}
```

- `type`：`info`（默认，蓝）、`warn`（黄）、`success`（绿）；其他值回退 `info`。
- `title`：可选标题；正文用 Markdown 写法，会被渲染。
- 未知参数不会导致构建失败。

## 日常写作工作流

1. 新建：`hugo new content posts/my-new-post.md`（套用 `archetypes/posts.md` 的字段模板）。
2. 写正文，把 `draft` 保持 `true`；本地 `hugo server -D` 边看边改。
3. 写完把 `draft` 改 `false`，本地 `hugo server` 再确认一次。
4. 提交并推送；部署平台构建 `hugo --gc --minify`。
5. 想在列表里看到摘要：填 `description`；缩略图默认自动取正文第一张图片（也可用 `cover` 手动指定），正文没有图片时不显示缩略图。

## 设计系统

**字体**：纯系统字体栈（`PingFang SC` / `Microsoft YaHei` / `Segoe UI` 等），零 webfont 请求；标题加粗，正文 16px / 1.75 行高，文章正文 17px / 1.85。

**配色（CSS 变量，亮 / 暗两套）**

| 变量 | 亮色 | 暗色 | 用途 |
| --- | --- | --- | --- |
| `--bg` | `#F6F7FB` | `#0B1220` | 页面底色 |
| `--surface` | `#FFFFFF` | `#141C2F` | 卡片 |
| `--text` / `--text-2` | `#141826` / `#3D4458` | `#F1F5F9` / `#CBD5E1` | 正文 |
| `--muted` | `#6B7280` | `#94A3B8` | 次要文字 |
| `--border` | `#E6E8F0` | `#26304A` | 分隔线 / 边框 |
| `--accent` | `#2563EB` | `#7FA3FF` | 强调 / 链接 / 选中 |
| `--grad` | `linear-gradient(100deg,#4A8CFF,#6C5CE7)` | 同左 | 品牌标记、进度条、下划线 |

**尺寸**：列表/首页容器 1280px（侧栏 288px），**文章页容器 1400px**；卡片圆角 16px（文章卡 20px）；缩略图 140×180（≤767 时 100×120）；横幅 300px（≤1023 240px，≤767 200px）；文章标题区跟随主题底色（仅配置 `cover` 图时 `min-height:320px`，≤1023 260px、≤767 220px）；**文章正文卡占满容器减去侧栏后的宽度**（1440 视口约 1048px，内边距 32/40px，≤767 22/18px、16px 字号）；**文章侧栏 240px（≤1279 为 200px），≤1023 隐藏**；目录条目最多显示两行（超出省略，悬停 title 显示全文），作者简介也限两行。

**断点**：`1024px`（三栏变单栏、隐藏侧栏与目录）、`767px`（折叠导航、缩小缩略图、隐藏摘要）。

**动效**：卡片与缩略图 hover 位移 / 缩放 0.35–0.45s；`prefers-reduced-motion: reduce` 下全部取消位移。

## 自定义主题

1. **改颜色 / 圆角 / 阴影**：把 `themes/hugo-theme-secnotes/assets/css/main.css` 复制到你站点的 `assets/css/main.css`（Hugo 会优先用站点的同名资源），只改文件开头的 `:root` 与 `html[data-theme="dark"]` 变量即可。或者在自己的 `layouts/_partials/head.html` 里追加一段 `<style>` 覆盖变量（更轻，但升级主题时要手动对照）。
2. **覆盖任意模板 / partial**：Hugo 的模板查找是「站点优先于主题」。例如想加自己的横幅，复制 `themes/hugo-theme-secnotes/layouts/_partials/banner.html` 到 `layouts/_partials/banner.html` 再改。
3. **加自定义 CSS**：站点 `assets/css/main.css` 里在文件末尾追加规则即可；不想复制整份的话，可以在 `layouts/_partials/head.html` 覆盖版里多引一个 `<link rel="stylesheet" href="{{ "custom.css" | relURL }}">` 并把 `custom.css` 放 `static/css/custom.css`（或 `static/custom.css`）。
4. **改文案 / 加语言**：复制 `themes/hugo-theme-secnotes/i18n/zh-cn.toml` 到站点 `i18n/zh-cn.toml`，改对应 key 即可覆盖；加英文以外的语言时保持 key 与中英文文件一致。
5. **换短代码样式**：覆盖 `layouts/_shortcodes/notice.html` 或直接改站点 CSS 的 `.notice` 规则。

## 升级主题

| 安装方式 | 升级命令 |
| --- | --- |
| Git submodule | `git submodule update --remote themes/hugo-theme-secnotes` |
| 直接 clone | `cd themes/hugo-theme-secnotes && git pull` |
| ZIP | 重新下载并覆盖到 `themes/hugo-theme-secnotes/`（别覆盖站点自己的 `hugo.toml`） |
| Hugo Modules | `hugo mod get -u github.com/tanglx02/hugo-theme-secnotes` |

升级后建议跑一遍 `hugo server`，检查首页、文章页与搜索是否正常。

## 浏览器兼容性

- 面向现代浏览器：Chrome / Edge / Firefox / Safari 的近两年版本（依赖 `<dialog>`、`:focus-visible`、CSS 自定义属性、`clamp()`）。
- `backdrop-filter` 已同时写 `-webkit-` 前缀；`prefers-reduced-transparency: reduce` 时顶栏退化为不透明。
- IE 不支持。

## exampleSite 与本地开发

`exampleSite/` 是一个可运行的完整演示站（7 篇文章 + 关于页 + 分类 / 标签 + 边界文章：超长标题、缺统计字段、长链接、表格、代码块、`notice` 短代码、无目录文章）。

```bash
# 在主题根目录执行；注意 --themesDir 相对 --source 解析，exampleSite 下要用 ../..
hugo server --source exampleSite --themesDir ../.. --bind 127.0.0.1 --port 1313
```

正式构建示例站（输出到主题根 `_site/`，已加入 `.gitignore`）：

```bash
hugo build --source exampleSite --themesDir ../.. --cleanDestinationDir --gc --minify \
  --destination ./_site --logLevel info
```

> `--themesDir ../..` 是相对 `--source`（exampleSite）解析的：往上一级是主题根，再往上是包含 `hugo-theme-secnotes/` 目录的工作目录。主题目录名必须等于 `theme = "hugo-theme-secnotes"`。

## 测试与 CI

本仓库没有提交 GitHub Actions workflow（因此 README 不放 CI 徽章）；以下命令可在本地重复验证：

```bash
# 1) 主题结构静态检查（技能自带脚本）
python scripts/check_theme_structure.py .

# 2) 真实 Hugo 构建（示例站）
cd exampleSite && hugo build --source . --themesDir ../.. --cleanDestinationDir \
  --gc --minify --destination ../_site --logLevel info

# 3) 检查产物
ls ../_site/index.html ../_site/index.json ../_site/sitemap.xml ../_site/404.html
```

**本次交付的实测记录**

| 项目 | 结果 | 说明 |
| --- | --- | --- |
| 结构检查 `check_theme_structure.py .` | PASS：0 error / 0 warning | 新模板系统被正确识别；i18n keys 对齐 |
| Hugo 构建（v0.172.3） | PASS：退出码 0，约 60+ 页面，含 `index.json` / `index.xml` / `sitemap.xml` / `404.html` | `--gc --minify` |
| Hugo 构建（v0.158.0，最低声明版本） | 见 [常见问题](#常见问题) 下方的版本回归说明 | — |
| 桌面 1440 截图（首页 / 文章 / 列表 / 关于 / 404 / 深色） | PASS | 无横向溢出（`scrollWidth 1425 ≤ 1440`） |
| 手机 390 截图（首页 / 文章 / 列表） | PASS | `scrollWidth 375 ≤ 390` |
| 交互（iframe 内驱动真实 DOM 事件） | PASS | 主题切换 + localStorage、搜索打开 / 有结果 / 无结果 / 关闭、移动导航展开 / Esc 关闭、点赞计数 +1、目录滚动高亮、代码复制反馈 |
| 键盘 | 已检查焦点样式与 Tab 顺序（静态 + 手动） | 未做读屏软件实测 |
| 跨版本最低版本 | 见下方“版本回归” | 使用官方 release binary 实跑 |

> 说明：无头浏览器中 `navigator.clipboard` 需要用户手势 / 安全上下文，自动化脚本触发的点击可能走「复制失败」兜底提示；真实用户点击时优先走同步 `execCommand` 复制、失败再尝试 `navigator.clipboard`。

## 常见问题

**Q：报错 `module "hugo-theme-secnotes" not found`？**

`theme = "hugo-theme-secnotes"` 与 `themes/` 下的目录名不一致（或主题没装进 `themes/`）。执行 `ls themes/` 核对目录名，保持两者一致。

**Q：报错 `requires at least 0.158.0`（或 `unsupported Hugo version`）？**

Hugo 版本太老。升级到 ≥ 0.158.0 再看 `hugo version`。

**Q：报错 `found no layout file for "HTML"`？**

主题没装好或 `theme` 写错，检查 `themes/hugo-theme-secnotes/layouts/baseof.html` 是否存在。

**Q：报错 `port 1313 already in use`？**

换端口：`hugo server --port 1314`。

**Q：构建成功但页面 404 / 文章不出现？**

文章 `draft: true`。用 `hugo server -D` 预览，或在发布前改成 `draft: false`（也可以 `hugo undraft content/posts/xx.md`）。

**Q：样式全丢 / 资源 404？**

`baseURL` 与实际访问地址不一致，尤其是子路径部署（`https://user.github.io/repo/` 末尾的 `/repo/` 不能漏）。

**Q：搜索总是提示「搜索索引不可用」？**

检查 `hugo.toml` 是否有：

```toml
[outputs]
  home = ["HTML", "RSS", "JSON"]
```

构建后确认 `public/index.json` 存在。浏览器控制台（F12 → Network）里看 `/index.json` 是否 200。

**Q：分类目录、分类筛选 chips、标签云、/categories/ 页面不出现？**

缺少 `[taxonomies]` 配置或文章没有 `categories` / `tags`。确认 `hugo.toml` 包含：

```toml
[taxonomies]
  category = "categories"
  tag = "tags"
```

**Q：文章页右侧目录不显示？**

1. 文章没有 `h2` / `h3` 标题（目录只收 h2–h3）；
2. Front Matter 写了 `toc: false`；
3. `params.toc.enabled = false` 或 `params.toc.position = "none"`；
4. 视口宽度 ≤1023（此时目录隐藏，正文单列）。

目录想放左边就设 `params.toc.position = "left"`，想彻底不要就设 `"none"`（正文会自动居中加宽到 860px）。

**Q：列表为空、首页没有文章？**

确认文章在 `content/posts/` 下（与 `params.contentSections` 默认值一致），或者把文章所在 section 加进 `contentSections`。也确认 `draft` 不是 `true`。

**Q：修改了主题但页面没变化？**

站点 `layouts/` 或 `assets/` 下有同名文件覆盖了主题（Hugo 站点优先），检查站点根目录是否有同名覆盖文件；或者浏览器缓存，强制刷新一次。

**Q：头像改了不生效？**

1. `avatarImage` / `avatar` 要写在 **`[params.profile]` 下面**（不要写到 `[params]` 顶层；顶层写法也会被兼容读取，但推荐放对位置）；
2. 值要填**图片直链**或站内路径（`https://picture.tanglx.cn/…/avatar.webp`、`/images/avatar.webp`），不是本地磁盘路径；
3. `avatarImage` 有值就优先用图片；`avatar` 只放一个 emoji / 字符时才显示字符头像，若把 `avatar` 写成图片地址也会被自动当图片用；
4. 改完配置后 `hugo server` 会热重载，但浏览器旧标签页可能缓存了旧 HTML，按 `Ctrl+F5` 强刷一次。

**Q：首页横幅怎么换成自己的图 / 怎么多图轮播？**

在 `[params.home]` 里写 `bannerImages`（图片直链数组，或带 `title` / `subtitle` / `eyebrow` / `alt` / `day` 的表），再用 `bannerInterval = "weekday" | "day" | "week" | "month"` 指定切换方式（默认 `week`）。`weekday` 按星期几固定换图（文件名带 `mon`/`tue`/…/`sun` 自动识别，或表里 `day = "mon"` 显式指定）；`day` / `week` / `month` 按周期轮换，在**访问者本地时间**的每天 0 点 / 每周一 / 每月 1 号发生，由页面内联脚本按日期取模完成，不需要重建站点；留空 `bannerImages` 时仍显示内置 SVG 插画。图片加载失败自动换 `bannerFallback` 兜底图（默认 `/images/banner-fallback.webp`，建议放 `static/` 随仓库发布），兜底图也失败才隐藏该图（保留渐变底与文字）。

**Q：怎么关闭列表缩略图？**

在 `hugo.toml` 的 `[params.thumbnails]` 下设 `enabled = false`（也兼容 `params.thumbnails = false`），首页 / 文章列表 / 分类 / 标签列表都不再显示缩略图，文章行直接占满整行；改回 `true` 即恢复。

**Q：列表缩略图 / 图片封面怎么来的？**

按顺序取：Front Matter 的 `cover` → 正文里第一张有效图片（`![](...)` 或 `<img>`，自动跳过 `src="#"` 等占位）→ 都没有则**不显示缩略图**，文章直接占满整行。封面可填站内绝对路径（把图片放 `static/images/cover.jpg`，写 `cover: "/images/cover.jpg"`）或完整 `https://` 地址。旧版的渐变数字占位图（`cover_text` + `cover_style`）已移除。

**Q：怎么换 Favicon / 加 ICP 备案号？**

Favicon：把图标放进站点 `static/`（如 `static/images/favicon.png`），在 `hugo.toml` 设 `[params.favicon] path = "/images/favicon.png"`；也可以直接填 `https://` 直链，或简写成 `params.favicon = "/favicon.ico"`。类型按扩展名自动识别，需要时用 `type` 覆盖；`apple` 可另配 iOS 主屏图标。
备案号：`[params.footer] icp = "滇ICP备xxxxxxxx号-1"`，留空则不显示；填写后显示在页脚最下方，自动链接到工信部备案系统。

**Q：怎么改侧栏的 GitHub / 邮箱 / RSS 图标，或加一个 Telegram？**

在 `hugo.toml` 里用 `[[params.social]]` 增删条目，顺序即显示顺序：`name` 是悬停提示与读屏文字，`icon` 选内置图标名（`github` / `telegram` / `email` / `rss` / `x` / `bilibili` / `zhihu` / `weibo` / `youtube` / `discord` / `facebook` / `instagram` / `mastodon` / `link`），`url` 填链接或 `mailto:`，`enabled = false` 可临时关闭某一条。想全部藏起来就设 `params.social = []`，或写成 `[params.social] enabled = false` + `items = [...]` 统一关闭。示例：

```toml
[[params.social]]
  name = "Telegram"
  icon = "telegram"
  url = "https://t.me/yourname"
  enabled = true
```

不想显示页脚的 RSS / GitHub / 关于：设 `[params.footer] links = false`。

**Q：`views`、`likes`、`comment_count` 会自动统计吗？**

不会。这是纯静态主题，没有后端；这三个数字来自你文章 Front Matter 的手写值，用于展示或「热门文章」排序（按 `views` 从高到低）。不填就整项省略，不会显示 0。

**Q：怎么接入 Twikoo 评论？**

1. 按 [Twikoo 官方文档](https://twikoo.js.org/backend.html) 部署后端（Cloudflare Workers + D1、私有部署、云开发等任意一种）。
2. 在 `hugo.toml` 配置：
   ```toml
   [params.comments]
     enabled = true
     provider = "twikoo"
     envId = "https://你的-twikoo-域名"
     lang = "zh-CN"
   ```
3. 重新构建即可。前端脚本默认使用主题自带的 `static/js/twikoo.min.js`（v2.0.20，不请求外部 CDN）；评论路径默认取当前 URL 的 `pathname`；顶部评论按钮的评论数会通过 `twikoo.getCommentsCount` 动态获取，获取失败时自动隐藏数字。
4. 首次打开文章页评论区，点「管理」设置管理员密码即可管理评论；评论数据存放在你的 Twikoo 后端（D1 / MongoDB / 文件库），邮件通知等在后端管理面板配置。

不接 Twikoo 时：`enabled = true` + `provider = "placeholder"` 仍只显示占位说明框（文案可配 `params.comments.note`）。

**Q：中文标题的 URL 是一长串百分号编码？**

分类 / 标签的 term 名就是 URL 片段；文章请使用英文文件名（或设置 `slug`）来获得干净 URL。

**报错原文对照表**

| 终端 / 构建报错原文 | 原因 | 怎么办 |
| --- | --- | --- |
| `module "hugo-theme-secnotes" not found` | 目录名与 `theme` 不一致 / 未安装 | `ls themes/` 核对，改 `theme` 或目录名 |
| `requires at least 0.158.0` / `unsupported Hugo version` | Hugo 太旧 | 升级 Hugo |
| `found no layout file for "HTML" for kind "page"` | 主题目录不完整 | 重新安装完整主题 |
| `port 1313 already in use` | 端口被占用 | `hugo server --port 1314` |
| `Error: failed to load modules` | 主题目录不存在或路径错误 | 检查 `themes/` 与 `theme =` |
| `template: ... executing ... can't evaluate field ...` | Hugo 版本低于主题要求，或站点覆盖模板过时 | 升级 Hugo 到 ≥0.158.0；更新覆盖的模板 |
| 构建成功但页面 404 | 文章 `draft: true` | 改 `draft: false` 或 `hugo undraft` |
| 构建成功但样式丢失 | `baseURL` 与实际地址（尤其子路径）不一致 | 修正 `hugo.toml` 的 `baseURL` |

**版本回归**：主题在 `v0.172.3` 与 `v0.158.0`（最低声明版本）下均实际执行过 `hugo build --source exampleSite --themesDir ../.. --gc --minify`，退出码 0。

## 更新日志

### v1.9.0（2026-12-22）

- 新增移动端目录：≤1023px（原侧栏目录隐藏的断点）时，在正文前渲染可折叠的「本文目录」卡片（`layouts/_partials/toc-mobile.html`，复用 Hugo `.TableOfContents` 生成与桌面侧栏同款的嵌套列表，样式类似 Markdown TOC）。默认展开、点标题收起，点目录条目跳转后自动收起；长目录在卡片内独立滚动（`max-height:min(55vh,420px)`）。桌面端不显示该卡片，仍使用侧栏目录；`params.toc.enabled = false` 或 `position = "none"` 时两处目录一并关闭。
- 目录滚动高亮适配双目录：滚动监听改为「一个标题 id 对应多个目录链接」，移动端目录与桌面侧栏目录同步高亮当前章节。

### v1.8.0（2026-12-22）

- 横幅轮播新增 `weekday` 模式：`bannerInterval = "weekday"` 时按星期几固定换图（周一→周日各一张）。图片归属自动从**文件名识别**（`mon` / `tue` / `wed` / `thu` / `fri` / `sat` / `sun`，如 `xxx_mon-xxx.webp`），也可在表里写 `day = "mon"` 显式指定；当天没配图则退回按天轮换。切换按访问者本地日期。
- 新增横幅兜底图：`params.home.bannerFallback`（默认 `/images/banner-fallback.webp`）。轮播图（尤其图床直链）加载失败时自动替换为兜底图，兜底图也失败才隐藏该图——图床挂掉页面不再开天窗。
- 修复：文章页目录过长时把侧栏头像卡挤没的问题。头像卡改为不参与压缩，目录列表在自己框内滚动，标题行固定。
- 移除顶栏 / 页脚的方形 Logo 字块（`params.brandMark` 配置一并移除），站点标题字号由 17px 调至 20px 保持视觉平衡。

### v1.7.0（2026-12-21）

- 新增 Twikoo 评论支持：`[params.comments]` 新增 `provider = "twikoo"`、`envId`、`lang`、`js`；文章页渲染评论区容器并自托管 `static/js/twikoo.min.js`（twikoo@2.0.20，无外部 CDN 依赖），顶部评论按钮动态获取评论数；独立页不加载评论脚本；保留 `placeholder` 占位模式兼容旧配置。
- 评论区样式适配主题卡片与明暗主题，移动端间距收紧；新增中英文加载/失败/无脚本提示文案。

### v1.6.0（2026-12-21）

- 侧栏社交图标改为配置驱动：`[[params.social]]` 列表（`name` / `icon` / `url` / `enabled`），首页与文章/关于侧栏共用 `social.html` + `social-icon.html`；内置 github / telegram / email / rss / x(twitter) / bilibili / zhihu / weibo / youtube / discord / facebook / instagram / mastodon / link（缺省地球图标），未知图标名回退；每项可单独开关、增删与排序，整表设为空即隐藏；未配置时仍按旧逻辑 `profile.github` + RSS + `profile.email` 渲染。
- 页脚新增 `params.footer.links` 开关（默认 `true`）；设为 `false` 时不输出 RSS / GitHub / 关于 等页脚导航，仅保留品牌与版权（备案号仍单独显示）。
- 配置解析统一收口到 `config.html`；`.socials` 支持自动换行并居中。

### v1.5.0（2026-12-21）

- 独立页（如 `/about/`）改用与文章页一致的宽版布局：标题区 + 宽幅正文卡片 + 右侧作者卡 / 本页目录（目录位置跟随 `params.toc.position`，≤1023 自动隐藏侧栏）。
- `/posts/` 文章页改为**时间线**视图：按年份分组，每条显示日期（月-日）、标题、分类徽章与阅读时长；保留分类筛选 chips 与分页；分类 / 标签 term 列表仍使用卡片缩略图。
- 页脚支持可选 ICP 备案号：`params.footer.icp`（兼容 `params.icp`），留空不显示；设置后在页脚最下方显示并自动链接到 `https://beian.miit.gov.cn/`。
- Favicon 可配置：`params.favicon.path`（或直接写字符串 / `url` / `href`）自由替换站点图标，支持 `.svg` / `.png` / `.ico` / `.webp` / `.gif` 自动判断类型，可选 `type` 与 `apple` 主屏图标；缺省仍使用主题内置 `favicon.svg`。
- 新增 `params.thumbnails.enabled` 缩略图开关（默认 `true`）与统一取图 partial `thumb-src.html`（`cover` → 正文第一张有效图片 → 不显示）；旧版 `cover_text` / `cover_style` 渐变数字占位缩略图移除；默认菜单增加「首页」。

### v1.4.6（2026-12-21）

- 首页把分类筛选 chips 移到侧栏，改为「分类目录」卡片（分类名 + 文章数，按文章数从多到少排序）；首页正文区不再显示筛选条。新增 `params.sidebar.categories` 开关（默认 `true`），`/posts/` 列表页仍保留筛选 chips。
- 移除个人卡的「访问」统计：纯静态站点无法获得真实访问量，不再支持手填 `params.profile.visits`；统计只保留「文章 / 分类」两项。
- 侧栏作者卡（首页与文章页）去掉头像上方的点阵色带与负边距叠压，头像直接干净地居中放在卡片顶部，并补上 1px 细环避免白底上边缘发虚。
- 同步更新 exampleSite 配置、README 与截图。

### v1.4.5（2026-12-18）

- 侧栏作者卡（文章侧栏与首页侧栏）顶部去掉蓝粉渐变色带，改为跟随明暗主题的中性浅底 + 淡点阵，不再使用高饱和装饰。

### v1.4.4（2026-12-18）

- 文章页去掉顶部大面积蓝紫粉渐变头图，改为跟随明暗主题的简洁标题区（分类徽章 + 标题 + 元信息直接落在页面底色上）；仅当文章配置 `cover` 图片时才保留图片蒙层与白字，正文卡片不再上浮压住头图。
- 代码块中混入中文说明或非该语言片段时，Chroma 会把它标成 `err`（github 风格默认深红底白字）——主题将 `.chroma .err` 覆盖为无底色、继承文字颜色，SQL / Python 等代码块中的中文说明恢复为正常文字。
- README 同步文章标题区与代码块样式说明。

### v1.4.3（2026-12-18）

- 文章正文补充深度标题样式：`h5` / `h6` 统一字号、颜色与间距；相邻标题自动收窄上间距。
- 加粗独占一段的小标题（`**基础命令**` 这类 Typora 写法）略微放大并增加上间距，长笔记层级更清楚。

### v1.4.2（2026-12-18）

- 引用块样式调整为类似 Typora 的高亮卡片：浅底（`--surface-2`）+ 1px 边框 + 左侧 3px 竖条 + 10px 圆角；Markdown 的 `> 引用` 内容在文章页保持清晰的高亮块。
- 将 `chromebook13G1刷bios以及安装系统.md` 中「笔记本到手之后…」一句按 Typora 里的引用格式写成 `> 引用块`，不再只是普通段落。

### v1.4.1（2026-12-18）

- 文章侧栏进一步收窄：桌面 240px（≤1279 为 200px），正文卡相应变宽；侧栏内作者卡与目录卡间距、字号同步收紧。
- 目录条目限制最多两行（`-webkit-line-clamp:2` + 省略号，避免超长标题把目录撑高）；悬停时通过 `title` 显示完整标题；作者简介同步限两行。

### v1.4.0（2026-12-18）

- 文章页版式重构（参考 morii 的宽幅阅读布局）：文章页容器放宽到 1400px，正文卡片 1440 视口约 1048px，侧栏 280px（≤1279 收窄到 224px）；卡片 20px 圆角 + 1px 边框。
- 头图改为左对齐编辑式：分类徽章、大标题、日期 / 阅读时长 / 作者元信息一行；正文卡片上浮压住头图底边。
- 侧栏改为「作者卡 + 本文目录卡」组合粘性侧栏：作者卡复用个人资料，目录标题改为「本文目录」并显示阅读进度百分比（`#tocPct`，随滚动更新）。
- 排版细节：正文 17px / 行高 1.9；h2 25px + 细分隔线，h3 20px；链接常显下划线；列表序号用强调色；引用块淡蓝底 + 4px 强调色左边；行内代码淡底 + 强调色文字；表格隔行底色；hr 虚线。
- 修复文章侧栏与正文在宽屏下的比例失衡，`toc.left / right / none` 均保持这套宽幅布局。

### v1.3.1（2026-12-18）

- 文章主体改为流式宽幅：取消固定 760px 居中窄列，正文占满容器剩余宽度（1440 视口约 1008px、1024 视口约 752px）；目录栏收窄为固定 200px 占侧边一列，不再挤压或偏移正文。
- 修复缩进式代码块把正文撑破：新增 `.prose > pre` 兜底（限宽、横向滚动、`overscroll-behavior-x:contain`）；统一裸 `pre` 与 `.highlight` 的字号/间距。

### v1.3.0（2026-12-18）

- 修复文章目录挤压正文：文章页改为固定 760px 阅读列，目录栏缩到 190px（≥1280 为 208px 并左右对称留白），正文在标题下方严格居中；1024–1279 两栏也不再把正文压到 600px 出头；≤1023 目录隐藏、正文保持单列居中。
- 目录真粘性：`.toc` 增加 `align-self:start` 与 `max-height: calc(100vh - 112px)` + 独立滚动（`overscroll-behavior:contain`），长目录不再把整页带走。
- 阅读排版优化：正文 17px / 行高 1.9，段落、标题（h2 加细分隔线）、列表、引用、代码块间距重排；首尾块去多余外边距；图片补 `max-width:100%;height:auto` 防溢出；表格与代码块字号/行高微调；移动端容器与卡片内边距收窄。
- 模板：文章布局类新增 `post-layout--toc-right`（与 `--toc-left` / `--single` 并列）。

### v1.2.0（2026-12-18）

- 文章目录位置可配置：`params.toc.position = "right"`（默认）/ `"left"`（桌面端 288px 目录栏放到正文左侧，DOM 顺序不变）/ `"none"`（关闭目录，正文居中加宽）；`enabled = false` 与单篇 `toc: false` 仍然生效。

### v1.1.0（2026-12-18）

- 首页横幅支持多图轮播：`params.home.bannerImages` 可填多张图片直链（或 `{ url, title, subtitle, eyebrow, alt }` 表），`params.home.bannerInterval` 设为 `day` / `week` / `month` 后按访问者本地日期自动切换；未配置时仍使用内置 SVG 插画。
- 分类页新增默认分类：`params.categories.defaults` 里列出的分类即使还没有文章也会在 `/categories/` 显示（虚线占位 chip 标注 0）；有文章后自动变为正常链接。
- 头像配置增强：`avatar` 填图片地址也会当图片显示；误写在 `[params]` 顶层的 `avatar` / `avatarImage` 也可被读取。
- 页脚版权与链接改为居中排版。

### v1.0.0（2026-12-17）

- 首个版本：Halo 风格首页（横幅 SVG、筛选 chips、左图右文列表、分页、侧栏个人卡 / 热门文章 / 标签云）、文章页（渐变头图、阅读进度、粘性目录、上下篇）、列表 / 分类 / 标签页、404、关于页。
- 明暗双主题、客户端搜索（`index.json`）、代码复制、`notice` 短代码、阅读时长估算、i18n（zh-cn / en）。
- 响应式、无障碍与用户偏好媒体查询：reduced-motion、reduced-transparency、contrast-more、forced-colors。
- 修复：代码块语法类与封面渐变类的 `.c1` 命名冲突；移动端栅格被代码块撑宽；404 字号被覆盖。

## 已知限制

- **搜索**是纯客户端线性过滤（标题 / 摘要 / 标签 / 分类的包含匹配），适合几十到几百篇文章；不做分词、不做拼写纠错，最多展示前 8 条结果。索引只含摘要（最多约 180 字），不搜全文。
- **统计与评论**：`views` / `likes` / `comment_count` 均为手写 Front Matter；评论可选接入 Twikoo（需自备后端，如 Cloudflare Workers + D1 / 私有部署），不接时仅显示占位框；评论数（`comment-count`）在 Twikoo 模式下由接口动态获取。
- **目录**默认只收 `h2`–`h3`（取决于站点 `[markup.tableOfContents]` 配置）；≤1023 宽度侧栏 / 目录隐藏。
- **主题切换**只在首次加载时读系统偏好；页面打开期间系统切换深浅色不会自动跟随（手动点击按钮不受影响）。
- **分类 / 标签 URL**：中文 term 会产生百分号编码的地址（Hugo 默认行为）。
- **浏览器要求**：需要支持 `<dialog>` 的现代浏览器。
- **RSS / sitemap** 使用 Hugo 内置输出。

## 反馈与贡献

- 仓库：<https://github.com/tanglx02/hugo-theme-secnotes>
- 问题反馈：<https://github.com/tanglx02/hugo-theme-secnotes/issues>
- 欢迎 fork 后提交 PR；改动模板 / 样式后请附上 `exampleSite` 构建与截图。

## 许可证

[MIT](LICENSE) © 2026 tanglx02
