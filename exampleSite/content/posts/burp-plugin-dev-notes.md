---
title: "Burp 插件开发手记：把重复劳动交给脚本"
date: 2025-10-21T21:30:00+08:00
draft: false
description: "写了三个周末的小插件，帮我把每次测试重复的三件事变成一次点击。"
author: "陈默"
categories: ["效率工具"]
tags: ["工具", "Burp", "脚本"]
views: 412
likes: 7
comment_count: 5
cover_text: "{ }"
cover_style: "c3"
---

渗透测试里最耗时间的往往不是漏洞本身，而是「复制请求、改参数、看回包」这三步的无限循环。于是我用三个周末写了个 Burp 小插件。

## 它到底做了哪三件事

1. 把选中的请求自动存进当前项目笔记
2. 批量替换某个参数并重放
3. 把回包里的关键词标红，省得一行行找

## 一个最小的 Java 入口

```java
public class AutoReplay implements BurpExtension {
    @Override
    public void initialize(MontoyaApi api) {
        api.extension().setName("AutoReplay");
        api.userInterface().registerContextMenuItemsProvider(new MenuItems(api));
    }
}
```

## 踩过的坑

{{< notice type="info" title="笔记" >}}
Burp 新版 Montoya API 和旧的 Extender API 写法差别不小，照着旧教程抄经常会编译不过。
{{< /notice >}}

- 线程里不要直接改 Swing 组件，用 `SwingUtilities.invokeLater`
- 大回包不要整个打印到日志，内存会涨得很快
- 给每个请求加唯一 ID，回包对不上号的时候你会感谢自己

## 值不值得写

如果一件事你一天要重复 20 次，就值得花一个下午把它自动化。
