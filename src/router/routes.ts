// 对外暴露配置路由(常量路由)
import type { RouteRecordRaw } from "vue-router";

// 通过控制该路由是否需要在菜单中展示。
export const constRoutes = [
  // 登录
  {
    name: "Login",
    path: "/login",
    component: () => import("@/views/login/index.vue"),
    // 路由源信息
    meta: {
      title: "登录",
      hidden: true,
      icon: "UserFilled",
    },
  },
  // 登陆成功后展示数据的布局页面
  {
    name: "Layout",
    path: "/",
    // 封装成src/layout/index.vue布局组件
    component: () => import("@/layout/index.vue"),
    redirect: "/home", // 重定向到首页
    meta: {
      // title: 'layout',
      hidden: true, // Layout 本身在菜单中隐藏
      // icon: 'Avatar',
    },
    children: [
      {
        path: "/home",
        component: () => import("@/views/home/index.vue"),
        meta: {
          title: "首页",
          hidden: false,
          icon: "HomeFilled",
        },
      },
    ],
  },
  // // 数据大屏
  // {
  //   name: "Screen",
  //   path: "/screen",
  //   component: () => import("@/views/screen/index.vue"),
  //   meta: {
  //     title: "数据大屏",
  //     hidden: false,
  //     icon: "DataAnalysis",
  //   },
  // },
  // 权限管理
  {
    name: "Acl",
    path: "/acl", // 🔺🔺🔺🔺🔺现在acl路由拆出来了，不再是当子组件时候写的path:'acl'，而是需要写完整：'/acl'
    // component: () => import('@/views/acl/index.vue'),   // ❌
    component: () => import("@/layout/index.vue"), // ✅
    redirect: { name: "User" }, // 🍉哦哦确实可以！猜的，果然redirect也可以用name。不用写冗杂的长路径真是太好了。
    meta: {
      title: "权限管理",
      hidden: false,
      icon: "Lock",
    },
    children: [
      {
        name: "User",
        path: "/acl/user",
        component: () => import("@/views/acl/user/index.vue"),
        meta: {
          title: "用户管理",
          hidden: false,
          icon: "User",
        },
      },
      {
        name: "Role",
        path: "/acl/role",
        component: () => import("@/views/acl/role/index.vue"),
        meta: {
          title: "角色管理",
          hidden: false,
          icon: "UserFilled",
        },
      },
      {
        name: "Permission",
        path: "/acl/permission",
        component: () => import("@/views/acl/menu/index.vue"),
        meta: {
          title: "菜单管理",
          hidden: false,
          icon: "Monitor",
        },
      },
    ],
  },
  // 商品管理
  {
    name: "Product",
    path: "/product", // 🔺🔺🔺🔺🔺同理
    // component: () => import('@/views/product/index.vue'),   // ❌
    component: () => import("@/layout/index.vue"), // ✅
    redirect: { name: "Trademark" },
    meta: {
      title: "商品管理",
      hidden: false,
      icon: "Goods",
    },
    children: [
      {
        name: "Trademark", // 本来想叫Brands的，但是后端的权限管理写的就是Trademark，只能跟着改了
        path: "/product/brands",
        component: () => import("@/views/product/trademark/index.vue"),
        meta: {
          title: "品牌管理",
          hidden: false,
          icon: "ShoppingCartFull",
        },
      },
      {
        name: "Attr",
        path: "/product/attr",
        component: () => import("@/views/product/attr/index.vue"),
        meta: {
          title: "属性管理",
          hidden: false,
          icon: "SetUp",
        },
      },
      {
        name: "Spu",
        path: "/product/spu",
        component: () => import("@/views/product/spu/index.vue"),
        meta: {
          title: "SPU管理",
          hidden: false,
          icon: "Calendar",
        },
      },
      {
        name: "Sku",
        path: "/product/sku",
        component: () => import("@/views/product/sku/index.vue"),
        meta: {
          title: "SKU管理",
          hidden: false,
          icon: "Orange",
        },
      },
    ],
  },
  // 404页面
  {
    name: "404",
    path: "/404",
    component: () => import("@/views/404/index.vue"),
    meta: {
      title: "404",
      hidden: true,
      icon: "Histogram",
    },
  },
  //任意路由
  {
    path: "/:pathMatch(.*)*",
    redirect: "/404",
    name: "Any",
    meta: {
      title: "任意路由",
      hidden: true,
      icon: "Histogram",
    },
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
