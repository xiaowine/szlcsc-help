# 立创商城优惠券助手

[![Deploy to GitHub Pages](https://github.com/xiaowine/szlcsc-help/actions/workflows/run.yml/badge.svg)](https://github.com/xiaowine/szlcsc-help/actions/workflows/run.yml)

帮助用户从立创商城领券中心快速筛选、了解优惠券信息的网站工具。

## 项目简介

立创商城的优惠券每月更新，品牌繁多且大多数用户并不熟悉。本工具自动抓取并过滤优惠券数据，按领取人数排序展示，方便用户快速找到高性价比的券。

## 筛选条件

- 排除新人专享优惠券
- 仅显示门槛与面额之差不超过 15 元的品牌优惠券

## 特点

- 自动筛选并按领取人数排序
- 分类浏览 + 关键词搜索
- 数据定期自动更新
- 移动端适配

## 自动更新

通过 GitHub Actions 驱动，构建产物自动部署到 GitHub Pages：

- 每月 1–7 号每天 9 点运行一次
- 每周二、周五各运行一次

## 在线访问

[szlcsc-help.xiaowine.cc](https://szlcsc-help.xiaowine.cc/)

## 用 AI 助手筛选优惠券

点击网站顶部的 **AI 帮选**，复制根据当前分类生成的问题，下载 [SKILL.md](skills/szlcsc-coupons/SKILL.md)，将两者一起发给能联网并处理完整 JSON 的 AI 助手。直接使用文件无需安装 Python 或 Node.js。想长期使用时，可在同一面板查看项目安装路径或复制安装命令。

> 按这个技能查立创商城的电容和电阻品牌券，排除学生券，最低实付不超过 1 元，按面额从高到低列出前 5 张，附上品牌链接和数据更新时间。

网站和技能共用[优惠券明细](https://szlcsc-help.xiaowine.cc/data/coupon_details.json)。明细提供北京时间 `updated_at`、总券数 `total` 和按领取人数降序排列的 `coupons`。每张券保留品牌、分类、活动、满减和领取人数，跨分类只计一次。同一品牌的不同券分别保留。

**已有接口使用者请注意**，`coupon_details.json` 的顶层结构已变更。原来按分类名读取数组的程序，请改为遍历 `coupons`，通过每张券的 `catalog_groups` 匹配分类。空数组表示暂未获取到该品牌的分类。

金额单位为元。最低实付按刚好达到门槛计算，运费券的最低商品实付为 `null`。技能只查询和比较优惠券，具体型号能否使用、领取资格及有效期以商城为准。

## 声明

本项目仅用于辅助选择优惠券，不涉及任何商业行为。数据来源于立创商城领券中心，如有侵权请联系删除。

## 网页预览

<details>
<summary>展开查看</summary>

![网页预览1](/pic/preview1.png)
![网页预览2](/pic/preview2.png)

</details>

## 项目统计

[![Star History Chart](https://api.star-history.com/svg?repos=xiaowine/szlcsc-help&type=Timeline)](https://star-history.com/#xiaowine/szlcsc-help&Timeline)
