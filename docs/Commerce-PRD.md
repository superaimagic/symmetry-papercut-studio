# Symmetry Papercut Studio 商业化方案 PRD
> 基于 Creem.io 的全球支付与订阅商业化落地

---

## 1. 执行摘要

我们正在为 Symmetry Papercut Studio 的手工爱好者、美术教育者和海外 Papercraft 用户构建 **基于 Creem.io 的 Freemium + 订阅商业化体系**，以解决当前产品完全免费、无法变现、且跨境支付合规复杂的问题。通过接入 Creem.io 的 Merchant of Record（MoR）模式，我们将一次性完成全球支付、税务合规、订阅管理、许可证发放四件大事，让项目在 4-6 周内具备营收能力，目标 12 个月内实现 MRR $2,000+，付费转化率 5%+。

---

## 2. 问题陈述

### 谁有这个问题？

- **项目方（我们）**：v1.5 已上线 3 周，功能稳定但完全免费，无法覆盖 AI API 成本（约 ¥1,000/月），更无法支撑持续迭代
- **国内付费用户**：想用进阶功能（无水印导出、无限 AI 生成）但无处付费
- **海外付费用户**：想购买 Pro 订阅但无支付通道，且对中国卖家的跨境税务合规有顾虑
- **内容创作者（Etsy 卖家等）**：需要合法商用授权 + 发票，当前产品无法提供

### 问题是什么？

当前 Symmetry Papercut Studio 处于"产品就绪但商业化缺失"状态：
1. 无支付通道：用户无法付费解锁高级功能
2. 无订阅管理：无法处理月付/年付/续费/退订
3. 无税务合规：跨境销售涉及 100+ 国家的 VAT/Sales Tax，自建成本极高
4. 无许可证体系：无法发放商用授权 License Key
5. 无分销渠道：无法通过联盟营销获客

### 为什么令人痛苦？

- **项目可持续性风险**：AI API 成本无收入对冲，长期亏损无法维护
- **用户流失风险**：重度用户有付费意愿但无处付费，可能流失到竞品
- **合规风险**：若自行接入 Stripe，需独自处理全球税务申报，违规风险高
- **机会成本**：海外用户付费意愿强（$9.99/月可接受），但无通道等于放弃收入

### 证据

- **Creem.io 官方数据**：MoR 模式覆盖 100+ 国家税务，3.9% + 40¢ 固定费率，比 Paddle（5% + $0.5）节省 40% 成本
- **行业基准**：SaaS 产品 Freemium 转化率行业基准 2-5%（Product Hunt 类工具）
- **用户反馈（预判）**：基于 v1.5 周报的"功能迭代停滞"问题，商业化是破局关键
- **竞品对比**：Canva/Cricut 均有付费层，我们当前完全免费属于错位

---

## 3. 目标用户与 Personas

### 主要 Persona：海外 Pro 用户 Alex

- **角色**：Papercraft 爱好者，Etsy 卖家，30 岁
- **国家**：美国/欧洲
- **技术精通度**：中等（会用 Stripe 付款，熟悉 SaaS 订阅）
- **目标**：用 AI 生成独特剪纸设计用于商品销售
- **痛点**：需要商用授权 + 无水印 SVG + 无限 AI 生成
- **付费意愿**：$9.99/月 或 $79.99/年（可接受）
- **支付偏好**：信用卡 / Apple Pay / Google Pay

### 次要 Persona：国内深度用户 小美

- **角色**：小红书手工博主，28 岁
- **目标**：批量生成剪纸内容用于社交媒体运营
- **痛点**：免费额度（3 次/日）不够用，需要无限 AI 生成
- **付费意愿**：¥29/月（对国际定价敏感）
- **支付偏好**：微信支付 / 支付宝（Creem 不支持，需补充方案）

### 第三 Persona：企业/教育用户 王老师

- **角色**：中小学美术教师，40 岁
- **目标**：课堂使用，需要多席位 + 商用授权
- **付费意愿**：学校采购，¥199/年 或 $79/年
- **需求**：发票、合同、License Key 用于学校资产管理

---

## 4. 战略上下文

### 商业目标

- **OKR Q3 2026**：完成 Creem.io 接入，上线 Pro 订阅，目标 MRR $500
- **OKR Q4 2026**：MRR $2,000，付费用户 200+，Product Hunt 发布后转化率 5%+
- **OKR Q1 2027**：企业合作启动，年合同金额 ¥50,000+

### 市场机会

- **TAM**：全球 Papercraft 爱好者 ~5000 万
- **SAM**：使用数字设计工具的 Papercraft 用户 ~500 万
- **SOM**：可触达的中国剪纸兴趣用户 50 万（国内 30 万 + 海外 20 万）
- **付费转化基准**：Freemium SaaS 行业 2-5%，目标 5%

### 竞争格局

| 竞品 | 支付方案 | 我们的优势 |
|:---|:---|:---|
| Canva | Stripe 自建 | 我们专注剪纸垂直，Creem MoR 免税务负担 |
| Cricut Design Space | 自建订阅 | 我们免费层更慷慨，AI 生成是差异点 |
| Etsy SVG 卖家 | Etsy 手续费 6.5% | 我们是工具不是市场，用户拥有版权 |

### 为什么是现在？

- v1.5 已稳定运行，功能基础足够支撑付费层
- v2.0 玩法矩阵需要资金支撑迭代（AI API 成本随用户增长）
- 2026 Q3 是 Product Hunt 发布窗口，必须在此之前完成付费
- Creem.io 当前费率优惠（3.9% + 40¢），早接入早受益

---

## 5. 解决方案概述

### 5.1 核心方案：Creem.io MoR 全托管

我们将接入 **Creem.io 作为唯一的 Merchant of Record**，由其处理全球支付、税务合规、订阅管理、许可证发放，我们只负责产品端的付费墙、Webhook 接收、用户权益开通。

**工作原理**：
1. 用户在 Symmetry Papercut Studio 点击"升级 Pro"
2. 前端调用 Cloudflare Function 创建 Creem Checkout Session
3. 跳转到 Creem 托管支付页（支持信用卡/Apple Pay/Google Pay）
4. 支付成功后 Creem 通过 Webhook 通知我们的 Function
5. Function 验证签名后，将用户权益写入 Cloudflare KV
6. 用户刷新页面，前端读取 KV 中的权益状态，解锁 Pro 功能

**关键能力**（Creem.io 提供）：
- ✅ 全球支付（100+ 国家，卡/钱包/SEPA）
- ✅ MoR 税务合规（VAT/Sales Tax 自动申报）
- ✅ 订阅管理（续费/退订/升降级/Dunning 催款）
- ✅ 客户自助门户（用户自行管理订阅）
- ✅ License Key 发放（用于商用授权证明）
- ✅ Revenue Splits（未来可用于联盟分销）
- ✅ TypeScript SDK + Webhook + REST API

### 5.2 产品分层设计

| 层级 | 国内定价 | 国际定价 | 核心权益 |
|:---|:---|:---|:---|
| **Free** | ¥0 | $0 | 3 次 AI 生成/日、百科浏览、带水印 SVG 导出 |
| **Pro 月付** | ¥29/月 | $9.99/月 | 无限 AI 生成、无水印导出、所有对称模式、商用授权 |
| **Pro 年付** | ¥199/年（省 43%） | $79.99/年（省 33%） | Pro 月付全部权益 + 优先队列 |
| **Team 年付** | ¥599/年 | $199/年 | Pro 全部 + 5 席位 + 团队管理 |
| **Enterprise** | 议价 | 议价 | 批量 API、白标、定制百科、合同发票 |

### 5.3 国内支付补充方案

Creem.io 不支持微信/支付宝，国内用户付费需补充方案：

**方案 A（推荐，短期）**：国内用户通过 Creem 信用卡通道付费（汇率自动转换）
- 优点：一套代码全球统一
- 缺点：国内信用卡用户占比低，转化率受影响

**方案 B（中期，v2.1）**：接入微信/支付宝（通过 Lemon Squeezy 或自建）
- 优点：覆盖国内主流支付
- 缺点：需单独处理税务、双套代码

**方案 C（长期）**：国内版部署到国内云 + 微信支付，国际版用 Creem
- 优点：体验最佳
- 缺点：运维成本翻倍

**本 PRD 决策**：v2.0 先用方案 A，v2.1 评估方案 B。

---

## 6. 成功指标

### 主要指标

**MRR（月经常性收入）**
- 当前：$0
- 目标：$500（Q3 末）→ $2,000（Q4 末）
- 测量：Creem Dashboard + 自建 Analytics

### 次要指标

- **付费转化率**：免费用户 → 付费用户，目标 5%（行业基准 2-5%）
- **Pro 用户 ARPU**：目标 $8/月（混合月付年付）
- **年付占比**：目标 40%（年付 LTV 更高）
- **流失率**：月流失率 < 8%（SaaS 健康线 < 5%）
- **Dunning 恢复率**：Creem Smart Dunning 目标恢复 30% 失败付款

### 防护指标

- **免费用户体验**：免费层功能不缩水（3 次/日 AI 生成保持）
- **支付流程转化率**：Checkout → Payment 成功率 > 85%
- **Webhook 可靠性**：Webhook 接收成功率 > 99%
- **核心产品性能**：付费墙不影响首页加载（< 3 秒）

---

## 7. 用户故事与需求

### Epic 假设

我们相信为 Symmetry Papercut Studio 接入 Creem.io MoR 支付并推出 Pro 订阅层，将在 6 个月内实现 MRR $2,000，因为 v1.5 已积累稳定用户基础且海外 Papercraft 用户付费意愿强，当前唯一缺失的是支付通道。

### Epic 1：Creem.io 接入基础（P0）

**故事 1.1：Creem 账户与产品配置**
作为项目所有者，我希望在 Creem 平台创建 4 个产品（Pro 月付/年付、Team 年付、Enterprise），以便用户可以选择不同层级。

验收标准：
- [ ] 注册 Creem.io 账户并完成 KYC
- [ ] 创建 4 个 Product：`pro_monthly`, `pro_yearly`, `team_yearly`, `enterprise`
- [ ] 配置定价：$9.99、$79.99、$199、议价
- [ ] 配置 Success URL：`https://symmetry-papercut.pages.dev/success`
- [ ] 配置 Cancel URL：`https://symmetry-papercut.pages.dev/pricing`
- [ ] 获取 API Key（sk_live_...）存入 Cloudflare 环境变量 `CREEM_API_KEY`
- [ ] 获取 Webhook Secret 存入 `CREEM_WEBHOOK_SECRET`

**故事 1.2：Checkout Session 创建 API**
作为前端，我希望调用后端 API 创建 Creem Checkout Session，以便将用户跳转到支付页。

验收标准：
- [ ] 新建 Cloudflare Function `functions/api/create-checkout.ts`
- [ ] 接收 POST `{ productId, customerEmail? }`
- [ ] 调用 Creem SDK `creem.checkout.create({ product_id, success_url, customer_email })`
- [ ] 返回 `{ checkoutUrl, sessionId }`
- [ ] 错误时返回 400 + 错误信息
- [ ] 限流：同一 IP 每分钟最多 10 次（防滥用）

**故事 1.3：Webhook 接收与签名验证**
作为系统，我希望接收 Creem Webhook 并验证签名，以便安全地开通用户权益。

验收标准：
- [ ] 新建 Cloudflare Function `functions/api/creem-webhook.ts`
- [ ] 支持 `checkout.completed`、`subscription.created`、`subscription.renewed`、`subscription.canceled`、`payment.received`、`license.activated` 事件
- [ ] 使用 Creem Webhook Secret 验证签名（HMAC-SHA256）
- [ ] 签名失败返回 401
- [ ] 签名成功返回 200 并处理事件
- [ ] 事件处理幂等（同一 event_id 不重复处理）

### Epic 2：用户权益系统（P0）

**故事 2.1：用户身份识别**
作为系统，我希望识别付费用户身份，以便为其开通 Pro 权益。

验收标准：
- [ ] 用户首次访问时生成匿名 `userId`（UUID），存入 localStorage
- [ ] Checkout 创建时将 `userId` 作为 metadata 传给 Creem
- [ ] Webhook 接收时从 metadata 提取 `userId`
- [ ] 将 `userId` → Pro 权益映射写入 Cloudflare KV
- [ ] KV Key：`user:${userId}`，Value：`{ plan, expireAt, licenseKey }`
- [ ] TTL：按订阅周期设置（月付 35 天，年付 370 天）

**故事 2.2：权益查询 API**
作为前端，我希望查询当前用户权益状态，以便决定是否显示 Pro 功能。

验收标准：
- [ ] 新建 Function `functions/api/user-entitlement.ts`
- [ ] 接收 GET `{ userId }`
- [ ] 从 KV 读取权益，返回 `{ isPro, plan, expireAt }`
- [ ] 无权益时返回 `{ isPro: false }`
- [ ] 响应时间 < 100ms

**故事 2.3：前端权益状态管理**
作为前端，我希望根据用户权益状态动态显示/隐藏 Pro 功能。

验收标准：
- [ ] App.tsx 启动时调用 `/api/user-entitlement`
- [ ] Zustand store 管理 `isPro` 状态
- [ ] Pro 功能：无水印导出、无限 AI 生成、所有对称模式
- [ ] 非 Pro 用户触发 Pro 功能时显示升级弹窗
- [ ] 升级弹窗包含"升级 Pro"按钮 → 调用 create-checkout

### Epic 3：付费墙 UI（P0）

**故事 3.1：定价页面**
作为用户，我希望看到一个清晰的定价页面，了解不同层级的功能差异。

验收标准：
- [ ] 新增路由 `/pricing`
- [ ] 3 列卡片：Free、Pro（推荐）、Team
- [ ] Pro 卡片高亮"推荐"
- [ ] 功能对比表（AI 生成次数、导出水印、商用授权、席位）
- [ ] "升级 Pro"按钮调用 create-checkout API
- [ ] 移动端响应式：3 列 → 1 列堆叠

**故事 3.2：升级弹窗**
作为非 Pro 用户，我希望在触发 Pro 功能时看到升级提示。

验收标准：
- [ ] 触发条件：非 Pro 用户点击"无水印导出"或第 4 次 AI 生成
- [ ] 弹窗内容：Pro 功能介绍 + 定价 + "立即升级"按钮
- [ ] "立即升级"调用 create-checkout
- [ ] 可关闭（X 按钮）
- [ ] 同一会话最多显示 1 次（避免打扰）

**故事 3.3：支付成功页**
作为用户，我希望支付成功后看到确认页面并自动解锁功能。

验收标准：
- [ ] 新增路由 `/success`
- [ ] 显示"支付成功！Pro 已开通"
- [ ] 3 秒后自动跳转回首页
- [ ] 首页权益状态刷新为 Pro
- [ ] 显示 License Key（用于商用授权证明）

### Epic 4：订阅管理（P1）

**故事 4.1：用户订阅管理入口**
作为 Pro 用户，我希望管理自己的订阅（查看、退订、更换支付方式）。

验收标准：
- [ ] 新增路由 `/account`
- [ ] 显示当前订阅状态：Plan、下次扣款日、License Key
- [ ] "管理订阅"按钮跳转 Creem 客户自助门户
- [ ] "查看发票"按钮跳转 Creem 发票列表
- [ ] 退订后立即降级为 Free（当期有效期内仍可用 Pro）

**故事 4.2：订阅续费通知**
作为 Pro 用户，我希望在续费前收到邮件通知。

验收标准：
- [ ] Creem 自动发送续费预告邮件（默认 3 天前）
- [ ] 邮件包含"管理订阅"链接
- [ ] 续费成功后发送收据邮件

### Epic 5：商用授权与 License Key（P1）

**故事 5.1：License Key 发放**
作为 Pro 用户，我希望获得 License Key 作为商用授权证明。

验收标准：
- [ ] 支付成功后 Creem 自动生成 License Key（格式：`SPS-XXXX-XXXX-XXXX`）
- [ ] License Key 通过 Webhook 接收并写入 KV
- [ ] 用户在 `/account` 页面可查看 License Key
- [ ] License Key 关联用户邮箱和订阅周期

**故事 5.2：商用授权说明**
作为用户，我希望了解 Pro 订阅的商用授权范围。

验收标准：
- [ ] `/pricing` 页面底部添加"商用授权说明"
- [ ] 说明：Pro 用户生成的 SVG 可用于个人和商业项目
- [ ] 说明：不可转售原始 SVG 文件
- [ ] 说明：Etsy 等平台销售实物剪纸需标注"Designed with Symmetry Papercut Studio"

---

## 8. 范围外

### v2.0 商业化不包括

- **微信/支付宝接入**：国内用户需用信用卡通过 Creem 付费，v2.1 再评估
- **企业版合同流程**：Enterprise 仅留"联系销售"入口，不做自助开通
- **联盟分销计划**：Creem 支持 Affiliate，但 v2.0 先聚焦直接付费
- **Revenue Splits**：暂无分账需求（单人项目）
- **Storefront 店面**：使用 Creem 托管支付页即可，不自建店面
- **按量计费**：v2.0 仅订阅制，不做 AI 调用次数计费
- **礼品卡/兑换码**：Creem 支持但非核心，v2.1 再考虑

### 将来考虑

- 国内支付通道（v2.1）
- 联盟营销计划（v2.2）
- 按量计费 API（v3.0，面向企业）
- Cricut/Silhouette 兼容格式付费导出

---

## 9. 依赖与风险

### 技术依赖

| 依赖项 | 描述 | 状态 |
|:---|:---|:---|
| Creem.io 账户 | 完成注册 + KYC | 待执行 |
| Creem TypeScript SDK | `@creem/sdk` npm 包 | 待安装 |
| Cloudflare KV | 存储用户权益 | 需开通 |
| Cloudflare Functions | Webhook 接收 + Checkout 创建 | v1.0 已有 |
| Creem Webhook Secret | 签名验证 | 配置后获取 |

### 外部依赖

| 依赖项 | 描述 | 风险 |
|:---|:---|:---|
| Creem MoR 资质 | 代理全球税务 | 低（官方已支持 100+ 国家） |
| Creem 支付通道 | 信用卡/Apple Pay/Google Pay | 低（主流通道均支持） |
| Creem SDK 稳定性 | TypeScript SDK 可用性 | 低（官方维护） |

### 风险与缓解

| 风险 | 概率 | 影响 | 缓解措施 |
|:---|:---|:---|:---|
| 国内用户无信用卡无法付费 | 高 | 中 | v2.1 接入微信支付；短期通过文案引导 |
| Creem 费率上调 | 低 | 中 | 合同锁定费率；备用方案 Lemon Squeezy |
| Webhook 延迟导致权益开通慢 | 中 | 中 | 前端轮询权益 API（最多 30 秒） |
| 用户订阅后立即退订薅羊毛 | 中 | 低 | 退订当期可用，下期失效；Creem 自动处理 |
| Pro 权益被滥用（共享账号） | 低 | 低 | userId 绑定浏览器，后期加设备限制 |
| 跨境税务合规变化 | 低 | 高 | MoR 模式由 Creem 承担，我们免责 |

---

## 10. 未解决的问题

1. **国内用户付费通道**：是否在 v2.1 接入微信支付？还是坚持全球统一 Creem？
   - 建议：v2.0 先上 Creem，观察国内付费转化率，<2% 则 v2.1 接微信

2. **Enterprise 定价**：议价模式具体如何定？
   - 建议：起步 ¥3,000/年（5 席位），¥10,000/年（20 席位+定制）

3. **免费层 AI 生成次数**：3 次/日是否合适？
   - 建议：3 次/日，可参考 v2.0 上线后数据调整

4. **年付优惠力度**：33% off 是否足够吸引？
   - 建议：Q3 末做促销，限时 50% off 年付

5. **是否提供团队席位管理**：Team 版是否支持邀请成员？
   - 建议：v2.0 仅 License Key 共享，v2.1 做团队管理 UI

6. **退款政策**：是否提供 7 天无理由退款？
   - 建议：提供 7 天退款（Creem 支持），降低付费门槛

---

## 11. 业务流程图

### 11.1 支付流程时序图

```mermaid
sequenceDiagram
    actor User as 用户
    participant UI as React 前端
    participant CF as Cloudflare Functions
    participant KV as Cloudflare KV
    participant Creem as Creem.io (MoR)
    participant Tax as 全球税务系统
    
    User->>UI: 点击"升级 Pro"
    UI->>UI: 读取 localStorage userId
    UI->>CF: POST /api/create-checkout<br/>{ productId, userId }
    CF->>Creem: creem.checkout.create<br/>{ product_id, metadata: { userId } }
    Creem-->>CF: { checkout_url, session_id }
    CF-->>UI: { checkoutUrl }
    UI->>UI: 跳转 checkoutUrl
    
    User->>Creem: 输入支付信息<br/>(卡/Apple Pay/Google Pay)
    Creem->>Tax: 自动计算 VAT/Sales Tax
    Tax-->>Creem: 税额
    Creem->>Creem: 扣款 + 记录交易
    Creem->>CF: POST /api/creem-webhook<br/>(checkout.completed, 签名)
    CF->>CF: 验证 HMAC-SHA256 签名
    CF->>CF: 解析 event.metadata.userId
    CF->>KV: 写入 user:${userId}<br/>{ plan: pro, expireAt, licenseKey }
    CF-->>Creem: 200 OK
    
    Creem->>User: 显示支付成功页
    User->>UI: 跳转回 /success
    UI->>CF: GET /api/user-entitlement?userId
    CF->>KV: 读取 user:${userId}
    KV-->>CF: { isPro: true, plan: pro }
    CF-->>UI: { isPro: true }
    UI->>UI: 解锁 Pro 功能
    UI-->>User: 显示"Pro 已开通"
```

### 11.2 订阅生命周期状态图

```mermaid
stateDiagram-v2
    [*] --> Free: 用户访问
    
    state Free {
        [*] --> FreeActive
        FreeActive --> FreeActive: 3 次/日 AI 生成
        FreeActive --> FreeActive: 带水印导出
    }
    
    Free --> Pro: 支付成功<br/>(checkout.completed)
    
    state Pro {
        [*] --> ProActive
        ProActive --> ProActive: 无限 AI 生成
        ProActive --> ProActive: 无水印导出
        ProActive --> PastDue: 扣款失败
        PastDue --> ProActive: Smart Dunning 恢复
        PastDue --> Canceled: 重试耗尽
        ProActive --> Canceled: 用户主动退订
    }
    
    Pro --> Free: subscription.canceled<br/>且当期过期
    
    note right of Pro: Pro 状态由 Creem Webhook<br/>驱动 KV 更新
    note right of Free: 免费层永久可用<br/>无需付费
```

### 11.3 Webhook 处理流程图

```mermaid
flowchart TD
    A[Creem 发送 Webhook] --> B[Cloudflare Function 接收]
    B --> C{验证签名<br/>HMAC-SHA256}
    C -->|失败| C1[返回 401]
    C -->|成功| D[解析 event_type]
    
    D --> E{event_type?}
    E -->|checkout.completed| F1[提取 userId from metadata]
    E -->|subscription.renewed| F2[更新 expireAt]
    E -->|subscription.canceled| F3[标记 cancelAt]
    E -->|payment.received| F4[记录交易]
    E -->|license.activated| F5[保存 licenseKey]
    
    F1 --> G1[写入 KV:<br/>user:userId = {isPro:true}]
    F2 --> G2[更新 KV expireAt]
    F3 --> G3[更新 KV cancelAt]
    F4 --> G4[记录到 KV:<br/>tx:txId]
    F5 --> G5[更新 KV licenseKey]
    
    G1 --> H[返回 200]
    G2 --> H
    G3 --> H
    G4 --> H
    G5 --> H
    
    H --> I[前端轮询权益 API<br/>最多 30 秒]
    I --> J[刷新 UI 状态]
```

### 11.4 用户付费转化漏斗图

```mermaid
flowchart TD
    A[访问用户<br/>100%] --> B[使用 AI 生成<br/>60%]
    B --> C[触发免费额度限制<br/>15%]
    C --> D[看到升级弹窗<br/>15%]
    D --> E[点击升级<br/>5%]
    E --> F[进入 Checkout 页<br/>4.5%]
    F --> G[完成支付<br/>3%]
    G --> H[Pro 用户<br/>3%]
    
    A -->|40% 流失| X1[仅浏览百科]
    B -->|45% 流失| X2[免费额度足够]
    D -->|10% 流失| X3[不感兴趣]
    F -->|1.5% 流失| X4[支付页流失]
    
    style A fill:#e1f5e1
    style H fill:#ffe1e1
    style X1 fill:#f5f5f5
    style X2 fill:#f5f5f5
    style X3 fill:#f5f5f5
    style X4 fill:#f5f5f5
```

### 11.5 系统架构图（含支付）

```mermaid
graph TB
    subgraph 用户层
        A[浏览器] --> B[React SPA]
        B --> C[权益状态 Store<br/>Zustand]
    end

    subgraph 前端应用
        B --> D[免费功能]
        B --> E[Pro 功能<br/>付费墙]
        E --> F[升级弹窗]
        F --> G[定价页 /pricing]
    end

    subgraph API 层
        G --> H[create-checkout<br/>Function]
        C --> I[user-entitlement<br/>Function]
        J[creem-webhook<br/>Function] --> K[签名验证]
    end

    subgraph 存储层
        I --> L[Cloudflare KV<br/>user:userId 权益]
        J --> L
        J --> M[Cloudflare KV<br/>tx:txId 交易记录]
    end

    subgraph 外部服务
        H --> N[Creem.io API<br/>Checkout Session]
        N --> O[Creem 托管支付页]
        O --> P[全球税务系统]
        O --> Q[支付通道<br/>卡/Apple Pay/Google Pay]
        N --> R[Creem Webhook]
        R --> J
    end

    subgraph 既有系统
        D --> S[AI 生成 API<br/>既有]
        E --> S
        D --> T[百科引擎<br/>既有]
        E --> T
    end
```

---

## 12. 实施计划

### 12.1 里程碑

| 周次 | 里程碑 | 交付物 |
|:---|:---|:---|
| W1 | Creem 账户 + 产品配置 | 4 个 Product 创建完成，API Key 入库 |
| W2 | 后端 API 开发 | create-checkout、creem-webhook、user-entitlement |
| W3 | 前端付费墙 UI | /pricing、升级弹窗、/success、/account |
| W4 | 联调测试 | 沙箱环境全流程测试，签名验证通过 |
| W5 | 灰度发布 | 10% 用户开放付费，监控转化 |
| W6 | 正式上线 + Product Hunt 准备 | 全量开放，PH 发布物料就绪 |

### 12.2 技术任务清单

**后端（Cloudflare Functions）**：
- [ ] `functions/api/create-checkout.ts` — 创建 Checkout Session
- [ ] `functions/api/creem-webhook.ts` — Webhook 接收 + 签名验证
- [ ] `functions/api/user-entitlement.ts` — 权益查询
- [ ] Cloudflare KV namespace `USER_ENTITLEMENTS` 创建
- [ ] 环境变量：`CREEM_API_KEY`、`CREEM_WEBHOOK_SECRET`

**前端（React）**：
- [ ] `src/store/useEntitlement.ts` — Zustand 权益状态 store
- [ ] `src/pages/Pricing.tsx` — 定价页
- [ ] `src/pages/Success.tsx` — 支付成功页
- [ ] `src/pages/Account.tsx` — 账户管理页
- [ ] `src/components/UpgradeModal.tsx` — 升级弹窗
- [ ] `src/components/ProBadge.tsx` — Pro 标识
- [ ] App.tsx 集成权益检查 + 付费墙逻辑
- [ ] AI 生成次数计数（localStorage）+ 超限拦截

**配置**：
- [ ] Creem 后台配置 Webhook URL：`https://symmetry-papercut.pages.dev/api/creem-webhook`
- [ ] Creem 后台配置 Success/Cancel URL
- [ ] Cloudflare Pages 环境变量配置

### 12.3 验收测试用例

| # | 场景 | 预期结果 |
|:---|:---|:---|
| 1 | 未登录用户访问 /pricing | 显示定价页，点击升级生成 userId 并跳转 Checkout |
| 2 | 用户完成支付 | Webhook 接收成功，KV 写入权益，/success 页显示 Pro 已开通 |
| 3 | Pro 用户刷新页面 | 权益 API 返回 isPro:true，Pro 功能解锁 |
| 4 | Free 用户第 4 次 AI 生成 | 弹出升级弹窗，拦截生成请求 |
| 5 | Pro 用户点击"管理订阅" | 跳转 Creem 客户门户 |
| 6 | 用户退订 | 当期保持 Pro，下期自动降级 Free |
| 7 | Webhook 签名错误 | 返回 401，不处理事件 |
| 8 | Webhook 重复发送 | 幂等处理，不重复开通权益 |
| 9 | 扣款失败 | Creem Dunning 自动重试，期间保持 PastDue 状态 |
| 10 | 移动端 375px 访问 /pricing | 单列堆叠显示，按钮可点击 |

---

## 13. 财务预测

### 13.1 成本结构

| 成本项 | 月成本 | 备注 |
|:---|:---|:---|
| Creem 交易费 | 营收 × 3.9% + $0.40/笔 | 仅交易成功时产生 |
| AI API（DashScope） | ¥500-2,000 | 随用户量增长 |
| Cloudflare Pages/Functions | ¥0 | 免费额度内 |
| Cloudflare KV | ¥0-50 | 超免费额度后按量 |
| 域名 | ¥100/年 | 年化摊销 |
| **固定成本** | **¥500/月** | 不含 AI API |

### 13.2 收入预测（保守）

| 月份 | 付费用户 | MRR | 累计营收 | 成本 | 净利润 |
|:---|:---|:---|:---|:---|:---|
| M1 | 10 | $100 | $100 | $200 | -$100 |
| M2 | 30 | $300 | $400 | $400 | -$100 |
| M3 | 60 | $600 | $1,000 | $600 | $0 |
| M6 | 150 | $1,500 | $5,000 | $1,200 | $300 |
| M12 | 250 | $2,500 | $18,000 | $2,500 | $0 |

**盈亏平衡点**：约 200 付费用户（MRR $2,000）

### 13.3 定价策略验证

- **$9.99/月**：对标 Canva Pro ($12.99)、Cricut Access ($9.99)，具备竞争力
- **$79.99/年**：33% off，对标行业年付折扣（30-40%）
- **国内 ¥29/月**：对标国内 SaaS 定价心理阈值（<¥30/月）
- **Enterprise 议价**：参考设计工具企业版 $500-5000/年

---

## 14. 合规与法律

### 14.1 税务合规（Creem MoR 承担）

- ✅ Creem 作为 Merchant of Record，代收代缴全球 VAT/Sales Tax
- ✅ 我们无需在 100+ 国家注册税务实体
- ✅ Creem 自动生成合规发票
- ✅ 我们仅需就 Creem 转付的收入在中国申报所得税

### 14.2 商用授权条款

Pro 用户生成的 SVG 作品：
- ✅ 可用于个人和商业项目（含 Etsy 实物销售）
- ✅ 可用于社交媒体发布
- ❌ 不可转售原始 SVG 文件
- ❌ 不可作为模板二次销售

### 14.3 退款政策

- 7 天无理由退款（Creem 支持）
- 退订当期有效，下期失效
- 恶意退款用户标记，拒绝再次订阅

### 14.4 隐私合规

- 用户支付信息由 Creem 处理，我们不接触卡号
- localStorage 仅存匿名 userId，不存 PII
- Cloudflare KV 仅存权益状态，不存支付信息
- 符合 GDPR / CCPA 要求

---

## 附录 A：Creem.io 关键能力对照表

| 需求 | Creem 支持 | 备注 |
|:---|:---|:---|
| 全球信用卡 | ✅ | Visa/Master/Amex |
| Apple Pay / Google Pay | ✅ | 移动端友好 |
| SEPA（欧洲） | ✅ | 欧洲用户友好 |
| 微信/支付宝 | ❌ | 需补充方案 |
| MoR 税务合规 | ✅ | 100+ 国家 |
| 订阅管理 | ✅ | 续费/退订/升降级 |
| Smart Dunning | ✅ | ML 优化催款 |
| 客户自助门户 | ✅ | 用户自行管理 |
| License Key | ✅ | 自动生成 |
| 联盟分销 | ✅ | v2.2 启用 |
| Revenue Splits | ✅ | 未来用 |
| TypeScript SDK | ✅ | `@creem/sdk` |
| Webhook | ✅ | 5+ 事件类型 |
| REST API | ✅ | 完整 CRUD |
| 沙箱环境 | ✅ | 测试模式 |
| 费率 | 3.9% + $0.40 | 固定无附加 |

## 附录 B：环境变量配置

```bash
# Cloudflare Pages 环境变量
CREEM_API_KEY=<set-in-cloudflare-pages>
CREEM_WEBHOOK_SECRET=<set-in-cloudflare-pages>
DASHSCOPE_API_KEY=<set-in-cloudflare-pages>
CREEM_WEBHOOK_URL=https://symmetry-papercut.pages.dev/api/creem-webhook
SUCCESS_URL=https://symmetry-papercut.pages.dev/success
CANCEL_URL=https://symmetry-papercut.pages.dev/pricing
```

## 附录 C：Creem Product 配置

```yaml
products:
  - id: pro_monthly
    name: "Symmetry Papercut Pro - Monthly"
    price: 9.99
    currency: USD
    interval: month
    description: "Unlimited AI generation, watermark-free export, commercial license"
    metadata:
      plan: pro
      tier: monthly

  - id: pro_yearly
    name: "Symmetry Papercut Pro - Yearly"
    price: 79.99
    currency: USD
    interval: year
    description: "Pro monthly + priority queue, 33% off"
    metadata:
      plan: pro
      tier: yearly

  - id: team_yearly
    name: "Symmetry Papercut Team - Yearly"
    price: 199.00
    currency: USD
    interval: year
    description: "Pro features for 5 seats + team management"
    metadata:
      plan: team
      tier: yearly

  - id: enterprise
    name: "Symmetry Papercut Enterprise"
    price: custom
    description: "Custom API, white-label, contract invoicing"
    metadata:
      plan: enterprise
      tier: custom
```

---

*文档版本：v1.0*
*创建日期：2026-07-20*
*关联文档：All-PRD.md、v2.0 剪纸玩法矩阵 PRD、商业化计划书*

Sources:
- [Creem.io 官方网站](https://www.creem.io/)
- [2026 SaaS 出海订阅收款平台评测](https://m.sohu.com/a/1048106072_120268273/)
- [集成 Creem 支付：为 Ghost CMS 添加订阅支付方案](https://blog.csdn.net/m0_52537869/article/details/153900743)
