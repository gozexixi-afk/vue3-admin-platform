# 甄选好物后台管理

基于 **Vue 3** 的 **B 端运营后台** 前端，通过 REST 接口对接开源 Go 后端 [vue3_admin_backend](https://github.com/WangJian3306/vue3_admin_backend)。本地开发默认将请求代理到 `http://127.0.0.1:10086`。

## 技术栈

| 类别 | 技术                                                              |
| ---- | ----------------------------------------------------------------- |
| 框架 | [Vue 3](https://vuejs.org/)（Composition API + `<script setup>`） |
| 语言 | [TypeScript](https://www.typescriptlang.org/)                     |
| 构建 | [Vite](https://vite.dev/)                                         |
| UI   | [Element Plus](https://element-plus.org/)                         |
| 状态 | [Pinia](https://pinia.vuejs.org/)                                 |
| 路由 | [Vue Router](https://router.vuejs.org/)                           |
| 请求 | [Axios](https://axios-http.com/)                                  |
| 样式 | SCSS                                                              |

开发环境可选 [vite-plugin-mock](https://github.com/vbenjs/vite-plugin-mock)（`pnpm dev` 时启用 `mock` 目录，可与真实后端二选一或配合使用）。

## 功能概览

- **登录与布局**：登录页、侧栏菜单、面包屑、标签栏、主题/折叠等基础壳层
- **权限管理（ACL）**：用户管理、角色管理、菜单管理
- **商品管理**：品牌管理、属性管理、SPU 管理、SKU 管理（含分类联动等）

路由与菜单由前端常量路由与权限数据组合（见 `src/permission.ts`、`src/router`）。

## 项目架构

### 整体分层

应用入口为 `src/main.ts`：挂载 Vue、注册 **Element Plus**（中文语言包、暗黑变量）、**全局组件**、`router`、`pinia`，并引入全局样式与 **SVG 图标注册**（`virtual:svg-icons-register`），最后加载 **`permission.ts`** 完成路由鉴权。

数据流可以概括为：**页面视图** → 调用 **`api`** 封装 → **`utils/request`**（Axios 实例，统一 `baseURL`、请求头 `token`）→ 后端服务；跨页面状态放在 **Pinia**（如登录态、分类缓存、布局设置等）。

### 目录结构（`src`）

| 路径             | 职责                                                                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `api/`           | 按业务域拆分接口：如 `user`、`acl/*`、`product/*`，通常每个子目录含请求方法（`index.ts`）与类型（`type.ts`）                          |
| `assets/`        | 图片、全局 SCSS（`styles/`）、SVG 图标目录（`icons/`，供 `vite-plugin-svg-icons` 打包为 symbol）                                      |
| `components/`    | 可复用全局组件：`Category`（分类联动）、`Pagination`、`SvgIcon` 等，在 `components/index.ts` 中统一注册                               |
| `layout/`        | 后台布局壳：`index.vue` 组合侧栏菜单、主内容区、`tabbar`（面包屑、折叠、设置等子模块）                                                |
| `router/`        | `index.ts` 创建路由实例（当前为 **Hash 模式** `createWebHashHistory`）；`routes.ts` 声明常量路由与页面 `meta`（标题、图标、是否隐藏） |
| `store/modules/` | Pinia 模块：`user`（token、用户信息）、`setting`（主题/折叠等）、`category`（商品分类）、`tabbar`（多标签页）等                       |
| `utils/`         | `request.ts`（Axios 与拦截器）、`token.ts`、`time.ts` 等工具方法                                                                      |
| `views/`         | 路由页面：`login`、`home`、`acl/*`（用户/角色/菜单）、`product/*`（品牌/属性/SPU/SKU 及表单子页）、`404` 等                           |
| `App.vue`        | 根组件，仅承载 `<router-view />`                                                                                                      |
| `permission.ts`  | **全局路由守卫**：`token`、拉取用户信息、`NProgress`、未登录跳转登录等                                                                |
| `setting.ts`     | 站点展示配置（如标题、Logo），与路由守卫中 `document.title` 等配合使用                                                                |

根目录下 **`mock/`**（若使用）配合 `vite-plugin-mock` 在开发环境模拟接口；**`vite.config.ts`** 负责路径别名 `@`、SCSS 变量注入、开发代理与 SVG 插件。

### 请求与环境

- 开发环境通过 **Vite `server.proxy`** 将 `VITE_APP_BASE_API` 前缀的请求转发到 `VITE_SERVE`，避免浏览器跨域。
- 生产环境可将 `VITE_APP_BASE_API` 设为完整后端地址或网关路径，需与部署方式一致，并注意后端 **CORS** 或同源部署。

## 环境要求

- **Node.js**：建议 LTS（如 20.x）
- **包管理**：推荐使用 **pnpm**（仓库含 `pnpm-lock.yaml`）

## 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 启动后端（使用真实接口时）

后端为独立服务，请先按仓库说明启动：

- 仓库：[WangJian3306/vue3_admin_backend](https://github.com/WangJian3306/vue3_admin_backend)
- 推荐：`docker-compose up --build -d`
- 启动成功后接口基地址一般为 **`http://127.0.0.1:10086`**，Swagger：`http://127.0.0.1:10086/swagger/index.html#/`

### 3. 配置前端环境变量

根目录已提供多环境文件（变量名必须以 `VITE_` 开头）：

| 文件               | 说明                                                                                                 |
| ------------------ | ---------------------------------------------------------------------------------------------------- |
| `.env.development` | 本地开发：通常 `VITE_APP_BASE_API=/api`，`VITE_SERVE=http://127.0.0.1:10086`，由 Vite 代理转发到后端 |
| `.env.test`        | 测试构建：`VITE_APP_BASE_API=/test-api` 等                                                           |
| `.env.production`  | 生产构建：可按部署方式改为完整 API 根地址或反向代理路径                                              |

开发环境示例（可按需修改标题等）：

```env
NODE_ENV = 'development'
VITE_APP_TITLE = '甄选好物后台管理'
VITE_APP_BASE_API = '/api'
VITE_SERVE = 'http://127.0.0.1:10086'
```

代理逻辑见 `vite.config.ts` 中 `server.proxy`：`VITE_APP_BASE_API` 会转发到 `VITE_SERVE`。

### 4. 启动开发服务器

```bash
pnpm dev
```

浏览器访问终端输出的本地地址（一般为 `http://localhost:5173`）。

### 5. 默认账号（以后端为准）

后端默认测试账号通常为：

- 用户名：`admin`
- 密码：`111111`

具体以 [vue3_admin_backend README](https://github.com/WangJian3306/vue3_admin_backend/blob/main/README.md) 为准。

## 构建与预览

```bash
# 生产构建
pnpm build:pro

# 或默认 production 模式
pnpm build

# 测试环境构建
pnpm build:test

# 本地预览构建产物
pnpm preview
```

## 与后端对接说明

1. **基地址**：Axios `baseURL` 使用 `VITE_APP_BASE_API`（见 `src/utils/request.ts`）。
2. **鉴权**：登录成功后会在请求拦截器中携带 `token` 请求头；若个别接口（如文件上传）与后端约定字段名不同，请在对应请求上增加 `headers`。
3. **业务状态码**：该 Go 后端多数情况下 HTTP 状态为 200，业务是否成功需看响应体中的 `code` 等字段；若需统一错误提示，可在响应拦截器中根据 `code` 分支处理（说明见后端仓库 [README](https://github.com/WangJian3306/vue3_admin_backend)）。
4. **跨域**：开发环境通过 Vite 代理；生产环境若前后端不同域，需后端配置 CORS 或使用同源反向代理。

## 其他脚本

```bash
pnpm format   # Prettier 格式化
```

项目使用 [Husky](https://typicode.github.io/husky/)，安装依赖时会执行 `prepare` 钩子（见 `package.json`）。

## 相关链接

- 后端 API（Go）：[vue3_admin_backend](https://github.com/WangJian3306/vue3_admin_backend)
