# OneTrack Life Mission Agent

OneTrack 地球 Online 主线任务识别系统 v0.4，是一个可上线测试的 MVP：用户填写以选择题为主的问卷，系统结合 16 种 Life Mission Archetypes、八字行为模式辅助信息和 OpenAI Agent，生成《OneTrack 地球 Online 主线任务报告》。

## 产品流程

用户访问首页 `/`，填写玩家档案、卡关点、驱动力、行为模式、潜力位置、主线偏好、八字辅助信息和少量开放题。提交后，后端会保存数据到 Supabase，运行 16 种原型规则打分，生成八字辅助数据，再调用 OpenAI Responses API 生成报告。用户会跳转到 `/result/[id]` 查看报告，管理员可在 `/admin` 查看最近 100 条提交。

## 16 种主线玩家原型

这 16 种原型不是 MBTI，也不是固定人格标签，而是“长期复利方式”分类：

1. 系统构建者 System Builder
2. 创造者 Creator
3. 美学创造者 Aesthetic Creator
4. 影响力传播者 Influence Messenger
5. 帮助者 Guide / Helper
6. 社群组织者 Community Builder
7. 深度研究者 Deep Researcher
8. AI增强者 AI Augmenter
9. 专业深耕者 Specialist
10. 财富经营者 Wealth Operator
11. 资源整合者 Resource Integrator
12. 秩序建设者 Order Builder
13. 世界探索者 World Explorer
14. 体验收集者 Experience Collector
15. 升级玩家 Self-Upgrader
16. 混合型玩家 Hybrid Strategist

规则分数在 `src/lib/archetypes.ts`，OpenAI Agent 会结合问卷、八字辅助信息、现实资源和规则分数做最终判断。

## 本地运行步骤

```bash
npm install
cp .env.example .env.local
npm run dev
```

默认开发地址：

```bash
http://localhost:3000
```

## 创建 Supabase 项目

1. 访问 [Supabase](https://supabase.com/) 创建项目。
2. 在 Project Settings → API 中复制 Project URL。
3. 复制 anon/publishable key 到 `NEXT_PUBLIC_SUPABASE_ANON_KEY` 或 `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`。
4. 复制 service role/secret key 到 `SUPABASE_SERVICE_ROLE_KEY` 或 `SUPABASE_SECRET_KEY`。

## 执行 Supabase SQL Migration

打开 Supabase SQL Editor，执行：

```sql
-- supabase/migrations/001_create_submissions.sql
```

也可以使用 Supabase CLI：

```bash
supabase db push
```

## 环境变量

在 `.env.local` 中配置：

```bash
OPENAI_API_KEY=
OPENAI_MODEL=gpt-5.5
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_PASSWORD=
```

代码优先使用：

```bash
SUPABASE_SERVICE_ROLE_KEY || SUPABASE_SECRET_KEY
```

不要把 OpenAI API Key、Supabase service role 或 secret key 放到前端代码里。

## 启动开发环境

```bash
npm run dev
```

打开 `/` 填写问卷并提交。报告生成成功后会跳到 `/result/[id]`。

## 部署到 Vercel

1. 将代码推到 GitHub。
2. 在 Vercel 创建 Next.js 项目。
3. 配置 `.env.example` 中的环境变量。
4. 确认 Supabase migration 已执行。
5. 部署后访问生产域名测试完整流程。

## 测试完整流程

建议先用 5-10 个真实用户测试：

- 问卷完成率
- 原型共鸣度
- 报告准确感
- 主线判断价值
- 90 天计划可执行性
- 付费意愿

## 后台

访问：

```bash
/admin
```

输入 `ADMIN_PASSWORD` 后，可以查看最近 100 条 submissions、搜索用户、展开完整问卷数据、原型分数、命理信息、报告、处理状态和错误信息。

当前后台是 MVP 简单密码保护，代码中已标注 TODO，未来应替换为正式 Auth。

## 命理模块说明

八字仅作为行为模式辅助画像，不作为确定性预测。系统会尝试使用 `lunar-javascript` 计算四柱；如果用户拒绝命理分析、信息不足或计算失败，主流程不会被阻塞，报告会主要基于现实问卷生成。

## 原型模块说明

16 种原型是长期复利方式分类，不是固定人格标签。原型结果用于判断用户未来 5-10 年更适合通过什么方式长期做功，而不是给用户贴性格标签。

## 安全注意

- OpenAI API Key 只在服务端读取。
- Supabase service role / secret key 只在服务端读取。
- 前端不输出完整用户敏感资料。
- 用户出生信息、职业信息和联系方式只发送到 Supabase 与 OpenAI。
- 报告默认包含免责声明：AI 报告仅作为决策辅助，不等同于法律、移民、投资、医疗或心理治疗建议。
