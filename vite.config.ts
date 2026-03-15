import { defineConfig } from "vite";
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
// export default defineConfig({
//   plugins: [vue(),
//   // 配置 SVG 图标
//   createSvgIconsPlugin({
//     // 指定需要缓存的图标文件夹（必须在 src/assets 下创建 icons 文件夹）
//     iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
//     // 指定 symbolId 格式
//     symbolId: 'icon-[dir]-[name]',
//   }),

//   ],
//   resolve: {
//     alias: {
//       "@": resolve(__dirname, "src"),
//     },
//     extensions: [".js", ".ts", ".vue"],
//   },
//   // 配置全局样式变量
//   css: {
//     preprocessorOptions: {
//       scss: {
//         // 使用现代的 @use 语法代替 @import
//         additionalData: `@use "@/assets/styles/variables.scss" as *;`,
//       },
//       // 如果用到了less和stylus可以如下配置：
//       // less: {
//       // 	javascriptEnabled: true,
//       // 	additionalData: `@use "@/assets/styles/variables.less" as *;`,
//       // },
//       // stylus: {
//       // 	additionalData: `@use "@/assets/styles/variables.styl" as *;`,
//       // },
//     },
//   },
// });
export default defineConfig(({ command }) => {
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
  };
});
