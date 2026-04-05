// vite提供了loadEnv方法用于加载对应环境下的变量
import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
//配置src
import { resolve } from "path";
import path from "path";
// 引入 SVG 插件
import { createSvgIconsPlugin } from "vite-plugin-svg-icons";
/// <reference types="vite/client" />
// mock配置
// import { UserConfigExport,ConfigEnv } from 'vite';
import { viteMockServe } from "vite-plugin-mock";

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  // 🍉取各种环境下对应的变量,参数一是defineConfig的参数mode,参数二是项目的根目录(vite的process模块提供了process.cwd())
  let env = loadEnv(mode, process.cwd());
  return {
    plugins: [
      vue(),
      // 配置 SVG 图标
      createSvgIconsPlugin({
        // 指定需要缓存的图标文件夹（必须在 src/assets 下创建 icons 文件夹）
        iconDirs: [path.resolve(process.cwd(), "src/assets/icons")],
        // 指定 symbolId 格式
        symbolId: "icon-[dir]-[name]",
      }),
      // 配置mock插件
      viteMockServe({
        mockPath: "mock",
        enable: command === "serve", // 保证开发阶段可以使用mock接口
      }),
    ],
    resolve: {
      alias: {
        "@": resolve(__dirname, "src"),
      },
      extensions: [".js", ".ts", ".vue"],
    },
    // 配置全局样式变量
    css: {
      preprocessorOptions: {
        scss: {
          // 使用现代的 @use 语法代替 @import
          additionalData: `@use "@/assets/styles/variables.scss" as *;`,
        },
        // 如果用到了less和stylus可以如下配置：
        // less: {
        // 	javascriptEnabled: true,
        // 	additionalData: `@use "@/assets/styles/variables.less" as *;`,
        // },
        // stylus: {
        // 	additionalData: `@use "@/assets/styles/variables.styl" as *;`,
        // },
      },
    },
    // 🍉配置跨域
    server: {
      proxy: {
        // 即VITE_APP_BASE_API
        // 开发环境下关键字(关键路径?)为/api,
        // 生产环境下关键字为http://127.0.0.1:10086(直接上后端地址)(实际生产环境不用这么麻烦因为前后端同个地址同个端口),
        // 测试环境下关键字为/test-api,
        // 所以不用一个个写如：'/api': {}，可以直接：
        [env.VITE_APP_BASE_API]: {
          // 🍰获取数据的服务器地址
          target: env.VITE_SERVE, // 🔺写成server了...然后卡大半天怀疑人生...
          // 🍰是否需要代理跨域
          changeOrigin: true,
          // 🍰路径重写(🔺注意不是`^/${...}`！！！VITE_APP_BASE_API自带`/`来着！！！)
          rewrite: (path) =>
            path.replace(new RegExp(`^${env.VITE_APP_BASE_API}`), ""),
        },
      },
    },
  };
});
