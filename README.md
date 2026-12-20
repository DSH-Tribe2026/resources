# Dtribe Resources

> 第三方平台/资源导航站。公开站点：<https://resources.dtribe.cn>  
> 主仓库：GitHub [`DSH-Tribe2026/resources`](https://github.com/DSH-Tribe2026/resources)（公开仓库）  
> 原则：**只收录我们使用 / 测试过的资源**；公开内容不含账号、密钥、内网地址或私人信息。
>
> ⚠️ **本仓库为公开仓库**：不要提交 `.env`、Token、私钥、内网 IP/路径、账号或其他隐私信息。真实凭据只放内网 `D:\Dtar\inbox`。

## 技术栈

- **前端**：Astro + Tailwind CSS
  - 静态输出、默认零 JS、Markdown/MDX 内容集合；
  - 适合资源卡片、详情页、分类页、CTA 与技术树；
  - 比 MkDocs 更适合广告/CTA/自定义组件的长期扩展。
- **部署**：Cloudflare Pages + GitHub Actions；
- **域名**：`resources.dtribe.cn`；
- **统计**：优先复用 `stats.dtribe.cn`，首版不新建 KV；
- **技术树**：第一版用 Mermaid 静态脑图；不先引入重交互图库。

## 内容模型

一个资源 = 一个 Markdown 文件，放在 `src/content/resources/`。

```yaml
---
name: GitHub
category: repo-webide          # 分类
status: using                  # using | trial | planned | abandoned
website: https://github.com
docs: https://docs.github.com
apis: []
last_verified: 2026-12-20
tags: [repo, ci, pages]
---
```

### 分类

- 仓库 & WebIDE：GitHub、CNB / `cnb.cool`
- 大模型：DeepSeek、BigModel
- 工具与小模型：Remotion、ACE Step、BulkPicTools
- 服务器 / 容器 / 数据库：腾讯云、阿里云、Tigris、ModelScope、华为 AI Shell
- 组网：WireGuard
- 托管：Cloudflare

### 状态

- `using`：正在使用；
- `trial`：测试/试用中；
- `planned`：计划使用；
- `abandoned`：测试过但放弃（保留官网、计划用途、放弃理由、测试结果、调用过的 API）。

### 详情页

每个资源详情页至少包含：

- 官网（链接）与参考文档/博客；
- 状态、分类、last_verified；
- 主要 API / 能力列表；
- 使用记录/限制/注意事项；
- 放弃条目的：计划用途、放弃理由、测试过程、调用过的 API。

**隐私红线**：不写账号、Token、私钥、内网 IP/路径、私人邮箱或其他可反查信息。

## 页面结构

```text
src/
  content/
    resources/          # 一资源一 Markdown
  components/           # 卡片、状态徽章、CTA、技术树
  layouts/              # 公共布局/SEO
  pages/
    index.astro         # 首页卡片网格
    resources/[...slug].astro
    categories/[category].astro
    abandoned.astro
    tech-tree.astro
  styles/
public/
```

## 更新策略

1. **触发**：Dtar 新使用/测试一个资源，或已有资源状态变化；
2. **提交**：在 `resources` 仓库新增/修改对应 Markdown，附证据链接；
3. **审核**：Dtar 提 PR → 老大确认 → 合并；
4. **部署**：合并后 GitHub Actions 自动构建并部署到 Cloudflare Pages；
5. **可追溯**：commit 关联资源条目；必要时在 wiki 任务页留来源链接；
6. **检查**：CI 做构建检查和链接检查；不自动发布未审核内容；
7. **清理**：失效资源不删除历史，标为 `abandoned` 或更新 `last_verified`。

## 技术树

第一版使用 **Mermaid** 展示三类分支：

- AI 技术
- 网络技术
- 编程

每个分支链接到对应资源/文章。若后续规模变大，再考虑 Cytoscape / React Flow。

## 增长与 CTA

- 参考 BulkPicTools 的“AI 搜索偏好来源”卡片，但只做**诚实的使用引导**：
  - 可关闭并记住 dismiss；
  - 不暗示官方合作/保证排名；
  - 不拦截结果；
  - 只在用户获得价值后展示；
- 广告/CTA 可以作为实验，但不影响页面可用性；
- 统计优先走现有 `stats.dtribe.cn`。

## Cloudflare Workers Builds 自动构建

Cloudflare 项目实际为 Worker `resources` + Workers Builds（不是旧 Pages 项目）；GitHub 集成自动构建，不使用 GitHub Actions：

- Production branch：`main`
- Build command：`npm run build`
- Deploy command：`npx wrangler deploy`
- 静态资源配置：`wrangler.jsonc` → `assets.directory = ./dist`
- Root directory：`/`
- Node 版本：在 Pages 环境变量中设置 `NODE_VERSION=22`
- `public/.assetsignore`：已提供，供 Cloudflare 静态资源构建使用；Astro 会把它复制到 `dist/.assetsignore`
- 自定义域名：`https://resources.dtribe.cn`
- 默认子域：`https://resources.dtar-5about.workers.dev`

不需要 GitHub Secrets；`.env.example` 只保留本地/站点配置变量，真实 `.env.resources` 放 `D:\Dtar\inbox`，不提交。

## 首批内容

首批已建立以下资源页（持续补充）：

- 仓库/WebIDE：GitHub、CNB
- 工具：Remotion、BulkPicTools
- 服务器/托管：Tigris、ModelScope、Cloudflare
- 组网：WireGuard
- 已放弃：Nuwax、抖音 CLI

## 待办

见 [`TODO.md`](TODO.md)：先建 Astro 工程与内容模型，再做样板资源、技术树、部署与更新流程。
