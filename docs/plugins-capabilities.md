# DSH 插件能力总览

本文用使用者的视角介绍 `plugins/` 下每个 Bundle **做什么、什么时候有用**。实现细节见 [docs/plugins/\<name\>.md](./plugins/) 与术语表 [CONTEXT.md](../CONTEXT.md)。

一共 14 个插件。其中 9 个是常规可安装插件；`ssh-posix` 为私有插件（不发布），`web-icons`、`devcontainer`、`picker-browse` 属于基础设施/替换类，`workbench` 是官方工作区行的维护 fork。

> 版本要求：全部插件要求 **DSH 0.3.0-rc.1 或更高的 0.3.x**。在 0.2.x 上会显式拒绝加载（`incompatible-version`），不会带着不兼容的 API 静默运行。

## 一览

| 插件 | 一句话能力 | 类型 | 适合谁 |
| --- | --- | --- | --- |
| `agent-preset-per-workspace` | 每个工作区记住手动选过的 agent preset | Host | 多工作区、每个项目用不同 agent 的人 |
| `agent-preset-visibility` | 在设置页勾选隐藏不想看到的 agent preset | Host + Client | preset 列表太长、想精简的人 |
| `app-notification` | 完成会话数投影到 PWA 角标 + 完成系统通知 | Client | 用 PWA、希望离开页面也感知完成的人 |
| `devcontainer` | 让会话在 Dev Container / Docker 容器内跑 shell 与文件操作 | Host + Client + 2 子行 | 在容器里开发的人 |
| `file-link-open` | 右键会话里的文件链接：编辑器打开 / 打开目录 / 复制路径 | Host + Client | 经常点会话中文件路径的人 |
| `git` | 右侧栏 Git 面板：看工作区改动、填消息提交 | Host + Client | 想在当前会话工作区里直接提交的人 |
| `open-in-select` | Composer / 会话头一键把工作区目录交给外部应用打开 | Client | 习惯在编辑器/IDE 里继续工作的人 |
| `picker-browse` | 目录选择器增加 Windows 盘符行 | Client fork | Windows 上按盘符选目录的人 |
| `plan-toggle` | `Shift+Tab` 在 Composer 切换 plan 模式 | Client | 重度使用 plan 模式的人 |
| `session-title-rules` | 规则化生成会话标题（emoji 主题），可指定模型 | Host + Client | 想让标题稳定、可读、可控的人 |
| `sidebar-menu-actions` | 工作区「...」菜单加「VS Code 打开 / 文件浏览器 / 复制路径」 | Client | 习惯用系统菜单操作工作区的人 |
| `ssh-posix` | 把本地 shell/文件系统改走 SSH 到远端 POSIX 主机 | Host（私有） | 在远端 POSIX 机器上跑 DSH 的人 |
| `web-icons` | 由插件自带快照提供 Web 端图标（favicon / PWA 图标） | Host | 部署 Web 端、需要稳定图标的人 |
| `workbench` | 侧栏工作区浏览、hero 选择器、进行中列表（官方 `ui-workspace` 的维护 fork） | Host + Client | 想改进官方工作区体验的人 |

## 逐个说明

### agent-preset-per-workspace
把「这个工作区我手动选了哪个 agent preset」记下来，该工作区之后的会话自动沿用，不再每次重选。数据存在插件自己的 storage domain，按工作区维度隔离。

### agent-preset-visibility
agent preset 很多时，在设置页用一个复选框列表勾选要隐藏的项；隐藏后这些 preset 不会出现在选择列表里。配置是易失字段，写入 profile patch，改动即时生效。

### app-notification
两层能力：把「已完成但未读」的会话数量写到已安装 PWA 的图标角标；会话完成时发一条系统通知。设置行是合法的通知权限申请入口（浏览器只允许在用户手势里申请）。没有角标/通知能力的环境会降级为「说明为什么不可用」，不报错。

### devcontainer
一组协作的行：把 bash / pwsh / 文件系统沙箱替换为容器内实现，让会话的 shell 与文件读写发生在 Dev Container / Docker 容器里；同目录的 agent preset 与 system-prompt 参与拼装，按是否 Windows 等条件决定是否启用。提供设置页。

### file-link-open
会话消息里的文件链接右键菜单增加：用编辑器/IDE 打开、打开所在目录、复制相对或绝对路径。Host 侧解析官方 open-in-app 的 resolver/catalog，浏览器侧注入图标与菜单项。

### git
右侧栏新增 Git 标签页：列出当前会话工作区的改动文件，填入提交消息后提交。走 Host 的 webServer 路由与会话工作区解析，带连接信任校验。

### open-in-select
在会话头和 Composer 的浮层里提供入口，把当前会话的工作区目录交给系统里注册的应用（编辑器等）打开；应用列表、启动结果与各类失败都有明确提示。

### picker-browse
官方目录选择器的客户端 fork，额外提供 Windows 盘符（C:\–Z:\）行：按盘符列出可访问根目录，点一下即进入该盘符。只在 separator 是反斜杠时探测盘符，远端 POSIX 主机不探测；Host 后端与工作区 UI 不变。

### plan-toggle
在 Composer 里用 `Shift+Tab` 双向切换 plan 模式，与斜杠菜单一致地「认领」该快捷键；没有会话或未开启 plan 模式时不介入。

### session-title-rules
替代内置的「首条提示词生成标题」提供方：用规则（emoji + 主题）生成稳定可读的标题；设置页可指定提供方、模型与推理强度，并提供 `/title-refresh` 命令按当前会话重新生成标题。

### sidebar-menu-actions
在工作区行的「...」菜单里插入三个动作：在 VS Code 中打开、在文件浏览器中打开（Windows）、复制工作区路径。

### ssh-posix（私有，不发布）
把 DSH 的本地 shell、文件系统、沙箱、子进程等行替换为 SSH 实现，让会话在远端 POSIX 主机上执行；首次连接按需把 helper 推到远端。配置里给出 host、启动方式、workspace、helper 校验、请求超时等。

### web-icons
Web 启动器所需图标（favicon、PWA manifest 图标、apple-touch-icon 等）由插件自带文件通过 webServer 精确路由提供，不依赖外部部署目录。

### workbench
维护中的工作区体验 fork：替换官方 `ui-workspace` 行，提供侧栏工作区浏览区、hero 选择器、「进行中」列表；含分组/排序、归档、固定、会话 fork、新建/搜索/重命名等快捷操作与右键菜单。
