---
title: "边界样本：这是一个非常非常长的文章标题，用来测试在窄屏、长标题、中英文混排 Mixed English and 数字 2026 的情况下布局是否仍然稳定不溢出"
date: 2025-08-05T16:20:00+08:00
draft: false
description: "这一篇没有填写 views / likes / comment_count，用来验证统计行在缺少数据时会整行省略而不是显示 0；同时包含长标题、长链接、表格与多级标题。"
author: "陈默"
categories: ["随笔"]
tags: ["边界测试", "复盘"]
cover_text: "LONG"
cover_style: "c2"
---

这一篇是给主题做边界测试用的：标题特别长、没有手动填写统计数字、正文里有长链接与表格。

## 长链接与长单词

下面这个地址故意写得很长，用来验证正文不会把页面撑出横向滚动条：

<https://example.com/very/long/path/segment/that/keeps/going/and/going/without/any/spaces/so/that/we/can/check/overflow-handling-in-the-prose-layout-2026>

再放一个超长的行内代码：`this-is-a-very-long-inline-code-token-that-should-wrap-or-scroll-instead-of-breaking-the-layout-of-the-article-card`

## 一个普通的表格

| 字段 | 说明 | 备注 |
| ---- | ---- | ---- |
| title | 文章标题 | 必填 |
| date | 发布时间 | 建议必填 |
| description | 列表摘要 | 可选，缺省取正文前若干字 |

### 一个三级标题

多级标题会出现在右侧目录里，验证嵌套目录的缩进与滚动高亮。

### 另一个三级标题

用来观察目录当前项样式切换是否正常。

## 缺少可选字段

这篇文章没有写 `views` / `likes` / `comment_count`，所以列表项底部左侧的统计会整行省略，右侧的分类徽章仍然保留。
