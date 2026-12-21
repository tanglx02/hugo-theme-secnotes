---
title: "从零搭建自己的 CTF 靶场：环境隔离与快照管理"
date: 2025-11-02T10:00:00+08:00
draft: false
description: "虚拟机、快照、网络隔离，一套能反复推倒重来的练习环境。"
author: "陈默"
categories: ["工具分享"]
tags: ["CTF", "靶场", "虚拟机"]
views: 268
likes: 9
comment_count: 3
cover_text: "LAB"
cover_style: "c2"
featured: true
---

练习环境最重要的不是「搭起来」，而是「随时能推倒重来」。这篇记录我用一台闲置小主机搭 CTF 靶场的几个关键决定。

## 为什么不用云主机

靶场里会跑很多来路不明的镜像，放在自己家里的小主机上，心理负担小得多；另外断网也能用，不依赖任何账号。

## 网络隔离

我给靶场单独划了一个网段，只允许宿主机访问，默认禁止靶场机器访问外网：

```bash
# 新建隔离网络
docker network create --subnet 172.20.0.0/24 --internal lab-net
# 只给宿主机开一个入口
docker run -d --name web-01 --network lab-net --ip 172.20.0.2 vulhub/tomcat:8.0
```

## 快照策略

- 每台机器装完基础环境先打一个 **base** 快照
- 每次实验前再打一个 **exp-日期** 快照
- 实验结束直接回滚到 base，比手工卸载干净得多

> 把环境做成一次性用品，才敢放心地折腾。

## 清单

1. 宿主机装好虚拟化与容器运行时
2. 打通内网 DNS，给每台机器起好记的名字
3. 准备一份初始化脚本，负责换源与装常用工具
