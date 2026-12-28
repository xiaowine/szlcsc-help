# 立创商城优惠券助手

[![GitHub Pages 部署状态](https://github.com/xiaowine/szlcsc-help/actions/workflows/run.yml/badge.svg)](https://github.com/xiaowine/szlcsc-help/actions/workflows/run.yml) [![Apache 2.0](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)

买元器件时，先按品类找有券的品牌，再按预算比较满减。你可以直接在网页上查，也可以让 AI 帮你跨分类筛选。

**[打开优惠券助手](https://szlcsc-help.xiaowine.cc/)** · [试查贴片电容](https://szlcsc-help.xiaowine.cc/?category=贴片电容%28MLCC%29) · [AI 帮选](#ai-帮选) · [公开数据](#公开数据) · [本地开发](#本地开发)

## 网页查券

1. **找分类。** 输入「电容」「MCU」等关键词，选择你需要的器件分类。分类可以按名称、品牌数或领取数排序。
2. **比满减。** 分类里的券按领取人数从高到低排列。同一品牌可能有多张券，留意门槛、面额和学生认证等限制。
3. **去商城核实。** 点击优惠券打开品牌商品页，在立创商城领券中心领取。分类只表示品牌经营范围，具体型号能否用券以结算页为准。

**怎么看「最低实付」？** 以满 16 元减 15 元的商品券为例，符合条件的商品刚好满 16 元时，最低实付 1 元。如果买了 20 元，用券后应付 5 元，另计运费。运费券只能抵扣运费。

![搜索电容后查看贴片电容分类下各品牌的优惠券、满减门槛和领取人数](pic/preview1.png)

## AI 帮选

在网页顶部点击 **AI 帮选**，可以复制根据当前分类生成的问题。也可以直接告诉助手你想买什么、预算多少、需要排除哪些券。

> 帮我找立创商城电容或电阻的品牌券，排除学生券，最低实付不超过 1 元。按面额从高到低列出前 5 张，附上品牌链接和数据更新时间。

### 安装到 AI 助手

如果已安装 Node.js 和 `npx`，在项目目录运行以下命令，按提示选择助手和安装范围。

```sh
npx skills add xiaowine/szlcsc-help --skill szlcsc-coupons
```

安装后打开新会话，让助手使用 `szlcsc-coupons` 查券。技能通过公开数据比较优惠，无需提供商城账号，也不会代领或下单。

### 免安装试用

在 **AI 帮选 → 下载文件** 中下载 [SKILL.md](skills/szlcsc-coupons/SKILL.md)，把文件和问题一起发给能联网并处理完整 JSON 的 AI 助手。技能本身只有 Markdown 说明，无需安装 Python 或 Node.js。

<details>
<summary>查看手机端 AI 帮选界面</summary>

<img src="pic/preview2.png" width="320" alt="手机端 AI 帮选面板，可复制查券问题、安装命令或下载技能文件">

</details>

## 收录范围与更新

数据来自立创商城领券中心。本站收录券名含「品牌」、用券门槛与面额之差不超过 15 元的券，排除新人专享券和 PLUS 分组。部分券有学生认证等资格要求。

[GitHub Actions](.github/workflows/run.yml) 按北京时间在每月 1–7 日的 09:18 和每周二、周五的 09:28 启动同步，再将网站和数据发布到 GitHub Pages。页面底部显示最近一次同步时间。领取人数反映热度，剩余名额、有效期及叠加规则请以商城为准。

## 公开数据

以下文件可直接通过 HTTP GET 读取，无需登录。

| 文件 | 内容 |
| --- | --- |
| [coupon_details.json](https://szlcsc-help.xiaowine.cc/data/coupon_details.json) | 网站和 Skill 共用的完整明细。每张券只出现一次，同品牌的不同券分别保留。 |
| [simple_coupon_details.json](https://szlcsc-help.xiaowine.cc/data/simple_coupon_details.json) | 以品牌 ID 为键的简表，每个品牌仅保留领取人数最多的一张券。 |
| [run_time.txt](https://szlcsc-help.xiaowine.cc/data/run_time.txt) | 最近一次同步时间，采用北京时间。 |

### 明细格式

`coupon_details.json` 顶层包含更新时间 `updated_at`、券数 `total` 和按领取人数降序排列的 `coupons` 数组。金额单位为元。

| 券字段 | 含义 |
| --- | --- |
| `brand_id`、`brand_name` | 品牌 ID 和名称 |
| `coupon_name`、`activity_name` | 券名与所属活动，可用于识别券种和资格限制 |
| `min_order_amount`、`coupon_amount` | 用券门槛和面额 |
| `min_order_after_discount` | 刚好达到门槛时的商品实付，运费券为 `null` |
| `receive_customer_num` | 已领取人数 |
| `catalog_groups` | 品牌关联的分类列表，空数组表示未获取到分类 |

> **旧版接口迁移**　原先使用 `data[分类名]` 取券的程序，请改为从 `data.coupons` 中筛选 `catalog_groups` 包含该分类的记录。跨分类统计时直接按券计数，统计品牌数时按 `brand_id` 去重。

## 本地开发

以下命令在仓库根目录运行，使用与部署流程一致的 Node.js 24 和 pnpm 9。优惠券数据在构建时生成，首次启动前需要准备明细文件。

```sh
pnpm install --frozen-lockfile
curl -fL https://szlcsc-help.xiaowine.cc/data/coupon_details.json -o data/coupon_details.json
pnpm dev
```

只开发前端时，下载已发布的明细即可。需要重新同步商城数据时，运行 `pnpm run fetch`，它会生成上表中的三个文件。

### 构建与预览

```sh
pnpm build
pnpm preview
```

静态站点输出到 `dist/`。自行部署时，在构建前将 `SITE_URL` 设为站点根地址并运行 `pnpm run sitemap`，生成对应的 `sitemap.xml` 和 `robots.txt`。

## 声明与许可

本项目仅用于辅助选券，不涉及商业行为。如有数据或版权问题，请通过 [Issues](https://github.com/xiaowine/szlcsc-help/issues) 联系处理。项目代码采用 [Apache License 2.0](LICENSE)。

<details>
<summary>Star 历史</summary>

[![Star 历史](https://api.star-history.com/svg?repos=xiaowine/szlcsc-help&type=Timeline)](https://star-history.com/#xiaowine/szlcsc-help&Timeline)

</details>
