# AI 日报 Worker

每天早上自动抓 AI 新闻和 GitHub 热门项目，用智谱大模型写成一篇日报，发到你的 QQ 邮箱。跑在 Cloudflare Workers 上，免费。

## 部署（照着做，5 分钟）

### 1. 克隆代码

```bash
git clone https://github.com/baibianCN/ai-daily-worker.git
cd ai-daily-worker
```

### 2. 建一个 KV 命名空间

Cloudflare 控制台 → **存储和数据库 → KV → 创建命名空间**，名字随便起（比如 `ai-daily-kv`）。记下它的 **ID**。

### 3. 改 wrangler.toml

把 KV 的 ID 填进去，其他不用动：

```toml
[[kv_namespaces]]
binding = "KV"
id = "你的KV的ID"
```

### 4. 部署

```bash
npx wrangler deploy
```

### 5. 填密钥

Cloudflare 控制台 → **Workers 和 Pages → ai-daily-worker → 设置 → 变量和密钥**，加这 4 个（类型选「密钥」）：

| 名字 | 填什么 |
|---|---|
| `ZHIPU_KEY` | 智谱开放平台的 API Key |
| `QQ_EMAIL` | 你的 QQ 邮箱 |
| `QQ_AUTH_CODE` | QQ 邮箱授权码（邮箱设置里开启 SMTP 后生成） |
| `ADMIN_TOKEN` | 控制台密码，自己编一个 |

### 6. 开定时任务

Worker → **设置 → 触发器 → Cron 触发器**，加一条：`0 * * * *`

完成。打开 `https://ai-daily-worker.你的子域.workers.dev/`，输入控制台密码就能用。

## 怎么用

- **控制台**：打开面板可改发送时间（默认北京时间 8 点）、新闻源、GitHub 搜索词、字数等，保存即生效。
- **测试邮件**：面板里点「发送测试邮件」，确认邮箱能收到。
- **预览**：点「预览日报」可先看生成效果，不发送。

## 说明

- 模型默认 `glm-4-flash-250414`（智谱免费模型），每天一封成本 0 元，可在面板里换。
- 发过的新闻和项目 14 天内不会重复出现。
- 密钥只放在 Cloudflare 的加密密钥里，不要写进代码提交到 GitHub。
- 可选：加一个只读 `GH_TOKEN` 密钥，能避免 GitHub 搜索限速导致「开源宝藏」栏目偶尔为空。

## 接口（供二次开发）

| 路径 | 说明 |
|---|---|
| `GET /` | 控制台页面 |
| `POST /api/get` | 读取配置 |
| `POST /api/save` | 保存配置 |
| `POST /api/fetch` | 测试抓取 |
| `POST /api/mail` | 发送测试邮件 |
| `POST /api/preview` | 预览日报 |
| `POST /api/send` | 立即发送日报 |

接口需带控制台密码（请求头或参数 `token`）。
