# 游戏厅 · 豆包工作小游戏合集

一个纯静态的游戏入口站：根目录一个 `index.html` 统管 11 组作品、12 个可玩入口，每款游戏都是独立目录、独立运行，互不干扰。

- 线上地址：<https://doubao-work-games.onrender.com>
- 代码仓库：<https://github.com/duanzhilong999-commits/doubao-work-games>

## 目录结构

```
games-portal/
├─ index.html                # 唯一入口：卡片墙 + 搜索 + 分类筛选
├─ render.yaml               # Render Blueprint（静态站点）
├─ README.md
└─ games/
   ├─ lock-racing/            # 谜锁竞速（个人 / 积分擂台 / PK / 闯关）
   ├─ itsuryu/                # 一筆龍 ITTSU-RYU（墨干、逆笔）
   ├─ gather-light/           # 拾光 Gather the Light
   ├─ football/               # 球场大乱斗 · 蛊惑水行动
   ├─ space-battle/           # 2D 太空大战（index.html + game.js）
   ├─ story-chain/            # 痴人说梦 · 故事接龙
   ├─ vault-inspector/        # 百密一疏 · 金库巡查官（找破绽）
   ├─ secret-room/            # 百密一疏 · 万机阁密室（+ assets/room-bg.jpg）
   ├─ logic-pack/             # 推理小集 4 合 1（+ 4 个子页 + assets）
   ├─ logic-lab/              # 逻辑推理游戏集（数独/数织/骑士/谁养鱼）
   ├─ detective/              # 东野圭吾风 · 推理破案 4 案
   └─ biology/                # 高中生物推理游戏集 7 关
```

## 本地预览

直接双击 `index.html` 就能玩。若想更接近线上环境（避免个别浏览器对 `file://` 的限制）：

```bash
cd games-portal
python -m http.server 8080
# 打开 http://localhost:8080
```

## 部署到 Render

### 当前线上实例（已上线）

- 服务名：`doubao-work-games`（Static Site，Singapore 区域，免费实例）
- 源码接入方式：**Public Git Repository**（填 `https://github.com/duanzhilong999-commits/doubao-work-games`，分支 `main`）
- Build Command：留空；Publish Directory：`.`

> 注意：Render 对「公开仓库」方式创建的服务**不提供推送自动部署**，改完代码 push 之后要回 Dashboard 点 **Manual Deploy → Deploy latest commit**。若想要 push 即自动部署，有两种办法：① 在 Render 的 GitHub App 授权里把这个仓库加进去，改用 Git Provider 方式接同一个仓库；② 用下面的 Blueprint 方式重建成 Blueprint 服务。

### 方式一：Blueprint（带自动部署）

1. 在 Render 的 GitHub App 安装设置里，允许访问 `doubao-work-games` 仓库。
2. Render 控制台 → **New → Blueprint** → 选这个仓库 → Apply。
3. `render.yaml` 会建一个 Static Site，发布目录 `.`，无构建命令，之后 push 即自动部署。

### 方式二：手动建 Static Site

1. Render → **New → Static Site** → 连接仓库。
2. 配置：
   - **Build Command**：留空
   - **Publish Directory**：`.`
3. Create Static Site，等 1 分钟左右即可访问 `https://<name>.onrender.com`。

> 没有构建步骤、没有服务端、没有环境变量。任何静态托管（GitHub Pages、Cloudflare Pages、Netlify、S3）同理，把本目录当站点根即可。

## 上线前要知道的两件事

1. **存档按域名隔离**：游戏进度存在浏览器 `localStorage`。换到 `onrender.com` 就是全新存档；谜锁竞速在「规则」页提供导出/导入存档，可以把自己的旧档搬过去。
2. **离线 AI 对战**：谜锁竞速的对手是本地模拟，不是真人联机；真联机需要服务端保管密码与计时。

## 维护：加一款新游戏

1. 新建 `games/<slug>/index.html`（需要素材就放同目录，用相对路径）。
2. 在根 `index.html` 的 `GAMES` 数组里加一条：`name / en / desc / tags / cat / meta / href / glyph / c1 / c2`。
3. `cat` 目前支持：`竞速`、`解谜`、`街机`、`合集`、`聚会`；新增分类时同步改 `CATS`。

## 整理与去重记录

- **数织**：出现两次（推理小集的 5×5/6×6/8×8 三关版；逻辑推理游戏集的爱心/笑脸两题版）。同为 Nonogram，题集不同，两版都保留，各归各自合集。
- **百密一疏**：同题两个玩法（金库巡查官＝限时找破绽；万机阁＝水墨密室逃脱），作为两个入口保留。
- 其余 9 组无重复。WorkBuddy 那份作品集只覆盖 3 个合集，本入口补齐了另外 8 个。
- 未收录：`my-games-portfolio.html`（索引页）、`_shots/dom-*.html`（自检快照）、以及三个非游戏互动作品（动画 / 英语听力 / 旅行计划）。
- 为适配静态托管，中文文件名已改为 ASCII 目录名，合集内部链接同步改写；原本指向 `miaoda.feishu.cn` 的字体外链已移除，全站不再发起任何外部请求。

## 已验证

- 12 个入口逐页用 Edge 无头加载：0 JS 异常、0 控制台错误、0 资源 404。
- 390px 移动端：入口页与各游戏无横向溢出，卡片单列可点。
- 合集内部跳转与返回链接全部可达。
