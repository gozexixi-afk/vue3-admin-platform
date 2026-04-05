import { createApp } from "vue";
import App from "@/App.vue";
//引入element-plus
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
//配置element国际化
import zhCn from "element-plus/es/locale/lang/zh-cn";
//获取环境变量
//console.log(import.meta.env);
//svg插件的配置代码
// @ts-ignore
import "virtual:svg-icons-register";
//引入全局模板样式
import "@/assets/styles/index.scss";
const app = createApp(App);
// //svgicon组件的全局注册====>组件数量多这样麻烦，改为自定义组件的方式
// import SvgIcon from '@/components/SvgIcon/index.vue';
// app.component('SvgIcon', SvgIcon);
//svgicon改为自定义组件的方式
import gloablComponent from "./components/index";
//引入路由
import router from "@/router";
import pinia from "@/store";
//引入路由鉴权
import "./permission";
//引入暗黑模式
import "element-plus/theme-chalk/dark/css-vars.css";
//安装element-plus
//app.use(ElementPlus);
app.use(ElementPlus, {
  locale: zhCn, //国际化配置
});
app.use(gloablComponent);
//注册模板路由
app.use(router);
app.use(pinia);
app.mount("#app");
