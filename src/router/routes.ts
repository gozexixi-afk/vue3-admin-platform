// 对外暴露配置路由(常量路由)
import type { RouteRecordRaw } from "vue-router";

// 通过控制该路由是否需要在菜单中展示。
export const constRoutes = [
  // 登录
  {
    name: "Login",
    path: "/login",
    component: () => import("@/views/login/index.vue"),
    // meta: {
    //   title: '登录',
    //   hidden: true,
    //   icon: 'UserFilled',
    // },
  },
  // 登陆成功后展示数据的布局页面
  {
    name: "Layout",
    path: "/",
    component: () => import("@/views/home/index.vue"),
    // 封装成src/layout/index.vue布局组件
    // component: () => import('@/layout/index.vue'),
    // redirect: '/home', // 重定向到首页
    // meta: {
    //   title: 'layout',
    //   hidden: true, // Layout 本身在菜单中隐藏
    //   icon: 'Avatar',
    // },
  },
  // 404页面
  {
    name: "404",
    path: "/404",
    component: () => import("@/views/404/index.vue"),
    meta: {
      title: "404 Not Found(っ °Д °;)っ",
      hidden: true,
      icon: "DocumentDeleted",
    },
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/404",
    name: "Any",
  },
];

// // 任意路由(🔺注意是一个对象，不是一个数组)
// export const anyRoute = {
// 	name: 'Any',
// 	path: '/:pathMatch(.*)*',
// 	redirect: '/404',
// 	meta: {
// 		title: '任意路由重定向404',
// 		hidden: true,
// 		icon: 'Promotion',
// 	},
// };
