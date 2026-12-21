# SecNotes

[![Hugo](https://img.shields.io/badge/Hugo-%E2%89%A5%200.158.0-FF4088?logo=hugo&logoColor=white)](https://gohugo.io/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**SUMI.LOG · 墨线手帖** —— 一款日系黑白极简的 Hugo 博客主题：暖纸底色、1px 墨线、等宽编号、一点朱印；首页单张内联 SVG 横幅「ONE TRACE」+ INDEX 分类索引条 + 精选文章 + 最新文章 + 侧栏；文章页黑白技术手册封面、折叠 / 粘性目录、标题锚点复制、相关文章与阅读进度；明暗双主题、客户端搜索、完整 SEO 与无障碍。**零外部依赖**：没有 webfont、没有 CDN、没有第三方 JS/图片，全部插画与图标为内联 SVG。

> 版本 v2.0.0 完成视觉与体验重构（SUMI.LOG / 墨线手帖）；Hugo ≥ 0.158.0（现代模板系统 `layouts/*.html` + `layouts/_partials/`）。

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
- [旧链接与内容迁移](#旧链接与内容迁移)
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
| 换首页精选 / 封面 / 相关文章 | [完整配置参考](#完整配置参考) 与 [Front Matter 字段](#front-matter-字段) |
| 改配色 | [自定义主题](#自定义主题) |
| 部署到 GitHub Pages | [部署](#部署) |
| 旧分类 / 标签链接不 404 | [旧链接与内容迁移](#旧链接与内容迁移) |
| 报错了看不懂 | [常见问题](#常见问题) |

</details>

---

## 特性

1. **首页**：全宽 **Banner 纸带**（单张内联 SVG「ONE TRACE」，文案只取 `params.home.eyebrow/title/subtitle`，零外链、零占位）→ **INDEX 分类索引条**（6/3/2 列，序号 + 名称 + 计数，几篇则几条）→ **精选文章**（`featured: true` 最多 3 篇 × 按日期倒序；无封面 3 列、列间 1px 竖线；1 篇 / 2 篇自动降级为 `.featured--single` / `.featured--two`，0 篇整块不渲染）→ **最新文章**（排除了精选，分页）→ 侧栏（简介卡 / 分类目录 Top5 + 全部 / 标签云；热门文章默认关闭）。≤1023 宽度侧栏隐藏时，列表底部自动出现标签云。
2. **文章页**：1400px 容器 + 760–880 阅读列 + 240px 目录栏。标题区 = 可见面包屑（`首页 / 分类`）→ `NO.xxx · 分类` 眉标 → H1 → `日期 · N 分钟`（不重复作者、不显示字数；0 字文章不显示时长）；作者行 = 方形头像 + 名称 + 身份/阅读数 + 点赞 / 评论 / 分享；正文纸片 + `h2` 自动编号（`counter`）+ **h2/h3 标题锚点 `#`（点击复制绝对链接，不滚动）**；**移动端折叠目录 `<details class="toc-m">`**（≤1023 显示，与桌面目录互斥，共享滚动高亮）；桌面粘性目录（`#tocPct` 阅读进度）；**相关文章**（Hugo 原生 `[related]` + 同 section 补齐，排除空正文，0 条不渲染）；标签行、上一篇 / 下一篇、评论占位；阅读进度条、点赞、分享。
3. **封面体系**：有 `cover` 图片就用图片（黑白灰度，hover 恢复彩色）；没有则按分类归一输出**黑白技术手册封面**（140×180 / 移动 104×134：顶 `01 · SEC` / 中 84×84 母题 SVG / 底短横 + 分类名 + `SECNOTES`），hover 整张反色、不缩放。分类映射表见 `layouts/_partials/cat-meta.html`（网络安全 / Linux / 编程 / 网络运维 / 折腾 / 工具 / GEN 兜底）。
4. **列表页 / 分类与标签**：`/posts/`（**仅此处**渲染下划线筛选 tab：全部 → 6 类按固定序号）与 `/categories/<term>/`、`/tags/<term>/`（紧凑行：`01` 序号 + 标题 + 日期，无封面，不分页筛选）；`/categories/` 两列索引清单（`01`–`06` 序号、名称 20px、计数，0 篇占位保留但默认不出现）；`/tags/` 三 / 二 / 一列下划线标签清单（按文章数倒序）。分页为无底色文字式，≥641 显示 `02 / 04`、≤640 显示 `第 2 / 4 页`，首末页为不可聚焦的 `span[aria-disabled]`，只有 1 页时不渲染。
5. **明暗双主题（SUMI.LOG）**：右上角太阳 / 月亮切换（`aria-pressed` 同步，`localStorage.theme` 持久化，首屏内联脚本防闪烁）；暖纸 `#F3F0E9` / 暖炭 `#121211`，`html{color-scheme}` 双主题声明；全站只有墨色系 + 极小面积朱印（印章 / 置顶 / 已赞），无渐变、无厚阴影、无蓝紫。
6. **客户端搜索**：`/` 键或顶栏搜索按钮打开（输入法组字中不误触）；输入即刻搜索（防抖），读取构建期 `/index.json`，标题 / 摘要 / 标签 / 分类包含匹配，最多 8 条；结果计数由独立 `#searchCount` live region 播报；无结果回显关键词；索引不可用只展示短句并 `console.warn`；Esc 关闭后焦点回到搜索按钮。**需要 `[outputs] home` 包含 `JSON`**。
7. **SEO 与结构化数据**：每页唯一 title / description（文章按「description → 正文纯文本截断 110 → 标题 —— 站点描述」回退，空正文也有兜底）/ canonical（`baseURL` 绝对地址）；OG 完整（`og:*` + `article:published_time/modified_time/section/tag` + `og:image` 1200×630 默认分享图）；Twitter `summary_large_image`；**JSON-LD**：首页 `WebSite` + `Person`，文章 `BlogPosting` + `BreadcrumbList`（`@graph`，不含 SearchAction）；`layouts/robots.txt` 指向 sitemap；404 `noindex,follow`。
8. **i18n**：内置 `zh-cn` 与 `en` 两份文案（key 完全对齐）；界面文案全部走 `i18n/`。
9. **响应式**：≥1024 三栏（主内容 + 288 侧栏；文章页为正文 + 240 目录）；≤1023 单栏并隐藏侧栏与桌面目录、出现移动折叠目录与首页标签云、精选改单列；≤767 折叠导航、封面 104×134、隐藏摘要、Banner H1 `clamp(26px,7vw,34px)`；≤640 分页短文案与 `/tags/` 单列。
10. **无障碍与用户偏好**：跳转正文链接、每页唯一 `<h1>`、语义地标、`aria-current`、`aria-disabled`、`aria-pressed`、`role="note"` 空正文提示、装饰 SVG 全部 `aria-hidden`、封面链接 `tabindex="-1" aria-hidden`（标题是唯一可聚焦入口）；`:focus-visible` 2px 描边；`prefers-reduced-motion`、`prefers-contrast: more`、`forced-colors`、`prefers-reduced-transparency` 四档规则齐备；移动端触控目标 ≥ 44×44。
11. **零前端依赖**：样式与脚本由 Hugo Pipes 合并、压缩、指纹 + SRI；`og-default.png` 为站内静态图，Banner / 封面 / 图标均为内联 SVG。

## 环境要求

| 项目 | 要求 |
| --- | --- |
| Hugo | **≥ 0.158.0**（现代模板系统 `layouts/*.html` + `layouts/_partials/` + `Language.Locale` API） |
| Hugo Extended | **不需要**（主题只使用原生 CSS，不编译 Sass） |
| 已测试版本 | `v0.172.3`（日常开发）、`v0.158.0`（最低版本回归） |
| 运行时依赖 | 无。主题不引入任何外部 CDN / 第三方脚本 / 字体 |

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
│   ├── categories/_index.md   # 分类页标题（h1）
│   └── tags/_index.md         # 标签页标题（h1）
├── themes/
│   └── hugo-theme-secnotes/   # 主题（就是本仓库）
├── static/                # 你的图片、favicon、旧链接跳转页等原样复制的文件（可选）
├── .gitignore
└── public/                # 构建产物（不要提交进 git）
```

**3. 配置到底写在哪？——三类配置别搞混**

| 类型 | 写在哪 | 谁定义的 | 例子 |
| --- | --- | --- | --- |
| Hugo 内置项 | `hugo.toml` **顶层** | Hugo 官方 | `baseURL`、`title`、`theme`、`[outputs]`、`[taxonomies]`、`[related]`、`[menus]` |
| 主题参数 | `hugo.toml` 的 **`[params]`** 下 | 本主题 | `params.profile.bio`、`params.home.title`、`params.seo.defaultImage` |
| 文章字段 | 每个 `.md` 顶部的 Front Matter | Hugo + 本主题 | `title`、`date`、`tags`、`featured`、`pinned`、`cover` |

口诀：**顶层是 Hugo 的，`[params]` 下是主题的，`.md` 顶部是文章的。**

**4. 预览与构建**

| 命令 | 作用 |
| --- | --- |
| `hugo server -D` | 本地预览（`-D` = 把草稿也显示出来），默认 http://localhost:1313 |
| `hugo server -D --port 1314` | 1313 端口被占用时换端口 |
| `hugo` / `hugo --cleanDestinationDir --gc --minify` | 正式构建，输出到 `public/`（**不包含**草稿；`public/` 里不应出现 livereload 脚本） |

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
enableRobotsTXT = true

# ---------- ⚠️ 搜索依赖：漏了它首页 JSON 不会生成，搜索会提示索引不可用 ----------
[outputs]
  home = ["HTML", "RSS", "JSON"]

# ---------- ⚠️ 分类 / 标签索引与筛选依赖这两个 taxonomy ----------
[taxonomies]
  category = "categories"
  tag = "tags"

# ---------- 顶栏导航 ----------
[menus]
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

打开 <http://localhost:1313>，看到 Banner、INDEX 条、文章列表、侧栏就说明装好了。按 `Ctrl+C` 停止。

构建正式产物：

```bash
hugo --cleanDestinationDir --gc --minify
```

产物在 `public/`。

## 部署

Hugo 站点是纯静态文件，任何静态托管都能放。

1. **构建**：`hugo --cleanDestinationDir --gc --minify`，发布目录是 `public/`。正式构建**不要**用 `hugo server` 的产物（会带 `livereload` 脚本和 `localhost` 地址）。
2. **`baseURL` 必须写对**：
   - 独立域名 / 根路径：`baseURL = "https://blog.yourdomain.com/"`
   - 子路径（例如 GitHub Pages 项目站点）：`baseURL = "https://你的用户名.github.io/你的仓库名/"`
   - 写错会导致 canonical / sitemap / RSS / 分享图地址全部指错，甚至「样式全丢 / 图片 404 / 搜索索引 404」。
3. **`enableRobotsTXT = true`**：生成 `/robots.txt`（`Sitemap: https://你的域名/sitemap.xml`）。
4. **托管**：
   - **Netlify / Vercel / Cloudflare Pages**：构建命令 `hugo --cleanDestinationDir --gc --minify`，输出目录 `public`；
   - **GitHub Pages**：在仓库里加 `.github/workflows/pages.yml`（见下方示例），仓库 Settings → Pages → Source 选 GitHub Actions。
5. **上线检查清单**：
   - [ ] 首页 200、CSS / JS 200（浏览器 Network 面板没有 404）
   - [ ] 点一篇文章能打开、目录能跳转、标题 `#` 能复制链接
   - [ ] `/posts/`、`/categories/`、`/tags/`、`/about/` 可访问
   - [ ] 搜索能搜到文章（`https://你的站点/index.json` 能打开）
   - [ ] `/robots.txt`、`/sitemap.xml`、`/images/og-default.png` 能打开
   - [ ] 手机宽度没有横向滚动条
   - [ ] 文章不是 `draft: true`
   - [ ] `public/` 里没有 `localhost` / `livereload` 字样（正式构建）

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
      - run: hugo --cleanDestinationDir --gc --minify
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
enableRobotsTXT = true               # 生成 robots.txt（指向 sitemap）

# ********** ⚠️ 搜索必须：首页额外输出 JSON；漏了它搜索会提示索引不可用 **********
[outputs]
  home = ["HTML", "RSS", "JSON"]

# ********** 分类 / 标签：索引页、侧栏分类目录、筛选 tab、标签云依赖 **********
[taxonomies]
  category = "categories"
  tag = "tags"

# 每页文章数（首页与列表页都用它分页）
[pagination]
  pagerSize = 10

[params]
  description = "把每一次攻防，写成可复用的笔记。一名安全工程师的技术笔记。"   # 站点描述 / 首页 meta description / 兜底
  tagline = "把每一次攻防，写成可复用的笔记"   # 首页 <title> 后缀
  brandMark = "墨"                   # 顶栏 / 页脚 / 印章的方形 Logo 文字（缺省取站点标题首字）
  contentSections = ["posts"]        # 首页与列表聚合的 section；也可写成单个字符串 "posts"

  # ---------- 分享图（OG / Twitter） ----------
  [params.seo]
    defaultImage = "/images/og-default.png"   # 默认分享图（主题自带 static/images/og-default.png，1200×630）

  # ---------- 首页横幅（单张内置 SVG「ONE TRACE」，文案唯一来源） ----------
  [params.home]
    banner = true                    # false 关闭横幅（首页仍保留无障碍 h1）
    eyebrow = "SECNOTES / 2026"      # 眉标（缺省为站点标题）
    title = "把每一次攻防，写成可复用的笔记"  # H1（缺省为站点标题）
    subtitle = "一名安全工程师的技术笔记 · CTF / 内网渗透 / 应急响应"  # 缺省为 params.description

  # ---------- 侧栏个人卡（params.profile） ----------
  [params.profile]
    name = "SecNotes"                # 缺省为站点标题
    role = "安全工程师"              # 可选：身份行，留空即不显示
    bio = "白天写代码，晚上写报告，偶尔打 CTF。"   # 缺省不显示简介
    avatar = "墨"                    # 无头像图片时的单字头像（禁止依赖 emoji 图标）
    avatarImage = ""                 # 可选：头像图片直链 / 站内路径（优先于 avatar；失败时自动回退单字）
    github = "https://github.com/tanglx02"   # 可选：社交按钮；留空不显示
    email = "tanglx@aliyun.com"              # 可选：邮件按钮；留空不显示

  # ---------- 分类页默认分类（params.categories） ----------
  [params.categories]
    # 还没被任何文章用到的分类也会显示在 /categories/ 页（不可点击、计数显示 —）；建议留空
    defaults = []

  # ---------- 侧栏开关（params.sidebar） ----------
  [params.sidebar]
    profile = true                   # false 隐藏个人卡
    categories = true                # false 隐藏侧栏「分类目录」（Top5 + 全部）
    hotPosts = false                 # 热门文章：无任何 views 数据时即使 true 也不渲染（避免与最新重复）
    hotCount = 5                     # 热门文章条数，超出 1–12 会被截到边界
    tags = true                      # false 隐藏标签云
    tagCount = 12                    # 标签云最多显示几个，1–30

  # ---------- 客户端搜索（params.search） ----------
  [params.search]
    enabled = true                   # false 隐藏顶栏搜索按钮与弹层（同时依赖 [outputs] JSON）

  # ---------- 文章目录（params.toc） ----------
  [params.toc]
    enabled = true                   # false 全站关闭；单篇可用 Front Matter `toc: false` 覆盖
    position = "right"               # right（右侧，默认）| left（左侧）| none（不显示目录，正文居中）

  # ---------- 评论区占位（params.comments） ----------
  [params.comments]
    enabled = false                  # 默认关闭；true 时文章页显示一个评论占位框（不内置评论后端）
    note = "评论区由第三方评论系统提供。"   # 占位框里的提示文案

  # ---------- 阅读时长（params.reading） ----------
  [params.reading]
    charsPerMinute = 400             # 正文字符数 / 每分钟字符数，向上取整；≤0 会回退 400

  # ---------- 配色（params.appearance） ----------
  [params.appearance]
    colorScheme = "auto"             # auto | light | dark；非法值回退 auto

# ---------- 相关文章（Hugo 原生 Related：分类 60 / 标签 40 / 同年 10，threshold 40） ----------
[related]
  includeNewer = true
  threshold = 40
  toLower = true
  [[related.indices]]
    name = "categories"
    weight = 60
  [[related.indices]]
    name = "tags"
    weight = 40
  [[related.indices]]
    name = "date"
    weight = 10
    pattern = "2006"

# ---------- Markdown 渲染 ----------
[markup.goldmark.renderer]
  unsafe = true                      # 允许原始 HTML（表格里的 <br/> 等）
[markup.goldmark.parser]
  autoHeadingID = true
[markup.tableOfContents]
  startLevel = 2
  endLevel = 3
  ordered = false

# ==========================================================================
# 菜单
# ==========================================================================
[menus]
  [[menus.main]]                     # 顶栏导航
    name = "文章"
    pageRef = "/posts"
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

  [[menus.footer]]                   # 页脚链接（空 URL 的菜单项会被模板过滤，不会输出坏链接）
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
| `params.description` | string | 站点标题 | 首页 meta description 与所有兜底描述 |
| `params.tagline` | string | 站点标题 | 首页 `<title>` 的 ` · 后缀`；空串回退站点标题 |
| `params.brandMark` | string | 站点标题首字 | 顶栏 / 页脚 / Banner 印章 / 头像兜底共用 |
| `params.contentSections` | string[] | `["posts"]` | 写成单个字符串会当作只含这一项的数组 |
| `params.seo.defaultImage` | string | `/images/og-default.png` | 必须为站内已有位图或绝对 URL；不输出 SVG / data URI |
| `params.home.banner` | bool | `true` | 非布尔按 true 处理；false 时保留无障碍 h1 |
| `params.home.eyebrow/title/subtitle` | string | 站点标题 / 描述 | 空串回退默认值 |
| `params.profile.role` | string | 空 | 空串不渲染该行 |
| `params.profile.avatar` / `avatarImage` | string | 站点首字 | 都可填图片地址；`avatarImage` 优先，加载失败自动回退为单字 |
| `params.categories.defaults` | string[] | 空 | 0 篇占位分类（不可点、计数 `—`）；建议保持空数组 |
| `params.sidebar.hotPosts` | bool | `true` | 即使 true，全站没有任何 `views > 0` 时也不渲染热门文章 |
| `params.sidebar.hotCount` | int | `5` | 小于 1 取 1，大于 12 取 12 |
| `params.sidebar.tagCount` | int | `12` | 小于 1 取 1，大于 30 取 30 |
| `params.search.enabled` | bool | `true` | 缺 `[outputs] home JSON` 时搜索弹层提示「搜索暂时不可用」 |
| `params.toc.enabled` | bool | `true` | 单篇 `toc: false` 优先生效；`position = "none"` 与 `toc: false` 会同时关闭桌面与移动目录 |
| `params.toc.position` | string | `right` | 可选 `left` / `right` / `none`；也兼容中文 `左侧` / `右侧` / `关闭` 与 `off` / `false`，非法值回退 `right` |
| `params.comments.enabled` | bool | `false` | 关闭时不输出按钮与占位框；开启时占位框为 `role="note"` |
| `params.reading.charsPerMinute` | int | `400` | ≤0 回退 400 |
| `params.appearance.colorScheme` | string | `auto` | 非 `light/dark/auto` 回退 `auto` |
| `[related]` | table | 见上 | 相关文章权重：categories 60 / tags 40 / date 10，threshold 40；缺省时模板仍可用同 section 最近文章补齐 |

**最常用的三行改写**

```toml
# 只改站点标题、头像、简介
title = "我的博客"
[params.profile]
  name = "你的名字"
  role = "你的身份"
  bio = "一句话介绍自己"
  avatarImage = "/images/avatar.webp"   # 也可写 https://… 直链；加载失败会回退为 avatar 单字
```

## Front Matter 字段

### 全量示例（复制后删掉不用的字段）

```markdown
---
title: "一次内网渗透中的信息收集复盘"
date: 2025-11-18T09:00:00+08:00
draft: false
slug: ""                 # 可选：自定义 URL 片段；留空用文件名（推荐文件名用英文连字符）
description: "列表里显示的摘要，也会作为 meta description。"   # 留空则取正文纯文本摘要
author: "SecNotes"       # 留空则用 params.profile.name，再兜底站点标题
categories: ["网络安全"]
tags: ["内网", "复盘", "信息收集"]

# ---- 可选展示数据：主题不会自动统计，只是把 Front Matter 里的数字展示出来 ----
views: 359               # 列表 / 文章页「N 阅读」，也用于热门文章排序
likes: 6                 # 点赞数初始值
comment_count: 1         # 评论数展示值
pinned: true             # true：列表标题前显示朱色方点 + 「置顶」（无底色）
featured: true           # true：进入首页「精选」区（最多取按日期倒序前 3 篇；首页最新会排除它们）

# ---- 封面 ----
cover: ""                # 可选：封面图片地址（如 /images/cover.jpg 或 https://…）
                         # 留空则输出分类黑白技术手册封面（按 categories 第一个分类归一）

# ---- 目录 ----
toc: true                # false 关闭本页桌面目录与移动折叠目录
lastmod: 2025-12-01T10:00:00+08:00   # 可选：比 date 晚 24h 以上时标题区显示「更新于 …」
---

## 一、背景

正文……
```

### 最小示例（只要这些也能跑）

```markdown
---
title: "我的第一篇文章"
date: 2025-11-18
draft: false
---
```

写正文即可。缺省的 `description` 会用正文纯文本自动摘要；缺省的 `categories` / `tags` 不会显示对应的封面分类、分类标记与标签行。

### 字段速查

| 字段 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `title` | string | 文件名 | 标题 |
| `date` | datetime | — | 排序与展示日期；文章页 `NO.xxx` 序号按全站日期倒序计算（仅视觉索引） |
| `lastmod` | datetime | 同 `date` | 比 `date` 晚 >24h 时显示「更新于」与 `article:modified_time` |
| `draft` | bool | `true`（`hugo new` 生成） | `true` 不会被正式构建收录 |
| `slug` | string | 文件名 | 自定义 URL 片段 |
| `description` | string | 正文纯文本摘要（110 字） | 列表摘要 / meta description / JSON-LD description |
| `author` | string | `params.profile.name` | 作者行名称与 JSON-LD `author.name` |
| `categories` | string[] | — | `categories` taxonomy；第一个分类决定封面母题、相关文章权重与 `article:section` |
| `tags` | string[] | — | `tags` taxonomy；文章页底部标签行、相关文章权重 |
| `views` / `likes` / `comment_count` | int | 不显示 | 纯 Front Matter 展示值；缺省整项省略（不显示 0） |
| `pinned` | bool | `false` | `true` 列表标题前显示 `■ 置顶`（朱色方点 + 朱字，无底） |
| `featured` | bool | `false` | `true` 进入首页精选（≤3 篇按日期倒序；首页最新排除 featured 文章） |
| `cover` | string | 空 | 封面 / 分享图；留空用分类黑白技术手册封面 + 默认分享图 |
| `coverAlt` | string | `""` | 可选：`cover` 图的替代文本（默认 `alt=""` 装饰） |
| `toc` | bool | `true` | `false` 关闭本页桌面目录与移动折叠目录 |
| `cover_text` / `cover_style` | — | — | **已废弃**（兼容忽略）：v2 起封面由 `cover` 图片或分类母题 SVG 生成 |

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
- **独立页**：`content/about.md` → `/about/`。它使用主题的「普通页面」布局（页头 + 860px 正文卡片，无目录）。
- **列表页标题与描述**：写在各 section 的 `_index.md`（如 `content/posts/_index.md` 的 `title: "文章"`）。
- **分类页 / 标签页 / 关于页唯一 h1**：写 `content/categories/_index.md`（`title: "分类"`）、`content/tags/_index.md`（`title: "标签"`）、`content/about.md`（`title: "关于"`）。缺了它们，Hugo 会退回英文默认标题，菜单里的 `pageRef` 也会解析成空链接。
- **菜单**：顶栏 `[[menus.main]]`、页脚 `[[menus.footer]]`；`pageRef` 指向内容路径，`url` 直接写地址（外链、`/index.xml` 等）。URL 为空的菜单项会被模板过滤。
- **首页**：`content/_index.md` 的 `description` 会在缺少 `params.description` 时作为兜底。

## 旧链接与内容迁移

视觉 / 体验重构（v2.0.0）后，如果旧站点做过分类归并、标签改名或删除，**旧 URL 会 404**。Hugo 的 `aliases` 对 term 页不可靠，推荐在站点 `static/` 下放静态跳转页（`meta refresh` + 可点链接 + `noindex,follow` + `canonical` 指向新地址），服务器 301 更佳。

示例：把 `/tags/namp/` 跳到 `/tags/nmap/`，新建 `static/tags/namp/index.html`：

```html
<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,follow">
<title>页面已迁移 · 你的站点名</title>
<link rel="canonical" href="https://你的域名/tags/nmap/">
<meta http-equiv="refresh" content="0; url=/tags/nmap/">
</head>
<body>
<p>该地址已迁移到 <a href="/tags/nmap/">nmap</a>。若没有自动跳转，请点击链接。</p>
<script>location.replace("/tags/nmap/" + location.hash);</script>
</body>
</html>
```

要点：

- 文件目录名按旧 URL 的真实中文名建（如 `static/categories/网安/index.html`、`static/categories/网安/page/2/index.html`），静态文件不进 sitemap。
- 旧分类 / 标签 term 已从文章 Front Matter 移除后，Hugo 不会再生成同名 term 页，不会与跳转页冲突。
- 迁移 Front Matter 时**只改 `categories:` / `tags:` 对应行**，不要对正文做全文替换（正文里的分类名、代码、标签词会被误伤）；也**不要改文件名 / 加 `slug` / 加 `[permalinks]`**，否则 41 篇文章 URL 会变。
- 若托管平台支持 `_redirects` / Nginx，301 优于静态跳转页：

  ```nginx
  location = /tags/namp/ { return 301 /tags/nmap/; }
  ```

## 短代码

主题内置一个 `notice` 提示块（`layouts/_shortcodes/notice.html`）：

```markdown
{{< notice type="warn" title="一个小提醒" >}}
扫描之前先和客户确认时间窗口与限速。
{{< /notice >}}
```

- `type`：`info`（默认，墨色左竖线）、`warn`（朱色左竖线）、`success`（苔绿左竖线）；其他值回退 `info`。
- v2 起提示块不再铺浅色底：`surface-2` 底 + 1px 边 + 左侧 2px 竖线，标题等宽大写。
- `title`：可选标题；正文用 Markdown 写法，会被渲染。
- 未知参数不会导致构建失败。

## 日常写作工作流

1. 新建：`hugo new content posts/my-new-post.md`（套用 `archetypes/posts.md` 的字段模板）。
2. 写正文，把 `draft` 保持 `true`；本地 `hugo server -D` 边看边改。
3. 写完把 `draft` 改 `false`，本地 `hugo server` 再确认一次。
4. 提交并推送；部署平台构建 `hugo --cleanDestinationDir --gc --minify`。
5. 想在列表里看到自定义摘要：填 `description`；想进首页精选：`featured: true`（全站最多 3 篇）；想用图片封面：填 `cover`（不填自动用分类母题封面）；想置顶：`pinned: true`。

## 设计系统

**气质**：SUMI.LOG（墨线手帖）—— 把博客当成一本技术手册 + 一页终端回显。纸是暖的，线是 1px 的，编号是等宽的，颜色只有一层墨和一点朱。

**字体**：纯系统字体栈（`PingFang SC` / `Microsoft YaHei` / `Noto Sans SC` 等）+ 等宽字体栈（`ui-monospace` / `SF Mono` / `Menlo` / `Consolas`）；零 webfont 请求；`font-synthesis: none`，字重只用 400 / 600 / 700（禁止 500 / 300）。正文 17px / 1.9（移动 16px / 1.85），`h2` 26px 带序号与 1px 下划线，`h3` 20px；等宽小标 11.5px / 600 / `.14–.16em`；编号 11–12px mono。

**配色（CSS 变量，亮 / 暗两套）**

| 变量 | 亮色 | 暗色 | 用途 |
| --- | --- | --- | --- |
| `--paper` | `#F3F0E9` | `#121211` | 页面底（暖纸 / 暖炭） |
| `--surface` | `#FBF9F4` | `#1A1A18` | 正文纸片 / 顶栏 / Banner 纸带 |
| `--surface-2` | `#EDE9DE` | `#222220` | 代码块底 / hover / 封面底 / 提示块 |
| `--ink` / `--ink-2` | `#1A1917` / `#3A3733` | `#ECE8DF` / `#C9C4B8` | 正文 / 次级正文 |
| `--muted` | `#6B655C` | `#9A9488` | 元信息、摘要、注释（对比度 ≥ 5） |
| `--faint` | `#857E73` | `#6B665C` | **仅装饰**（序号、刻度），不承载需读文本 |
| `--line` / `--line-strong` | `#DDD7CB` / `#C3BAA7` | `#2E2D29` / `#464439` | 1px 分割线 / 强调边 |
| `--line-control` | `#8A8377` | `#6B665C` | 控件边框（≥ 3:1） |
| `--seal` | `#B8382B` | `#E4694F` | 朱印：印章 / 置顶 / 已赞（单屏 ≤ 3 处） |
| `--code-bg` | `#EDE9DE` | `#161614` | 代码块底（Chroma 只在内部分配低饱和四色） |

**形状与动效**：圆角只用 `0 / 2px / 3px（印章） / 6px（浮层） / 999px（状态点）`；结构只靠 1px 线，2px 只用于 focus / 当前项下划线 / TOC 激活左轨；阴影只有浮层（搜索弹层 / toast / 移动菜单）用 `--shadow-pop`；hover 必有下划线 / 反色 / 2px 位移之一；主题切换只过渡颜色。

**尺寸**：首页 / 列表容器 1280px（侧栏 288px + 左侧 1px 竖线），**文章页容器 1400px**（正文列 + 240px 目录栏，≤1279 目录 200px）；封面 140×180（≤767 104×134）；Banner 300px（≤1023 260px，≤767 200px）；移动目录 `summary` 48px；移动端触控目标 ≥ 44×44。

**断点**：`1024px`（三栏变单栏、隐藏侧栏与桌面目录、显示移动折叠目录与首页标签云、精选单列）、`767px`（折叠导航、缩小封面、隐藏摘要、Banner H1 26–34px）、`640px`（分页短文案「第 x / y 页」、`/tags/` 单列）。

**分类封面母题**（`layouts/_partials/cat-meta.html`）：网络安全 `01 SEC` 准星 + 扫描环 + 提示符；Linux `02 LNX` 终端窗 + 目录树；编程 `03 DEV` 花括号 + 块光标；网络运维 `04 NET` 四辐拓扑 + 虚线旁路；折腾 `05 MOD` 齿轮 + 虚线轨道；工具 `06 TOOL` 工具箱；未命中走 `GEN` 方框 + 3×3 点阵。匹配按 01→06 顺序（见 `cover.html` / `cat-meta.html`）。

## 自定义主题

1. **改颜色 / 圆角 / 间距**：把 `themes/hugo-theme-secnotes/assets/css/main.css` 复制到你站点的 `assets/css/main.css`（Hugo 会优先用站点的同名资源），只改文件开头的 `:root` 与 `html[data-theme="dark"]` 变量即可。旧变量名（`--bg`、`--text`、`--accent`、`--border` 等）已在别名层映射到新 token，改新 token 即可全站生效。
2. **只用纯黑白**：把 `--seal` / `--seal-press` 改成 `var(--ink)` / `var(--ink-2)`，所有朱色点自动变墨色（形状与字重冗余仍保证可读）。
3. **覆盖任意模板 / partial**：Hugo 的模板查找是「站点优先于主题」。例如想加自己的横幅，复制 `themes/hugo-theme-secnotes/layouts/_partials/banner.html` 到 `layouts/_partials/banner.html` 再改。
4. **加自定义 CSS**：站点 `assets/css/main.css` 里在文件末尾追加规则即可；不想复制整份的话，可以在 `layouts/_partials/head.html` 覆盖版里多引一个 `<link rel="stylesheet" href="{{ "custom.css" | relURL }}">` 并把 `custom.css` 放 `static/css/custom.css`。
5. **改文案 / 加语言**：复制 `themes/hugo-theme-secnotes/i18n/zh-cn.toml` 到站点 `i18n/zh-cn.toml`，改对应 key 即可覆盖；加英文以外的语言时保持 key 与中英文文件一致。
6. **换短代码样式**：覆盖 `layouts/_shortcodes/notice.html` 或直接改站点 CSS 的 `.notice` 规则。
7. **换默认分享图**：替换站点 `static/images/og-default.png` 或把 `params.seo.defaultImage` 指向你的 1200×630 图片。

## 升级主题

| 安装方式 | 升级命令 |
| --- | --- |
| Git submodule | `git submodule update --remote themes/hugo-theme-secnotes` |
| 直接 clone | `cd themes/hugo-theme-secnotes && git pull` |
| ZIP | 重新下载并覆盖到 `themes/hugo-theme-secnotes/`（别覆盖站点自己的 `hugo.toml`） |
| Hugo Modules | `hugo mod get -u github.com/tanglx02/hugo-theme-secnotes` |

升级后建议跑一遍 `hugo server`，检查首页、文章页与搜索是否正常。从 v1.x 升到 v2.0.0 时请对照 [更新日志](#更新日志) 的 v2.0.0 条目调整 `hugo.toml`（`bannerImages` / `bannerInterval` 已移除，`cover_text` / `cover_style` 已废弃）。

## 浏览器兼容性

- 面向现代浏览器：Chrome / Edge / Firefox / Safari 的近两年版本（依赖 `<dialog>`、`:focus-visible`、CSS 自定义属性、`clamp()`、`color-mix()` —— 顶栏半透明背景带 `background: var(--surface)` 回退）。
- `backdrop-filter` 已同时写 `-webkit-` 前缀；`prefers-reduced-transparency: reduce` 时顶栏退化为不透明。
- IE 不支持。

## exampleSite 与本地开发

`exampleSite/` 是一个可运行的完整演示站（7 篇文章，其中 3 篇 `featured: true`，另有关于页、分类 / 标签索引、超长标题、缺统计字段、长链接、表格、代码块、`notice` 短代码、无目录文章）。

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

# 2) 真实 Hugo 构建（示例站，v0.172.3 与 v0.158.0 都应退出码 0）
hugo build --source exampleSite --themesDir ../.. --cleanDestinationDir --gc --minify \
  --destination ./_site --logLevel warn --printPathWarnings

# 3) 检查产物
ls _site/index.html _site/index.json _site/sitemap.xml _site/robots.txt _site/404.html _site/images/og-default.png
```

**v2.0.0 交付实测记录**

| 项目 | 结果 | 说明 |
| --- | --- | --- |
| 结构检查 `check_theme_structure.py .` | PASS：0 error / 0 warning | 新模板系统被正确识别；i18n keys 对齐 |
| Hugo 构建（v0.172.3） | PASS：退出码 0，无 WARN | `exampleSite`：`--gc --minify --printPathWarnings` |
| Hugo 构建（v0.158.0，最低声明版本） | PASS：退出码 0，无 WARN | 同上 |
| 全站 CSS 检查 | PASS | 无蓝紫 hex、无渐变、无 `background-clip:text`、无 `font-weight:500/300`、无 `#f7f7f7` / `#0d1117` 硬编码底 |
| 桌面 1440 / 平板 768 / 手机 375·390 截图 | PASS | 11 类页面 × 4 宽度无横向溢出；无 404 资源（站内） |
| 交互（Edge 无头 CDP 驱动真实 DOM 事件） | PASS | 130 项断言：主题切换持久化 + `aria-pressed`、`/` 开搜索（`isComposing` 不误触）、即时搜索 / 计数播报 / 无结果 / Esc 关闭焦点回 `#search-btn`、代码复制 `COPY→COPIED` + toast、标题锚点复制绝对 URL 且不滚动、移动目录展开 + scroll-spy、点赞 / 分享、阅读进度条、移动菜单外点关闭 |
| 键盘 | 已检查焦点样式与 Tab 顺序（静态 + 手动） | 未做读屏软件实测 |

> 说明：无头浏览器中 `navigator.clipboard` 需要用户手势 / 安全上下文，自动化脚本触发的点击可能走 `execCommand` 兜底；真实用户点击时优先走同步 `execCommand` 复制、失败再尝试 `navigator.clipboard`。头像等外链图片加载失败时，头像自动回退为单字（不破版）。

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

**Q：样式全丢 / 资源 404 / canonical 指向 localhost？**

`baseURL` 与实际访问地址不一致，或发布了 `hugo server` 的产物。正式构建请用 `hugo --cleanDestinationDir --gc --minify`，并核对 `baseURL`（子路径部署末尾的 `/repo/` 不能漏）。

**Q：搜索总是提示「搜索暂时不可用」？**

检查 `hugo.toml` 是否有：

```toml
[outputs]
  home = ["HTML", "RSS", "JSON"]
```

构建后确认 `public/index.json` 存在。浏览器控制台（F12 → Network）里看 `/index.json` 是否 200。

**Q：分类 / 标签索引页、侧栏分类目录、标签云不出现？**

缺少 `[taxonomies]` 配置或文章没有 `categories` / `tags`。确认 `hugo.toml` 包含：

```toml
[taxonomies]
  category = "categories"
  tag = "tags"
```

**Q：/categories/、/tags/、/about/ 的标题是英文 / 菜单「关于」点了没反应？**

缺少对应内容文件：新建 `content/categories/_index.md`（`title: "分类"`）、`content/tags/_index.md`（`title: "标签"`）、`content/about.md`（`title: "关于"`）。URL 为空的菜单项会被模板过滤。

**Q：首页「精选」怎么配？为什么「最新文章」少了几篇？**

在文章 Front Matter 写 `featured: true`（按日期倒序取前 3 篇渲染，1 / 2 篇自动降级列数，0 篇整块不渲染且后续区块序号自动顺延），首页「最新文章」会排除 featured 文章。**不要给超过 3 篇打 featured**，否则第 4 篇起会从首页最新里消失（`/posts/` 仍全量收录）。

**Q：列表的「封面」怎么变？**

文章有 `cover` 图片就用图片（灰度，hover 恢复彩色）；没有则按 `categories` 第一个分类归一输出分类母题黑白封面（网络安全 / Linux / 编程 / 网络运维 / 折腾 / 工具，其余走 GEN 兜底）。`cover_text` / `cover_style` 已废弃，不再有彩色渐变缩略图。

**Q：文章页右侧目录不显示？**

1. 文章没有 `h2` / `h3` 标题（目录只收 h2–h3）；
2. Front Matter 写了 `toc: false`；
3. `params.toc.enabled = false` 或 `params.toc.position = "none"`；
4. 视口宽度 ≤1023（此时桌面目录隐藏，标题区下方改为移动端折叠目录 `<details class="toc-m">`，`toc: false` / `position = "none"` 会同时关掉两套目录）。

目录想放左边就设 `params.toc.position = "left"`，想彻底不要就设 `"none"`。

**Q：标题后面的 `#` 是哪来的？**

`layouts/_markup/render-heading.html` 给 h2 / h3 加了锚点按钮（非 button，`<a class="h-anchor">`），点击复制本节的绝对链接并更新地址栏 hash，不滚动页面、不打断阅读；无 JS 时它仍是指向本节的普通锚点。标题文本本身已含 `<a>` 时不输出锚点，避免嵌套链接。

**Q：相关文章怎么来的？/posts/ 和分类页的筛选去哪了？**

相关文章用 Hugo 原生 `[related]`（categories 60 / tags 40 / 同年 10，threshold 40），排除当前文章与 `WordCount == 0` 的空正文，不足 3 篇用同 section 最近文章补齐，0 条不渲染。筛选 tab 只在 `/posts/` 渲染（`Kind == section`），term 页（`/categories/xx/`）不再放跨 taxonomy 的筛选。

**Q：空正文文章怎么显示？**

`WordCount == 0` 的文章（只有 Front Matter、没有正文）会在文章页显示中性提示「本文内容待补充」（`role="note"`），不显示阅读时长、不生成目录；列表摘要用「本文内容待补充（正文稍后整理）」，相关文章候选池会排除它；标签 / 上下篇 / 相关文章仍照常渲染。主题不会自动编造正文。

**Q：热门文章为什么不显示？**

`params.sidebar.hotPosts` 默认建议 `false`；即使设为 `true`，模板也会检查全站是否有任何 `views > 0`，没有数据时自动不渲染（避免与「最新文章」重复）。若希望显示，给文章写 `views:` 数字。

**Q：头像改了不生效 / 头像是裂图？**

1. `avatarImage` / `avatar` 要写在 **`[params.profile]` 下面**；
2. 值填图片直链或站内路径（`https://…/avatar.webp`、`/images/avatar.webp`），不是本地磁盘路径；
3. `avatarImage` 有值就优先用图片；加载失败时脚本会把图片换成 `avatar` 里的单字（不破版）。`avatar` 只放一个单字（如「墨」）；
4. 改完配置后 `hugo server` 会热重载，浏览器旧标签页按 `Ctrl+F5` 强刷一次。

**Q：`views`、`likes`、`comment_count` 会自动统计吗？**

不会。这是纯静态主题，没有后端；这三个数字来自你文章 Front Matter 的手写值，用于展示或「热门文章」排序（按 `views` 从高到低）。不填就整项省略，不会显示 0。

**Q：评论框能直接评论吗？**

不能。`params.comments.enabled = true` 只是显示一个 `role="note"` 的占位说明框（文案可配 `params.comments.note`），本主题不内置评论后端；需要评论请自行接入 Giscus / utterances 等第三方并覆盖 `layouts/page.html` 里 `#comments` 区块。

**Q：分享图怎么换？**

默认使用主题自带的 `static/images/og-default.png`（1200×630），由 `params.seo.defaultImage` 指定。文章有 `cover` 时优先用 `cover` 作为 `og:image`；没有就用默认图。`og:image:width/height` 固定 1200×630，`twitter:card = summary_large_image`。

**Q：中文标题的 URL 是一长串百分号编码？**

分类 / 标签的 term 名就是 URL 片段；文章请使用英文文件名（或设置 `slug`）来获得干净 URL。中文 term 的百分号编码是 Hugo 默认行为，旧链接可用 [旧链接与内容迁移](#旧链接与内容迁移) 的静态跳转页兜底。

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

**版本回归**：主题在 `v0.172.3` 与 `v0.158.0`（最低声明版本）下均实际执行过 `hugo build --source exampleSite --themesDir ../.. --gc --minify --printPathWarnings`，退出码 0。

## 更新日志

### v2.0.0（2026-12-21）

**视觉全面重构：SUMI.LOG / 墨线手帖**

- 新色彩系统：暖纸 `#F3F0E9` / 暖炭 `#121211`、墨分五色（ink → faint）、唯一彩色 `--seal` 朱印（印章 / 置顶 / 已赞，单屏 ≤ 3 处）；`html{color-scheme}` 双主题声明；删除旧 `:root` 蓝紫渐变、厚阴影与 16–20px 大圆角，保留旧变量名作别名层；圆角只用 `0 / 2px / 3px / 6px / 999px`。
- 首页 Banner 改为稳定单张内联 SVG「ONE TRACE」（方眼、半调点阵圆、刻度尺、`>_` 提示符、阶梯轨迹 + 一次回落、扫描弧），文案直接排纸上（无 scrim / 无白字 / 无 text-shadow），右上角 40×40 朱印；**移除 `params.home.bannerImages` 与 `bannerInterval` 多图轮播**（连同占位文案）。
- 新增 **INDEX 分类索引条**（6/3/2 列，gap 1px 造线），侧栏分类目录改为 Top5 + 「全部 N 类 →」；首页 ≤1023 出现标签云（与侧栏互斥）。
- 新增 **精选文章**（`featured: true`，最多 3 篇，无封面 3 列 + 列间 1px 竖线，1/2 篇降级，0 篇整块不渲染且区块序号顺延）；首页「最新文章」排除 featured。
- 新增 **分类黑白技术手册封面**（`layouts/_partials/cover.html` + `cat-meta.html`）：有 `cover` 图片用图（灰度，hover 恢复彩色），否则按分类输出母题 SVG（7 套）；删除 `.thumb c1–c5` 渐变缩略图与 `01/02` 数字占位，`cover_text` / `cover_style` 废弃。
- 文章列表行改为封面 + 正文网格：`h3` 标题唯一可聚焦链接（封面 `tabindex="-1" aria-hidden="true"`）、`@作者 · 日期 · N 分钟`、空摘要回退、置顶改为朱色方点 + 「置顶」、分类标记改为 mono `— 分类`。
- 文章页：可见面包屑（`首页 / 分类`）、`NO.xxx · 分类` 眉标、无重复作者/字数的元信息、含 `lastmod` 时显示「更新于」；作者行补 `role` 与阅读数；正文 `h2` 自动编号（counter）、引用块 2px 墨线、表格只留横线、行内代码墨色、提示块改线框；代码块 `.code-lang` 语言标签 + `.copy`（COPY / COPIED）；**新增移动端折叠目录 `<details class="toc-m">`**（≤1023 显示、桌面隐藏、`toc:false` 同关）与双目录共用 scroll-spy；**新增 h2/h3 标题锚点 `#` 复制**（`render-heading.html`，非 button，`isComposing` 不干扰）；**新增相关文章**（Hugo `[related]` + 同 section 补齐，排除空正文）；空正文文章显示 `role="note"` 提示。
- 列表 / 索引页重构：`/posts/` 才渲染下划线筛选 tab（按分类序号）；`/categories/` 两列 01–06 索引清单；`/tags/` 三/二/一列下划线标签清单（文章数倒序）；term 页紧凑行无封面 + 分页；分页改无底色文字式（`02 / 04` ↔ ≤640「第 2 / 4 页」，`aria-current`、禁用 `span[aria-disabled]`）。
- 搜索：文案改为「输入即搜索」；独立 `#searchCount` live region 播报计数；`/` 快捷键排除输入法组字；Esc 关闭后焦点回到搜索按钮；索引失败只显示短句 + `console.warn`；移动端弹层适配视口。主题按钮补 `aria-pressed`；移动菜单支持点击外部关闭；头像图片加载失败自动回退单字。
- SEO：`head.html` 按页型生成 title / description（空正文也有兜底）/ canonical；OG 完整 + `article:section` / `article:modified_time`；Twitter `summary_large_image`；新增 `layouts/_partials/jsonld.html`（首页 WebSite + Person；文章 BlogPosting + BreadcrumbList，`@graph`，不做 SearchAction）；新增 `layouts/robots.txt`；新增默认分享图 `static/images/og-default.png`（1200×630）；404 `noindex,follow`。
- Chroma 语法配色改为低饱和四色（朱 / 苔绿 / 赭黄 / 灰），删除 `#f7f7f7` / `#0d1117` 硬编码底、去掉注释斜体、`.err` 透明无底。
- 无障碍：装饰 SVG 全部 `aria-hidden`；`:focus-visible` 2px 描边；`--faint` 不再承载需读文本；`prefers-contrast: more` / `forced-colors` / `prefers-reduced-motion` / `prefers-reduced-transparency` 四档规则更新。
- i18n 新增 `featured`、`content_pending(_short/_note)`、`related_posts`、`copy_section_link`、`copy_short`、`copied_short`、`pagination_label`、`categories_summary`、`tags_summary`、`terms_sorted_by_date`、`search_count` / `searching` / `search_empty_for` / `search_unavailable` / `search_more`、`all_categories_link`、`all_tags_link`、`category_empty_short`、`about_me_link`、`breadcrumb(_home)`、`read_on`、`index_bar`、`uncategorized` 等，中英同步。
- 主题自带 `about.md`、`categories/_index.md`、`tags/_index.md` 说明与旧链接迁移指引（见 [旧链接与内容迁移](#旧链接与内容迁移)）；示例站 3 篇 `featured: true`。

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
- **统计与评论**：`views` / `likes` / `comment_count` 均为手写 Front Matter；评论只有占位框，没有评论后端。
- **目录**默认只收 `h2`–`h3`（取决于站点 `[markup.tableOfContents]` 配置）；≤1023 宽度桌面目录隐藏、改用正文前的折叠目录。
- **精选文章**按 `featured: true` 的日期倒序取前 3 篇；超过 3 篇时其余文章仍会被最新列表排除（请只给 3 篇打标记）。
- **相关文章**依赖 `[related]` 配置与文章的分类 / 标签 / 年份；同分类必入、共享标签入选，不足 3 篇用同 section 最近文章补齐。
- **主题切换**只在首次加载时读系统偏好；页面打开期间系统切换深浅色不会自动跟随（手动点击按钮不受影响）。
- **分类 / 标签 URL**：中文 term 会产生百分号编码的地址（Hugo 默认行为）；旧 URL 请用静态跳转页或服务器 301。
- **浏览器要求**：需要支持 `<dialog>` 的现代浏览器；`color-mix()` 仅用于顶栏半透明，有不支持时的纯色回退。
- **RSS / sitemap** 使用 Hugo 内置输出。

## 反馈与贡献

- 仓库：<https://github.com/tanglx02/hugo-theme-secnotes>
- 问题反馈：<https://github.com/tanglx02/hugo-theme-secnotes/issues>
- 欢迎 fork 后提交 PR；改动模板 / 样式后请附上 `exampleSite` 构建与截图。

## 许可证

[MIT](LICENSE) © 2026 tanglx02
