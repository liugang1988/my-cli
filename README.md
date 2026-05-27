# mycli

一个简单的 Node.js 命令行工具（CLI），用于快速从 GitHub 下载项目模板。

## 功能特性

- **交互式创建项目**：支持通过交互式问答设置项目名称和框架。
- **多种框架支持**：内置 React, Vue, Angular 模板选项（目前指向默认模版仓库）。
- **智能目录处理**：下载前自动检查目标目录是否存在，并提供覆盖安装选项。
- **高效稳定下载**：采用 HTTP 模式下载 ZIP 压缩包，不依赖本地 Git 环境，下载更快速、更稳定。
- **实时进度反馈**：美观的加载动画（Spinner）实时反馈下载状态。

## 安装

目前你可以通过本地链接进行测试：

```bash
npm install -g .
```

## 使用方法

### 创建新项目

使用 `create` 命令（或别名 `crt`）开始创建项目：

```bash
mycli create <project-name>
```

示例：
```bash
mycli create my-new-app
```

### 命令选项

- `-v, --version`: 输出当前版本号。
- `-f, --framework <framework>`: 预设使用的框架。

## 核心文件结构

- `bin/cli.js`: 命令行入口文件。
- `core/commands.js`: 命令定义。
- `core/actions.js`: 命令执行逻辑（包含交互和目录检查）。
- `core/download.js`: 下载引擎逻辑。
- `core/options.js`: 全局选项配置。

## 开发调试

如果你想在开发环境下运行，可以直接使用 node 执行：

```bash
node bin/cli.js create test-project
```

## 许可证

ISC
