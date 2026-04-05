//小仓库：layout组件相关配置仓库
import { defineStore } from "pinia";
let useLayOutSettingStore = defineStore("SettingStore", {
  state: () => {
    return {
      fold: false, //用户控制菜单折叠还是收起控制
      refresh: false, //用户控制main组件的刷新
    };
  },
});
export default useLayOutSettingStore;
