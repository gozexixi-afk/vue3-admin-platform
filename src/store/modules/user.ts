//创建用户相关小仓库
import { defineStore } from "pinia";
//引入接口
import { reqLogin, reqUserInfo, reqLogout } from "@/api/user";
//引入数据类型
import type {
  LoginFormData,
  ResponseDate,
  LoginResponseData,
  UserInfoResponseData,
} from "@/api/user/type";
import type { UserState } from "./types/type";
//引入操作本地存储的工具方法
import { SET_TOKEN, GET_TOKEN, REMOVE_TOKEN } from "@/utils/token";
//引入常量路由
import { constRoutes } from "@/router/routes";
//创建用户小仓库
let useUserStore = defineStore("User", {
  //小仓库存储数据地方
  state: (): UserState => {
    return {
      token: GET_TOKEN(), //用户唯一标识token
      menuRoutes: constRoutes, //仓库存储生成的菜单需要的数组(路由)
      username: "",
      avatar: "",
    };
  },
  //异步|逻辑
  actions: {
    //用户登录方法
    async userLogin(data: LoginFormData) {
      //登录请求
      let result: LoginResponseData = await reqLogin(data);
      // console.log(result)
      if (result.code == 200) {
        //pinia仓库存储token
        //由于pinia|vuex存储数据利用js对象
        this.token = result.data as string;
        //本地存储持久化存储
        // localStorage.setItem('TOKEN', (result.data.token as string));
        SET_TOKEN(result.data as string);
        //确保当前async函数返回一个成功promise对象
        return "ok";
      } else {
        //@ts-ignore
        return Promise.reject(new Error(result.message));
      }
    },
    //获取用户信息
    async userInfo() {
      //获取用户信息存储到仓库中
      let result: UserInfoResponseData = await reqUserInfo();
      // console.log(result)
      //如果获取用户信息成功,存储用户信息
      if (result.code === 200) {
        this.username = result.data.name;
        this.avatar = result.data.avatar;
        // TODO: 根据 roles/routes/buttons 等动态生成菜单路由
        return "ok";
      } else {
        return Promise.reject("获取用户信息失败");
      }
    },
    //用户退出登录
    async userLogout() {
      //退出登录请求
      let result: any = await reqLogout();
      if (result.code == 200) {
        //目前没有相关接口（通知服务器token失效）
        this.token = "";
        this.avatar = "";
        this.username = "";
        REMOVE_TOKEN();
        return "ok";
      } else {
        return Promise.reject(new Error(result.message));
      }
    },
  },
  getters: {},
});
export default useUserStore;
