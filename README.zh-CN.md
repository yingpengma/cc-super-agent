<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
  <img alt="cc-super-agent：面向 Claude Code 的 Super-agent。你只和一个智能体对话，其余的 Claude Code 会话都由它替你调度。" src="assets/hero-light.svg">
</picture>

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Built for Claude Code](https://img.shields.io/badge/built%20for-Claude%20Code-2f7fcf)](https://claude.com/claude-code)
[![Architecture: Router–Worker](https://img.shields.io/badge/architecture-Router%E2%80%93Worker-6f42c1)](#工作原理)
[![Status: experimental](https://img.shields.io/badge/status-experimental-orange)](#路线图)

[English](README.md) | 简体中文

</div>

---

假设你手上有五个项目，同时开着五个 Claude Code 会话。你在标签页之间来回切换，往上翻记录回想每个会话做到了哪一步，在这个会话里点一下权限确认，又把另一个会话忘了一个小时。**瓶颈早已不在模型，而在你的注意力。**

cc-super-agent 是 DeepSeek 于 2026 年 10 月发布的 **Super-agent** 设计的开源实现，专为 **Claude Code** 打造，只用 Claude Code 自带的功能搭建：不 fork、不打补丁，也不依赖任何额外服务。

你只需要维持**一个**对话。在它背后，Router 把每项工作交给相应项目中专属的 Worker 会话，用纯 Markdown 文件记录全部进展，只在有结果可以使用、或者有只能由你做的决定时才开口。

## 使用前后对比

| | 自己管理多个会话 | 使用 cc-super-agent |
| --- | --- | --- |
| 在哪里对话 | 每个项目一个标签页 | 始终是同一个对话 |
| 谁记得每个会话在做什么 | 你自己 | Router，记录在你随时可读的 Markdown 文件里 |
| 在另一个项目里开始一项工作 | 打开终端、`cd` 进目录、重新交代一遍背景 | 一句话说清 |
| 两个会话在同一个仓库里干活 | 互相覆盖对方的改动 | 每项任务有自己的 worktree，验证通过后再合并回去 |
| 让一个正忙的会话停下 | 等它做完，或者切到它的标签页 | 说一句就行，Worker 当场被打断 |
| 某个会话卡在权限确认或死循环里 | 碰巧去看时才发现 | Watchdog 在 15 分钟内标记出来 |
| 合上笔记本电脑 | 一切停止 | Router 在服务器上继续运行 |
| 你会收到什么 | 每个会话的每一步 | 一个结果，或者一个问题 |

## 功能特性

- 🧭 **一个 Router，多个 Worker。** Router 从不亲自干活，因此随时都能接收你的下一句话。每项任务在各自的项目中拥有专属的 Worker 会话，并加载该项目的 `CLAUDE.md` 和记忆。
- 🗣️ **转达原话，而非摘要。** Worker 收到的是你的原话，并自己去阅读原始材料。Router 不会擅自添加任何方案。固定规矩通过系统提示交给每个 Worker，任务说明里只写这次新的内容。
- 🔁 **后续补充送达同一个 Worker，干到一半也能收到。** 每项任务都有固定的会话 ID，所以"顺便把按钮改成蓝色"会送到已经掌握上下文的那个 Worker。Worker 用流式输入运行：它忙的时候发来的补充直接送进去，它在下一步就会读到，不用等它做完。
- 🌿 **并行任务互不干扰。** 在 git 项目里，每项任务在自己的 worktree 和分支上工作，验证通过后由 Worker 合并回去；合并不干净时，它会停下来问你。不用 git 的项目，任务依次进行。
- 🐕 **独立于系统之外的 Watchdog。** 一个由 cron 驱动的独立进程，负责发现进程已死、长时间无动静、陷入循环、偏离方向，或者卡在无人回应的确认上的 Worker。它也同时看管 Router。
- ♾️ **常驻在线。** 在服务器上，Router 由 systemd 托管在 tmux 中运行，任何一次重启后都会恢复自己原来的会话，并根据记录接续之前的工作。
- 🧠 **看得懂的记忆。** 你的偏好存入 Claude Code 的记忆；你的工作存入一套三层的 Markdown wiki：一个索引、每项任务一个文件、每个项目一个文件。Router 顺着链接逐层读取，而不是一次性加载全部内容。任务状态由脚本维护：Worker 每轮结束时的汇报当场记下，索引自动生成，不靠 Router 记得去写。
- 🪞 **你的数字分身。** hub 会找出你和模型默认做法不一样的地方，也就是你纠正、拒绝或推翻 Agent 的每一处。和你一起审过之后，它们会写成一份关于你的判断和品味的模型：你不在时，Agent 能像你一样做决定，也知道哪些事必须留给你。见 [`twin/README.md`](twin/README.md)。
- 🛑 **始终由你掌控。** 你说"停"或"先停一下"，正在干活的 Worker 当场被打断；叫停即使 Worker 重启也依然有效，直到你亲自放行。`bin/pause` 可以一键停下所有工作。Worker 永远不会获得你没有授予的权限。
- 🌐 **终端和浏览器都能用。** 可以在终端里跟 Router 对话，也可以打开网页界面：右边是你和 Router 的对话，左边是“工作群”，列出 Router 和所有 Worker 之间的每一条消息；哪条不对，点一下就能引用给 Router 处理。Router 请求权限时直接点按钮回答。两边是同一个对话。
- 🔒 **默认保护隐私。** 仓库只跟踪白名单中的框架文件。你的任务、项目、日志和记忆都不会离开你的机器。

## 工作原理

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/architecture-dark.svg">
  <img alt="架构图" src="assets/architecture-light.svg">
</picture>

1. **你说一句话。** Router 判断它是新工作、对已有工作的补充，还是两者都不是。
2. **Router 先记录，后行动。** 它先用 `bin/task new` 建好任务，用一句话确认自己的理解，然后再派发。
3. **Worker 完成工作。** 它在这项任务专属的项目 worktree 中工作，把局部改动一路做到验证通过，再合并回去；一旦遇到应该由你拍板的决定，就立即停下来询问。它干活期间，补充和叫停都能送到。
4. **Worker 汇报结果。** 状态为 `ready`、`blocked`、`failed` 或 `dropped` 之一，附一句话的结果和最多一个问题。`bin/dispatch` 把汇报记进任务，Router 据此重新写一条简短的消息给你，从不原样转发原始汇报。
5. **Watchdog 每 15 分钟巡检一次**，找出已经停下却没有通知任何人的工作。

Router 遵守的规则全部写在 [AGENTS.md](AGENTS.md)（英文）中。这些规则就是整个系统：读完它，你就能确切知道这个智能体会做什么、不会做什么。

## 使用示例

以下是一段示意对话：

<p align="center"><img alt="与 Router 的一段示意对话" src="assets/session.svg" width="820"></p>

<details>
<summary>中文文字版</summary>

```text
你：     首页标题太小了，调大一点。
Router： 收到：首页的 Worker 会把标题字号调大。

你：     另外，api 仓库的 CI 修复合进去了吗？
Router： 还没有，那个 Worker 还在跑测试。

         …… 二十分钟后 ……

Router： 首页标题已经调大，PR #42 可以评审了。
         问题：标题调大后在手机上会折行。是缩短标题，还是允许显示两行？
```

</details>

## 快速开始

**运行要求：** Linux 系统，装有 bash、util-linux 中的 `flock` 和 `uuidgen`、`jq`、git；已登录的 Claude Code 命令行工具（已在 2.1.353 版本上测试）。使用 Watchdog 需要 cron；让 Router 常驻在线需要 tmux、systemd 和 root 权限。网页界面需要 Node.js，安装 Claude Code 时已经自带。

跟 Router 对话有两种方式。两种方式连的是同一个 Router、同一套记录，随时可以切换。

### 在浏览器里用（网页版）

在服务器上运行：

```sh
git clone https://github.com/yingpengma/cc-super-agent.git ~/super-agent
cd ~/super-agent
watchdog/install.sh        # 每 15 分钟运行一次 Watchdog 巡检
sudo router/install.sh     # 由 systemd 托管，让 Router 持续运行
sudo web/install.sh        # 启动网页界面，并打印要打开的网址
```

网页界面只在服务器本机监听（`127.0.0.1:8787`）。在你自己的电脑上先建一条 SSH 隧道，再打开打印出来的网址：

```sh
ssh -L 8787:localhost:8787 <你的服务器>
```

网址里带着访问口令（也保存在 `.webui/token`），浏览器会记住它。没有 root 权限时，用先运行 `router/start.sh`、再运行 `web/start.sh` 代替上面两行 `install.sh`。

### 在终端里用（命令行版）

```sh
git clone https://github.com/yingpengma/cc-super-agent.git ~/super-agent
cd ~/super-agent
claude            # 从现在起，这就是你的 Router
```

这样就可以开始使用了。下面两个可选步骤能让它自主运转：

```sh
watchdog/install.sh                    # 每 15 分钟运行一次 Watchdog 巡检
sudo router/install.sh                 # 由 systemd 托管，让 Router 持续运行
tmux -L ccsa attach -t ccsa-router     # 与它对话；按 Ctrl-b 再按 d 即可离开
```

安装 Router 服务之前，请先关闭本目录中其他的 Claude Code 会话。

## 目录结构

| 路径 | 内容 |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Router 遵守的规则，由 `CLAUDE.md` 加载 |
| [`templates/brief.md`](templates/brief.md) | 每份派给 Worker 的任务说明都从这个模板出发 |
| [`templates/worker-rules.md`](templates/worker-rules.md) | `bin/dispatch` 加进每个 Worker 系统提示的固定规矩 |
| [`twin/README.md`](twin/README.md) | 建立数字分身的方法 |
| [`bin/dispatch`](bin/dispatch) | 在任务专属的 worktree 里启动或续接 Worker，把补充送进正在运行的 Worker，并记下它的汇报；带并发上限和失败重试 |
| [`bin/stop`](bin/stop) | 当场打断正在运行的 Worker，可附一条纠正 |
| [`bin/task`](bin/task) | 新建任务、改变任务状态、生成 `INDEX.md` |
| [`bin/pause`](bin/pause)、[`bin/resume`](bin/resume) | 暂停、恢复所有自动处理 |
| [`watchdog/`](watchdog) | Watchdog 的指令、运行脚本和定时任务安装脚本 |
| [`router/`](router) | 让 Router 保持运行的脚本 |
| [`web/`](web) | 网页界面：不依赖任何 npm 包的 Node 服务、页面，以及 systemd 安装脚本 |

运行时生成、永不提交的内容：`INDEX.md`、`tasks/`、`projects/`、`twin/` 里的数字分身本身（`README.md` 除外）、`.runs/`、`.watchdog/`、`.router/`、`.webui/`。

## 设计来源

本项目的架构依据 DeepSeek Harness 团队的文章[《Super-agent 设计探索：迈向更自主的 Agent 系统》](https://mp.weixin.qq.com/s/zoS7GlReWPhfCjENGxXCdg)，以及他们的参考实现 [deepseek-ai/dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype)。在他们的实验中，处理并发工作时，双层 Router–Worker 系统比"单会话 + subagent 工具"完成得更快、更稳定（p95 分别为 15.7 分钟和 29.5 分钟），原因是单会话往往倾向于亲自干活，结果不断被新消息打断。

本项目的设计所依据的实验结果：

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/benchmark-dark.svg">
  <img alt="任务完成时间的点图：Super-agent 中位数 12.4、p95 15.7 分钟；去掉直通 12.6、15.5；单会话加 subagent 工具、优先委派提示 13.8、29.0；中性提示 20.4、29.5。" src="assets/benchmark-light.svg" width="820">
</picture>
</p>

cc-super-agent 没有直通机制，因此最接近的是第二行：完成时间基本相同，只是 Router 要多做一些判断。

他们的各个模块在 Claude Code 中的对应关系：

| Super-agent 模块 | 在 cc-super-agent 中 |
| --- | --- |
| 双层架构：Router 与 Worker | ✅ 本目录的会话负责路由，每项任务在项目里各有一个 worktree，其中的 `claude -p` 会话负责干活 |
| 全双工交互 | ✅ Worker 作为后台命令运行，Router 照常对话；补充和叫停在 Worker 一轮干到一半时就能送到 |
| 链式召回 | ✅ 一套互相链接的 Markdown wiki，逐层读取 |
| 计算与状态分离 | ✅ 所有状态都存在磁盘上、由脚本维护，Router 任何一次重启后都恢复它固定的会话 |
| Watchdog | ✅ 一个由 cron 驱动、独立巡检 Worker 和 Router 的进程 |
| 事件驱动 | 🚧 尚未实现：目前要你开口才开始工作 |
| 远程执行环境 | 🚧 尚未实现：Worker 目前在同一台机器上运行 |

cc-super-agent 是独立项目，与 DeepSeek 及 Anthropic 均无隶属关系。

## 路线图

- [ ] 接入事件源，让 Router 不等你开口就能发现该做的工作
- [ ] 支持在其他机器上运行 Worker
- [ ] 为派发脚本和 Watchdog 脚本添加自动化测试
- [ ] 用本机所有历史 Claude Code 会话记录来建数字分身，而不只是 hub 自己的记录

欢迎提出想法和 issue。

## 常见问题

**这个项目会修改 Claude Code 吗？**
不会。它用到的流式输入的 `claude -p`、`--session-id`、`--resume`、`SendMessage`，以及 git worktree、cron、tmux 和 systemd，全都是原装功能。

**Worker 会以更高的权限运行吗？**
不会。每个 Worker 都使用你本人在该项目中的 Claude Code 设置。本项目从不额外授予权限，也从不把在一个会话里被拒绝的工作转交给另一个会话去做。

**它会不停地打扰我吗？**
设计上不会。Router 只在有结果、需要你做决定或者工作失败时才开口，每次只问一个问题，每项新任务只用一句话确认。

**网页界面可以直接暴露到公网吗？**
默认只在服务器本机监听，而且每个请求都要带口令。如果不想用 SSH 隧道，请放在 HTTPS 反向代理后面，并用 `--host 0.0.0.0` 启动。拿到口令的人就能跟你的 Router 对话，所以要像密码一样保管。

**我的数据会被提交到仓库里吗？**
不会。`.gitignore` 是一份框架文件的白名单，其余所有内容，包括你的任务、项目、日志和数字分身，都只保存在本地。

## 卸载

```sh
watchdog/install.sh --remove
sudo router/install.sh --remove
sudo web/install.sh --remove
```

## 引用

如果你使用了本项目，请引用：

```bibtex
@software{cc_super_agent_2026,
  author = {Ma, Yingpeng},
  title  = {cc-super-agent: Super-agent for Claude Code},
  year   = {2026},
  url    = {https://github.com/yingpengma/cc-super-agent}
}
```

GitHub 也会读取 [CITATION.cff](CITATION.cff)。

## 许可证

[MIT](LICENSE)
