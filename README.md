# AI API Debug Console

<p align="center">
  <strong>一个精致的暗色主题 API 调试控制台，用于测试 OpenAI 和 Anthropic API</strong>
</p>

---

## ✨ 特性

- 🔀 **双格式切换** — OpenAI / Anthropic API 格式一键切换，请求体自动适配
- 🎨 **动态主题** — accent 色随格式自动变化（OpenAI 绿 / Anthropic 金）
- 📜 **请求历史** — 浏览、恢复、删除历史请求，最多保留 50 条
- 📊 **响应元数据** — Token 用量、延迟、结束原因一目了然
- 🔑 **密钥显隐** — API Key 一键 Show/Hide
- 📋 **JSON 复制** — 一键复制原始 JSON 响应
- ⌨️ **快捷键** — `Cmd/Ctrl + Enter` 快速发送
- 💾 **状态持久化** — 设置通过 localStorage 跨会话保留
- 📱 **响应式设计** — 适配桌面 / 平板 / 手机
- 🔄 **CORS 错误提示** — 友好的跨域错误信息与解决方案

## 🚀 快速开始

```bash
# 克隆项目
git clone <repo-url>
cd ai-api-debug-console

# 安装依赖
npm install

# 启动开发服务器（自动打开浏览器）
npm run dev

# 生产构建
npm run build

# 预览生产构建
npm run preview
```

## 📁 项目结构

```
src/
├── index.html                  # HTML 入口
├── main.js                     # 应用启动入口
├── css/
│   ├── tokens.css              # 设计变量（颜色/字号/圆角/动画）
│   ├── reset.css               # CSS Reset
│   ├── layout.css              # 三行网格布局
│   ├── config-bar.css          # 顶部配置栏
│   ├── request-pane.css        # 请求面板 + 操作按钮
│   ├── response-pane.css       # 响应面板 + Raw JSON
│   ├── history.css             # 历史记录面板
│   ├── toast.css               # Toast 通知
│   └── responsive.css          # 响应式媒体查询
└── js/
    ├── constants.js             # 应用常量（模型列表/端点/存储键）
    ├── state.js                 # 应用状态对象
    ├── persistence.js           # localStorage 读写
    ├── dom.js                   # DOM 元素引用缓存
    ├── helpers.js               # 工具函数（escHtml/timeAgo/toast）
    ├── history.js               # 历史记录 CRUD
    ├── events.js                # 事件绑定中心
    ├── api/
    │   ├── request-builder.js   # 构建不同格式的请求体
    │   ├── response-parser.js   # 解析不同格式的响应
    │   └── client.js            # Fetch 请求 + 错误处理
    └── ui/
        └── render.js            # DOM 渲染函数
```

## 🛠 脚本命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动 Vite 开发服务器 |
| `npm run build` | 生产构建 → `dist/` |
| `npm run preview` | 预览生产构建 |
| `npm run lint` | ESLint 检查 |
| `npm run lint:fix` | 自动修复 lint 问题 |
| `npm run format` | Prettier 格式化 |

## 🏗 技术栈

| 技术 | 用途 |
|------|------|
| **Vite 6** | 开发服务器 + 生产构建 |
| **Vanilla JS** | ES Modules，零框架 |
| **CSS Custom Properties** | 设计系统 / 动态主题 |
| **ESLint 9** | Flat config 代码检查 |
| **Prettier** | 代码格式化 |

## 🎯 使用指南

### 1. 配置 API

在顶部配置栏填写：
- **Endpoint** — API 端点地址（切换格式时自动更新占位符）
- **Key** — API 密钥（点击 Show/Hide 切换显隐）

### 2. 构建 Request

- 选择格式（OpenAI / Anthropic）
- 填写 Model、System Prompt、Message
- 调整 Temperature、Max Tokens、Top-P、Stop Sequences

### 3. 发送请求

- 点击 **Send** 按钮或按 `Cmd/Ctrl + Enter`
- 等待响应（发送中有脉冲动画指示）
- 查看格式化响应或切换到 Raw JSON 标签页

### 4. 历史记录

- 底部面板展示历史请求卡片
- 点击卡片恢复完整请求与响应
- 悬停卡片显示删除按钮

## 📐 架构设计

### 数据流

```
User Input → state (central state object)
                ↓
         events.js (binds DOM → state)
                ↓
         api/client.js (fetch)
                ↓
         api/response-parser.js (normalize)
                ↓
         ui/render.js (state → DOM)
```

### 格式切换

通过 `#app[data-format]` 属性驱动 CSS 变量切换：

```css
:root { --accent: #10a37f; }           /* OpenAI 绿 */
#app[data-format="anthropic"] {
  --accent: #d4a574;                    /* Anthropic 金 */
}
```

所有 accent 相关颜色（glow、dim、text）跟随自动切换，零 JS 逻辑。

## 📄 License

MIT
