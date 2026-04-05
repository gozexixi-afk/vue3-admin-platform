//路由鉴权 鉴权，项目当中路由能不能被访问的权限设置（某一个路由什么条件下可以访问）
import router from "./router";
//引入用户仓库
import useUserStore from "./store/modules/user";
import pinia from "./store";
// 引入进度条
// @ts-ignore
import NProgress from "nprogress";
// 引入进度条样式(必需)(如果要改进度条样式也可以直接进去源码改，找#nprogress .bar)
import "nprogress/nprogress.css";

//引入用户配置
import setting from "./setting";
// 关闭进度条附带的页面右上角转不停的蓝色小圈
NProgress.configure({ showSpinner: false });

// let userStore =useUserStore(pinia);失去响应式
//全局守卫：项目中任意路由的切换都会触发
//全局前置守卫   因为await userStore.userInfo();所以参数加上async（userInfo是异步函数返回promise对象）
router.beforeEach(async (to, from, next) => {
  //路由切换时自动更改标签页标题
  document.title = `${setting.title}- ${to.meta.title}`;
  //to要访问那个路由
  //from从那个路由来
  //next路由放行函数
  NProgress.start();
  // 在跳转之前初始环境准备完毕，在路由守卫中引入时可以的
  // let userstore = useUserStore();
  // console.log(userstore)
  // 在守卫函数内部获取 store 实例，确保响应式
  const userStore = useUserStore(pinia);
  const token = userStore.token;

  if (token) {
    if (to.path == "/login") {
      next({ path: "/" });
    } else {
      // 虽然存有token，但是比如是关掉浏览器再开的，则store中的用户信息是空的（比如用户名和头像）；
      //虽然能进首页之类的但是用户信息空，所以需要再判断一下、没有就请求信息！！！
      // 即如果没有用户信息，则需要在守卫中发送请求直到获取了用户信息再放行！
      if (!userStore.username) {
        try {
          //获取用户信息
          await userStore.userInfo();
          next();
        } catch (error) {
          //token过期：获取不了用户信息
          //用户手动修改本地存储token
          //退出登录-》清除相关信息
          await userStore.userLogout();
          next({ path: "/login", query: { rediect: to.path } });
        }
      } else {
        next();
      }
    }
  } else {
    if (to.path == "/login") {
      next();
    } else {
      next({ path: "/login" });
    }
  }
});
//全局后置守卫
router.afterEach((to, from) => {
  NProgress.done();
});
//任意路由切换进度条nprogress NProgress.start();NProgress.done();
//路由鉴权（路由组件访问权限问题）
// 全部路由组件:
// Login Layout 404 Any
// Layout: Home Screen Acl(User,Role,Permission) Product(Trademark,Attr,Spu,Sku)
// 鉴权逻辑：
// 用户未登录：只能访问login，而且redirect指向目的路由(比如screen)
// 用户已登录：不可以访问login，其它都可以
