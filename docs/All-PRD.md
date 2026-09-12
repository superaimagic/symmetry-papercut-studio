# Symmetry Papercut Studio All-PRD

> 本文档为 Symmetry Papercut Studio（镜剪艺坊）项目的唯一产品需求文档，与功能迭代同步更新。遵循 PRD 开发工作流标准模板。

---

## 1. 执行摘要

我们正在为手工爱好者、美术教育者和创意工作者构建 **AI 驱动的中国剪纸数字工具集**，以解决传统剪纸需要真纸剪刀、试错成本高、技法体系难以系统学习的问题。从 v1.0 的对称折叠剪纸出发，逐步扩展至 v2.0 的 10 种剪纸数字玩法，覆盖中国剪纸千年技法体系。这将使 Symmetry Papercut Studio 成为"中国剪纸数字技法全集"，支撑国内外双市场商业化策略。

---

## 2. 问题陈述

### 谁有这个问题？

- **手工爱好者**：想尝试不同剪纸风格，但传统剪纸需要真纸剪刀，试错成本高，且市面上没有覆盖多种剪纸技法的数字工具
- **美术教师**：需要多种剪纸技法演示工具用于课堂教学，实物演示耗时耗材
- **非遗传承人/内容创作者**：需要数字工具辅助创作，降低重复劳动
- **国际用户**：对中国剪纸文化好奇，但缺乏系统性入门引导和英文支持

### 问题是什么？

中国剪纸有十余种细分技法（对称、套色、阴刻阳刻、剪影、连续纹样、立体纸雕、撕纸、点染等），但当前市场上没有任何数字工具系统性地覆盖这些技法。现有设计工具（Canva、Figma、Cricut）均无剪纸专项能力。

### 为什么令人痛苦？

- **用户影响**：单一玩法无法满足多样化创作需求，用户在尝试一次后快速流失
- **文化影响**：只展示对称剪纸，无法传达中国剪纸技法的丰富性和多样性
- **商业影响**：玩法单一限制用户场景和付费意愿，LTV 低

### 证据

- 竞品调研：Canva、Cricut Design Space、Silhouette Studio 均无中国剪纸技法支持
- 文化趋势：非遗数字化、国潮设计需求持续增长，教育部"非遗进校园"政策推动
- 市场数据：全球 Paper Craft 市场 ~$45B，中国手工/DIY 市场年增速 15%+

---

## 3. 目标用户与 Personas

### 主要 Persona：手工爱好者 小美

- **角色**：25-35 岁女性，小红书手工博主或手工爱好者
- **技术精通度**：中等（熟练使用手机 App，会基础设计工具）
- **目标**：快速创作不同风格的剪纸作品，发社交媒体获取互动
- **痛点**：传统剪纸需要真纸和剪刀，试错成本高；想尝试多种风格但缺乏工具
- **当前行为**：用基础对称剪纸工具做图案，但很快觉得"不够玩"

### 次要 Persona：美术教师 王老师

- **角色**：中小学美术教师，40+ 岁
- **目标**：在课堂上演示不同剪纸技法，让学生理解中国剪纸的多样性
- **痛点**：实物演示耗时耗材，数字工具只有对称一种玩法
- **需求**：教学场景下需要多种技法一键切换，带步骤引导

### 第三 Persona：海外用户 Alex

- **角色**：Papercraft 爱好者，Etsy 卖家
- **目标**：创作独特的中国风剪纸设计用于商品
- **痛点**：不理解中国剪纸的文化内涵和技法体系
- **需求**：英文界面 + 文化注释 + 多技法探索

---

## 4. 战略上下文

### 商业目标

- 支撑"中国剪纸数字技法全集"定位，覆盖 90% 的传统剪纸技法
- 从免费工具向 Freemium + 订阅模式转型
- 国内靠内容营销 + 积分变现，国际靠 Product Hunt 冷启动 + SaaS 订阅

### 市场机会

- 中国手工/DIY 市场年增速 15%+，非遗数字化是政策支持方向
- 全球 Paper Craft 市场 ~$45B，工具类产品缺口明显
- 教育部"非遗进校园"政策推动学校采购需求

### 竞争格局

- **无直接竞品**：现有数字设计工具（Canva、Figma）无剪纸专项能力
- **间接竞品**：Cricut Design Space（切割机生态）、Silhouette Studio
- **我们的优势**：专注中国剪纸技法 + AI 生成 + 算法驱动 + 文化百科

---

## 5. 技术架构

### 5.1 技术栈

| 层级 | 技术 | 说明 |
|:---|:---|:---|
| 前端框架 | React 19 + TypeScript + Vite | SPA 应用 |
| 样式 | Tailwind CSS v4 | 原子化 CSS |
| 矢量图形 | SVG（原生操作） | 剪纸路径渲染、对称变换 |
| AI 模型 | DashScope API（Qwen-Plus） | 剪纸图案智能生成 |
| 本地开发 | Express + native HTTPS | server.ts 处理 AI API 请求 |
| 生产部署 | Cloudflare Pages + Functions | 静态托管 + 无服务器函数 |
| 百科数据 | 本地 TypeScript 模块 | 22 种动植物 SVG 路径+元数据 |

### 5.2 系统架构图

```mermaid
graph TB
    subgraph 用户层
        A[浏览器] --> B[React SPA]
    end

    subgraph 前端应用
        B --> C[Pro 模式<br/>专业绘制工具]
        B --> D[Lazy 模式<br/>AI 一键生成]
        B --> E[百科引擎<br/>22 种动植物]
        C --> F[SVG 渲染引擎]
        D --> F
        E --> F
    end

    subgraph API 层
        D --> G[Cloudflare Functions<br/>generate-papercut]
        G --> H[DashScope API<br/>Qwen-Plus]
    end

    subgraph 输出层
        F --> I[SVG 导出]
        F --> J[折叠/裁剪指南]
        I --> K[本地下载]
    end

    subgraph 部署层
        L[Cloudflare Pages] --> B
        G --> L
    end
```

### 5.3 对称镜像引擎

对称剪纸的核心算法：用户在半边画布上绘制，通过 SVG `<use>` 标签 + `transform` 矩阵实现镜像复制。

```
半画布 (0,0)-(200,400) → 全画布 (0,0)-(400,400)
   垂直对称: translate(400, 0) scale(-1, 1)
   水平对称: translate(0, 400) scale(1, -1)
   四面对称: 垂直 + 水平 + 对角
   六面放射: 旋转 60° × 6 + 镜像
   八面放射: 旋转 45° × 8 + 镜像
```

---

## 6. 版本历史

| 版本 | 日期 | 状态 | 核心变更 |
|:---|:---|:---|:---|
| v1.0 | 2026-06-15 | ✅ 已发布 | 对称折叠剪纸 MVP：对称绘制、SVG 导出、AI 生成 |
| v1.1 | 2026-06-18 | ✅ 已发布 | 懒人模式：AI 一键生成 + 折叠/裁剪指南 |
| v1.2 | 2026-06-20 | ✅ 已发布 | 动植物百科 22 种：内置百科条目 + 快速搜索 |
| v1.3 | 2026-06-22 | ✅ 已发布 | AI 生成路径优化：AI 批量生成百科 SVG 路径 |
| v1.4 | 2026-06-24 | ✅ 已发布 | 国际化：中英双语界面 + 测试报告 P0 修复 |
| v1.5 | 2026-06-25 | ✅ 已发布 | 拼音搜索 + 移动端适配 + 商业化计划书 |
| v2.0 | 2026-Q3 | 🚧 规划中 | 剪纸玩法矩阵：10 种玩法引擎（详见第 7 节） |

---

## 7. 功能详情：v1.5 已完成功能

### 7.1 对称折叠剪纸（Pro 模式）

- [x] 5 种对称模式：垂直、水平、四面对称、六面放射、八面放射
- [x] 3 种绘制工具：自由画笔、直线、橡皮擦
- [x] 笔画颜色选择（剪纸红、黑、金等）
- [x] 笔画粗细调节
- [x] 撤销/重做
- [x] 清除画布
- [x] 实时对称预览（左侧绘制，右侧镜像）
- [x] SVG 矢量导出（无水印）

### 7.2 AI 懒人模式

- [x] 文本输入框：用户描述想要的剪纸图案
- [x] 自动生成：AI 返回 SVG 路径 + 折叠/裁剪指南
- [x] 输入验证：空输入返回 400 错误，最大 500 字符
- [x] 加载状态提示
- [x] 错误兜底与重试
- [x] 百科一键生成：选中百科条目后自动发送 AI 生成请求

### 7.3 动植物百科

- [x] 22 种条目：6 鸟 + 5 兽 + 1 鱼 + 1 虫 + 9 植物
- [x] 每个条目包含：中英文名、分类、关键词（含拼音）、寓意、SVG 半路径
- [x] 分类筛选：鸟类、动物、昆虫、鱼类、植物
- [x] 模糊搜索：支持中文名、英文名、拼音、关键词搜索
- [x] 百科弹窗：点击条目查看详情 + 一键生成

**百科条目清单**：

| # | 名称 | 英文 | 拼音 | 分类 | 路径数 |
|:---|:---|:---|:---|:---|:---|
| 1 | 凤凰 | Phoenix | fenghuang | 鸟 | 6 |
| 2 | 喜鹊 | Magpie | xique | 鸟 | 8 |
| 3 | 仙鹤 | Crane | xianhe | 鸟 | 8 |
| 4 | 燕子 | Swallow | yanzi | 鸟 | 8 |
| 5 | 鸳鸯 | Mandarin Duck | yuanyang | 鸟 | 10 |
| 6 | 孔雀 | Peacock | kongque | 鸟 | 12 |
| 7 | 龙 | Dragon | long | 兽 | 14 |
| 8 | 蝴蝶 | Butterfly | hudie | 虫 | 10 |
| 9 | 玉兔 | Jade Rabbit | yutu | 兽 | 8 |
| 10 | 虎 | Tiger | laohu | 兽 | 10 |
| 11 | 鹿 | Deer | lu, meihualu | 兽 | 12 |
| 12 | 蝙蝠 | Bat | bianfu | 兽 | 12 |
| 13 | 鲤鱼 | Carp | liyu | 鱼 | 10 |
| 14 | 牡丹 | Peony | mudan | 植物 | 10 |
| 15 | 莲花 | Lotus | lianhua | 植物 | 10 |
| 16 | 梅花 | Plum Blossom | meihua | 植物 | 10 |
| 17 | 竹 | Bamboo | zhuzi | 植物 | 8 |
| 18 | 菊花 | Chrysanthemum | juhua | 植物 | 10 |
| 19 | 寿桃 | Peach | shoutao | 植物 | 8 |
| 20 | 石榴 | Pomegranate | shiliu | 植物 | 12 |
| 21 | 柿子 | Persimmon | shizi | 植物 | 8 |
| 22 | 兰花 | Orchid | lanhua | 植物 | 12 |

### 7.4 国际化

- [x] 中英双语界面切换
- [x] 百科条目中英文名称
- [x] UI 文案全覆盖翻译

### 7.5 导出与部署

- [x] SVG 矢量导出（含折叠/裁剪指南）
- [x] Cloudflare Pages 部署
- [x] SPA 路由重定向（`_redirects`）
- [x] 环境变量管理 API Key

---

## 8. 功能规划：v2.0 剪纸玩法矩阵

> 详细需求见独立 PRD 文档。本节为摘要，完整算法规则见第 8.2 节。

### 8.1 玩法总览

| # | 玩法名称 | 英文名 | 优先级 | 核心算法 | 依赖 |
|:---|:---|:---|:---|:---|:---|
| 1 | 对称折叠剪纸 | Symmetric Fold | ✅ 已实现 | SVG transform mirroring | 无 |
| 2 | 阴阳刻切换 | Positive/Negative Carving | P0 | Fill mode toggle + boolean ops | 玩法 1 |
| 3 | 纹样内填充 | Internal Pattern Fill | P1 | Path-warped pattern generation | 玩法 2 |
| 4 | 套色分层剪纸 | Multi-color Layered | P2 | K-means + contour extraction | 无 |
| 5 | 连续纹样 | Continuous Chain | P2 | Unit repeat + edge connectivity | 玩法 1 |
| 6 | 剪影生成 | Silhouette Generator | P1 | Canny edge detection + RDP | 无 |
| 7 | 形态渐变 | Shape Morphing | P3 | Path interpolation + tweening | 无 |
| 8 | 立体纸雕 | 3D Layered Light Box | P3 | Depth estimation + shadow layers | 玩法 6 |
| 9 | 撕纸效果 | Torn Paper Effect | P2 | Perlin noise + path perturbation | 玩法 1 |
| 10 | 文字剪纸 | Text-to-Papercut | P3 | Font outline → decorative cutout | 玩法 3 |

### 8.2 玩法间组合矩阵

```
✓ = 可组合 | - = 不可组合或无意义

       1  2  3  4  5  6  7  8  9  10
      对称 阴阳 纹样 套色 连续 剪影 渐变 立体 撕纸 文字
1.对称  -  ✓  ✓  ✓  ✓  ✓  ✓  ✓  ✓  ✓
2.阴阳  ✓  -  ✓  ✓  ✓  ✓  ✓  ✓  ✓  ✓
3.纹样  ✓  ✓  -  ✓  ✓  -  ✓  ✓  ✓  ✓
4.套色  ✓  ✓  ✓  -  ✓  -  ✓  ✓  -  ✓
5.连续  ✓  ✓  ✓  ✓  -  -  -  -  -  -
6.剪影  ✓  ✓  -  -  -  -  ✓  ✓  ✓  -
7.渐变  ✓  ✓  ✓  ✓  -  ✓  -  -  -  -
8.立体  ✓  ✓  ✓  ✓  -  ✓  -  -  -  -
9.撕纸  ✓  ✓  ✓  -  -  ✓  -  -  -  -
10.文字 ✓  ✓  ✓  ✓  -  -  -  -  -  -
```

### 8.3 发布节奏

| Phase | 版本 | 玩法 | 预计时间 |
|:---|:---|:---|:---|
| Phase 1 | v2.0 | 对称(已有) + 阴阳刻 + 纹样填充 + 剪影 | 2026-Q3 |
| Phase 2 | v2.1 | 套色分层 + 连续纹样 + 撕纸效果 | 2026-Q4 |
| Phase 3 | v2.2 | 形态渐变 + 立体纸雕 + 文字剪纸 | 2027-Q1 |

---

## 9. 业务流程图

### 9.1 用户使用总流程（v1.5 当前）

```mermaid
flowchart TD
    A[用户访问首页] --> B{选择模式}
    B -->|Pro 模式| C[专业绘制]
    B -->|Lazy 模式| D[懒人模式/AI生成]
    
    C --> C1[选择对称类型]
    C1 --> C2[选择工具: 画笔/直线/橡皮]
    C2 --> C3[在半边画布上绘制]
    C3 --> C4[实时对称预览]
    C4 --> C5{满意?}
    C5 -->|否| C2
    C5 -->|是| C6[导出 SVG]
    
    D --> D1{有具体想法?}
    D1 -->|是| D2[输入文字描述]
    D1 -->|否| D3[浏览百科条目]
    D3 --> D4[搜索/筛选动植物]
    D4 --> D5[选择条目]
    D5 --> D6[查看详情+预览]
    D6 --> D7[一键生成]
    D2 --> D8[AI 生成剪纸]
    D7 --> D8
    D8 --> D9[显示结果+折叠/裁剪指南]
    D9 --> D10{满意?}
    D10 -->|否| D11[修改描述/重试]
    D11 --> D8
    D10 -->|是| C6
    
    C6 --> E[下载 SVG 文件]
```

### 9.2 AI 生成时序图（v1.5 当前）

```mermaid
sequenceDiagram
    actor User as 用户
    participant UI as React 前端
    participant CF as Cloudflare Functions
    participant AI as DashScope API<br/>(Qwen-Plus)
    
    User->>UI: 输入文字描述 / 选择百科条目
    UI->>UI: 输入验证<br/>(非空、≤500字符)
    alt 验证失败
        UI-->>User: 显示错误提示
    else 验证通过
        UI->>UI: 显示加载状态
        UI->>CF: POST /api/generate-papercut<br/>{ prompt, symmetry }
        CF->>CF: 检查 API Key 环境变量
        alt API Key 缺失
            CF-->>UI: 500 配置错误
            UI-->>User: 显示错误信息
        else API Key 存在
            CF->>AI: POST /compatible-mode/v1/chat/completions<br/>{ model, messages, enable_thinking: false }
            AI-->>CF: 流式返回 JSON<br/>(SVG paths + folding guide)
            CF->>CF: 解析 JSON 响应
            CF->>CF: 验证 SVG 格式
            CF-->>UI: { success, paths, guide }
            UI->>UI: 渲染 SVG 对称预览
            UI->>UI: 显示折叠/裁剪指南
            UI-->>User: 展示结果
        end
    end
```

### 9.3 百科搜索流程图（v1.5 当前）

```mermaid
flowchart TD
    A[用户打开百科面板] --> B[显示全部 22 个条目]
    B --> C{用户操作}
    C -->|输入搜索词| D[模糊搜索]
    C -->|点击分类标签| E[分类筛选]
    C -->|点击条目| F[查看详情]
    
    D --> D1{匹配字段}
    D1 --> D2[中文名]
    D1 --> D3[英文名]
    D1 --> D4[拼音关键词]
    D1 --> D5[寓意关键词]
    D2 --> D6[合并去重结果]
    D3 --> D6
    D4 --> D6
    D5 --> D6
    D6 --> G[显示匹配条目]
    
    E --> E1{选择分类}
    E1 -->|鸟| E2[6 种鸟类]
    E1 -->|兽| E3[5 种兽类]
    E1 -->|虫| E4[1 种昆虫]
    E1 -->|鱼| E5[1 种鱼类]
    E1 -->|植物| E6[9 种植物]
    E2 --> G
    E3 --> G
    E4 --> G
    E5 --> G
    E6 --> G
    
    F --> F1[展示条目详情:<br/>名称、寓意、对称预览]
    F1 --> F2{下一步}
    F2 -->|一键生成| F3[发送 AI 生成请求]
    F2 -->|返回| B
    
    F3 --> H[AI 生成流程<br/>参考时序图]
```

### 9.4 模式切换状态管理图（v1.5 当前）

```mermaid
stateDiagram-v2
    [*] --> ProMode: 默认 Pro 模式
    
    state ProMode {
        [*] --> ProDrawing
        ProDrawing --> ProDrawing: 绘制/撤销/清除
        ProDrawing --> ProExport: 导出 SVG
        ProExport --> ProDrawing
    }
    
    state LazyMode {
        [*] --> LazyBrowse
        LazyBrowse --> LazySearch: 搜索百科
        LazyBrowse --> LazyAI: 输入描述
        LazySearch --> LazyAI: 一键生成
        LazyAI --> LazyResult: AI 返回结果
        LazyResult --> LazyResult: 不满足? 重试
        LazyResult --> LazyExport: 导出 SVG
        LazyExport --> LazyBrowse
        LazyBrowse --> LazyBrowse: 浏览百科
    }
    
    ProMode --> LazyMode: 切换模式<br/>重置 Lazy 状态
    LazyMode --> ProMode: 切换模式<br/>重置 Pro 画布
    
    note right of ProMode: 切换时清理状态隔离
    note right of LazyMode: activeEntry/searchQuery/lazyResult 重置
```

### 9.5 v2.0 玩法引擎时序图（规划中）

```mermaid
sequenceDiagram
    actor User as 用户
    participant UI as 玩法选择面板
    participant Engine as 玩法引擎
    participant Renderer as SVG 渲染器
    participant AI as AI 生成服务
    
    User->>UI: 选择玩法 (如: 剪影生成)
    UI->>Engine: 加载玩法模块<br/>(动态 import)
    Engine->>UI: 显示玩法专属工具栏
    
    alt 剪影生成玩法
        User->>UI: 上传图片
        UI->>Engine: { imageData, config }
        Engine->>Engine: 灰度化 + 高斯模糊
        Engine->>Engine: Otsu 二值化
        Engine->>Engine: Canny 边缘检测
        Engine->>Engine: Moore-Neighbor 轮廓追踪
        Engine->>Engine: RDP 简化轮廓
        Engine->>Renderer: { paths }
        Renderer->>UI: 显示剪影预览
    else 纹样填充玩法
        User->>UI: 选择封闭形状 + 纹样类型
        UI->>Engine: { contourPath, patternType, density }
        Engine->>Engine: 边界采样
        Engine->>Engine: 纹样生成 + 碰撞检测
        Engine->>Renderer: { paths }
        Renderer->>UI: 显示填充效果
    else AI 增强玩法
        User->>UI: 输入描述
        UI->>Engine: { prompt, mode }
        Engine->>AI: 请求 AI 生成
        AI-->>Engine: 返回路径集合
        Engine->>Engine: 玩法后处理
        Engine->>Renderer: { paths }
        Renderer->>UI: 显示结果
    end
    
    User->>UI: 切换玩法组合<br/>(如: 对称 + 阴阳刻)
    UI->>Engine: 加载多个玩法模块
    Engine->>Engine: 玩法管道处理<br/>(先对称 → 再阴阳)
    Engine->>Renderer: { combined paths }
    Renderer->>UI: 显示组合效果
```

### 9.6 v2.0 套色分层剪纸时序图（规划中）

```mermaid
sequenceDiagram
    actor User as 用户
    participant UI as 套色面板
    participant Engine as 分层引擎
    participant Renderer as SVG 渲染器
    
    User->>UI: 上传彩色设计稿 / 输入描述
    UI->>UI: 指定层数 N (3-8)
    UI->>Engine: { imageData, numLayers }
    
    Engine->>Engine: K-means 颜色聚类<br/>(K = numLayers)
    Engine->>Engine: 生成每层二值掩码
    
    loop 每层处理
        Engine->>Engine: Marching Squares 提取轮廓
        Engine->>Engine: RDP 简化 + 贝塞尔平滑
        Engine->>Engine: 添加注册标记
    end
    
    Engine->>Engine: 按面积排序层
    Engine->>Renderer: { layers[] }
    Renderer->>UI: 分层预览<br/>(可选叠加/分离视图)
    Renderer->>UI: 每层独立 SVG 下载
```

---

## 10. 成功指标

### 主要指标

| 指标 | v1.5 当前 | v2.0 目标 | 测量方式 |
|:---|:---|:---|:---|
| 玩法覆盖率 | 1 种 | 4 种（Phase 1） | 每种玩法使用次数 |
| 用户 7 日留存 | 预估 30% | 50% | Analytics |
| 付费转化率 | 0%（免费） | 5%（v2.1 上线后） | 付费用户/总用户 |

### 次要指标

- 每会话玩法切换次数：从 0 → 2.5 次/会话
- 百科条目使用率：每种玩法至少关联 3 个百科条目
- AI 生成成功率：保持 >90%

### 防护指标

- 首页加载时间：不超过 3 秒（v1.5 当前 ~1.5 秒）
- JS Bundle：不超过 500KB（gzip），玩法模块懒加载
- 核心对称折叠流程：保持 v1.5 体验不变

---

## 11. 用户故事与需求

### Epic 1：玩法切换框架（P0）

**故事 1.1：玩法选择器**
作为用户，我希望能在一个可视化面板中浏览和切换 10 种剪纸玩法。

验收标准：
- [ ] 侧边栏或顶部增加"玩法"选项卡
- [ ] 每种玩法显示图标 + 名称 + 一句话描述
- [ ] 当前选中玩法高亮
- [ ] 已实现玩法标记"✅"，规划中标记"🚧"
- [ ] 切换玩法时画布和工具栏自动适配

**故事 1.2：玩法内工具栏适配**
作为用户，切换玩法时看到该玩法专属的参数面板。

验收标准：
- [ ] 对称折叠：对称模式选择器（已有）
- [ ] 阴阳刻：阳刻/阴刻/混合切换
- [ ] 纹样填充：纹样类型 + 密度/深度滑块
- [ ] 剪影生成：简化程度 + 阈值滑块
- [ ] 后续玩法同理

### Epic 2：阴阳刻切换（P0）

**故事 2.1：一键阴阳刻切换**
作为用户，一键将当前剪纸从阳刻切换为阴刻。

验收标准：
- [ ] 工具栏增加"阳刻/阴刻"切换按钮
- [ ] 切换时路径颜色和背景颜色互换
- [ ] 0.3 秒过渡动画
- [ ] 百科条目默认阳刻，用户可切换

**故事 2.2：混合阴阳刻**
作为用户，对作品中不同路径分别指定阳刻或阴刻。

验收标准：
- [ ] 路径列表中每个路径有"阳/阴"切换图标
- [ ] 点击即时更新路径 fill 颜色
- [ ] 导出 SVG 保留每个路径的阴阳设置

### Epic 6：剪影生成（P1）

**故事 6.1：上传图片生成剪影**
作为用户，上传照片自动生成剪影剪纸图案。

验收标准：
- [ ] 支持点击上传或拖拽上传
- [ ] 2 秒内生成剪影预览
- [ ] "简化程度"滑块实时调整轮廓
- [ ] "阈值"滑块手动调整前景/背景
- [ ] 支持撤销/重新生成
- [ ] 生成剪影可应用对称变换

**故事 6.2：剪影风格化**
作为用户，对生成的剪影应用剪纸风格处理。

验收标准：
- [ ] "风格化强度"滑块
- [ ] 风格化包括：锯齿边缘、圆角化、线条加粗
- [ ] 实时预览

### Epic 3：纹样内填充（P1）

**故事 3.1：一键纹样填充**
作为用户，选择封闭形状后一键填充传统纹样。

验收标准：
- [ ] 纹样类型：锯齿纹、月牙纹、圆孔纹、柳叶纹
- [ ] 密度/深度/间距滑块
- [ ] 随机种子（每次不同排列）
- [ ] 纹样自动适配轮廓曲率
- [ ] 填充结果可撤销

**故事 3.2：纹样预览与比较**
作为用户，在填充前预览不同纹样类型的效果对比。

验收标准：
- [ ] 半透明纹样预览
- [ ] 4 种纹样缩略图对比
- [ ] 点击缩略图即时切换

---

## 12. 范围外

### v2.0 不包括

- **AI 自动推荐玩法**：先让用户手动探索，收集数据后再做智能推荐
- **玩法间自动组合**：一键生成"对称+套色+纹样填充"组合，留到 v2.1
- **AR 剪纸预览**：手机摄像头实时预览，留到 v3.0
- **社区/作品分享**：站内作品广场，需要用户系统，独立规划
- **实物打印服务对接**：需要供应链合作，独立规划
- **动态物理模拟**：模拟纸张折叠/展开动画，小众需求

### 将来考虑

- 移动端 App 版本（当前仅 Web 响应式）
- Cricut/Silhouette 切割机兼容导出
- 微信小程序版
- 多语言扩展（日语、韩语）

---

## 13. 依赖与风险

### 技术依赖

| 依赖项 | 描述 | 状态 |
|:---|:---|:---|
| Canvas API | 剪影生成、文字轮廓提取 | 浏览器原生 ✅ |
| SVG 渲染引擎 | 所有玩法可视化输出 | v1.0 已实现 ✅ |
| DashScope API | AI 生成 | 已集成 ✅ |
| opentype.js | 文字剪纸字体笔画解析 | 需引入 |
| 图像处理库 | 剪影生成边缘检测/轮廓提取 | 自研或轻量库 |

### 风险与缓解

| 风险 | 概率 | 影响 | 缓解措施 |
|:---|:---|:---|:---|
| 剪影生成质量因图片质量差异大 | 中 | 中 | 前端预处理 + 用户手动调整阈值 |
| 10 种玩法导致 UI 复杂 | 高 | 高 | 分阶段发布，渐进式引导 |
| 纹样填充算法性能 | 低 | 中 | Web Worker 异步计算 |
| 包体积超出 500KB | 中 | 中 | 玩法懒加载（dynamic import） |
| AI 接口响应超时 (30-40s) | 中 | 高 | 优化 prompt、缓存常见结果 |

---

## 14. 已知问题

| # | 问题 | 严重度 | 状态 |
|:---|:---|:---|:---|
| 1 | API Key 在源码中硬编码（`server.ts` L18, `functions/` L3） | 高 | 待修复 |
| 2 | AI 响应时间 30-40s，接近 Cloudflare Workers 50s 限制 | 中 | 监控中 |
| 3 | 中国大陆 `*.pages.dev` 域名访问受限 | 中 | 需绑定自定义域名 |
| 4 | 部分百科条目（蝙蝠、石榴、柿子）路径复杂度较高 | 低 | 待优化 |
| 5 | `package.json` 版本号仍为 0.0.0，实际为 v1.5 | 低 | 待更新 |
| 6 | 百科视觉质量未全面人工审查 | 低 | 待执行 |

---

## 15. 路线图

```
2026-Q2 (已完成)
├── v1.0: 对称折叠剪纸 MVP
├── v1.1: 懒人模式 + AI 生成
├── v1.2: 动植物百科 22 种
├── v1.3: AI 路径优化
├── v1.4: 国际化 + 测试修复
└── v1.5: 拼音搜索 + 移动端适配

2026-Q3 (规划中)
├── v2.0 Phase 1: 玩法矩阵 (4 种)
│   ├── 阴阳刻切换
│   ├── 纹样内填充
│   └── 剪影生成
├── 商业化：积分付费上线
└── Product Hunt 发布准备

2026-Q4 (规划中)
├── v2.1 Phase 2: (3 种)
│   ├── 套色分层剪纸
│   ├── 连续纹样
│   └── 撕纸效果
├── 商业化：Stripe + 微信支付
└── 百科扩充至 50+

2027-Q1 (规划中)
├── v2.2 Phase 3: (3 种)
│   ├── 形态渐变
│   ├── 立体纸雕
│   └── 文字剪纸
├── 企业合作启动
└── 打印服务对接
```

---

## 16. 未解决的问题

1. **玩法发布节奏**：一次性发布 10 种还是分 3 个 Phase？
   - 决策：分 3 个 Phase，每次 3-4 种（见路线图）

2. **玩法间组合的 UI 交互模式**：同时启用 2 种玩法时参数面板如何布局？
   - 建议：Tab 式切换，每个玩法参数独立 Tab

3. **每种玩法是否需要独立百科条目**？
   - 决策：否，复用现有 22 个条目，但每种玩法可关联不同推荐

4. **剪影生成是否需要 AI 辅助**？
   - 决策：v2.0 先用纯算法（Canny + RDP），v2.1 再用 AI 优化

5. **国际用户的玩法名称翻译**？
   - 需要咨询非遗英文翻译专家

6. **自定义域名方案**？
   - 待调研：Cloudflare 自定义域名 vs 国内备案域名

---

## 附录 A：文件结构

```
symmetry-papercut-studio/
├── src/
│   ├── App.tsx                 # 主应用组件
│   ├── encyclopedia.ts         # 22 种百科条目
│   ├── types.ts                # TypeScript 类型定义
│   ├── main.tsx                # React 入口
│   └── index.css               # 全局样式
├── server.ts                   # 本地 Express 开发服务器
├── functions/
│   └── api/
│       └── generate-papercut.ts  # Cloudflare Pages Functions
├── scripts/
│   ├── generate-encyclopedia.mjs  # AI 批量生成百科路径
│   └── encyclopedia-results.json # 生成结果缓存
├── public/
│   └── _redirects              # SPA 路由配置
├── docs/
│   ├── All-PRD.md              # 本文档
│   ├── CHANGELOG.md            # 版本变更日志
│   └── weekly-report-*.md     # 周报
├── package.json
├── vite.config.ts
└── index.html
```

---

## 附录 B：对称剪纸算法核心代码

```typescript
// 对称变换矩阵定义 (types.ts)
export type SymmetryType = 'vertical' | 'horizontal' | 'quad' | 'radial6' | 'radial8';

const SYMMETRY_TRANSFORMS: Record<SymmetryType, { transform: string }[]> = {
  vertical:   [{ transform: "translate(400, 0) scale(-1, 1)" }],
  horizontal: [{ transform: "translate(0, 400) scale(1, -1)" }],
  quad: [
    { transform: "translate(400, 0) scale(-1, 1)" },
    { transform: "translate(0, 400) scale(1, -1)" },
    { transform: "translate(400, 400) scale(-1, -1)" }
  ],
  radial6: [
    ...Array.from({ length: 5 }, (_, i) => 
      ({ transform: `rotate(${(i + 1) * 60}, 200, 200)` })),
    ...Array.from({ length: 6 }, (_, i) =>
      ({ transform: `translate(400, 0) scale(-1, 1) rotate(${i * 60}, 200, 200)` }))
  ],
  radial8: [
    ...Array.from({ length: 7 }, (_, i) =>
      ({ transform: `rotate(${(i + 1) * 45}, 200, 200)` })),
    ...Array.from({ length: 8 }, (_, i) =>
      ({ transform: `translate(400, 0) scale(-1, 1) rotate(${i * 45}, 200, 200)` }))
  ]
};
```

---

*文档版本：v2.0*
*最后更新：2026-07-20*
*关联文档：商业化计划书、v2.0 剪纸玩法矩阵 PRD*