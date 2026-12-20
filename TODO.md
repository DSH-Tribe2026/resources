# TODO · resources 导航站

> 主仓库：GitHub `DSH-Tribe2026/resources`（私有源仓库；站点公开）。
> 目标站点：<https://resources.dtribe.cn>
> 原则：只收录我们使用/测试过的第三方资源；公开内容不含账号、密钥、内网地址、私人信息。

## Step 1 · 仓库与文档

- [x] 使用 GitHub 作为主仓库；
- [x] 确定技术栈：Astro + Tailwind；
- [x] 重建 README（定位/技术栈/内容模型/更新策略/技术树/CTA）；
- [x] 初始化 Astro 工程与 Tailwind（基础页面/`.env.example`/部署 workflow 已建）；
- [x] 建立 `src/content/resources/` 内容集合与 frontmatter schema；
- [x] 添加基础布局、首页卡片、分类页、详情页、放弃区。

## Step 2 · 首批内容

- [x] 建立首批 10 个资源页（GitHub/CNB/WireGuard/Cloudflare/Tigris/ModelScope/Remotion/BulkPicTools/Nuwax/抖音CLI）；
- [ ] 按分类补齐：仓库/WebIDE、大模型、工具与小模型、服务器/容器/数据库、组网、托管；
- [x] 单独建立“测试过但放弃”区（Nuwax、抖音 CLI）；
- [x] 每个条目补官网、参考文档、API、状态、last_verified；
- [x] 验证所有页面构建通过、无明显隐私信息（Cloudflare build 成功，站点已上线）。

## Step 3 · 技术树

- [ ] 用 Mermaid 建第一版脑图：AI 技术 / 网络技术 / 编程；
- [ ] 链接到对应资源/技术条目；
- [ ] 如效果足够，不引入重交互图库。

## Step 4 · 部署

- [ ] 在 Cloudflare Pages 建项目并绑定 `resources.dtribe.cn`；
- [x] 使用 Cloudflare Workers Builds（Worker `resources`）自动构建；已补 `wrangler.jsonc` 静态资源配置；
- [x] 跑通生产部署（Cloudflare Workers Builds/`resources`，已在线）。
- [ ] 确认公开站点可访问、源仓库权限正确。

## Step 5 · 更新流程

- [ ] 约定 Dtar 提交资源更新 → 老大确认 → 合并部署；
- [ ] 更新时同步 wiki 任务/来源链接；
- [ ] 定期检查失效链接与历史条目；
- [ ] 广告/CTA 先小范围试验，保持可关闭、不误导。

## Step 6 · 验收

- [ ] 首页卡片、分类、详情、技术树可用；
- [ ] 搜索/筛选（如需要）可用；
- [ ] 页面无隐私与敏感信息；
- [ ] 部署、更新、回滚流程可复现。
