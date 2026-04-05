<template>
  <div class="tabbar_right">
    <!-- 刷新按钮 -->
    <el-button :icon="Refresh" circle @click="updateRefresh"></el-button>
    <!-- 全屏按钮 -->
    <el-button :icon="FullScreen" circle @click="fullScreen"></el-button>
    <el-button :icon="Setting" circle></el-button>
    <img
      :src="userStore.avatar"
      style="width: 24px; height: 24px; margin: 0px 10px; border-radius: 50%"
    />
    <el-dropdown>
      <span class="el-dropdown-link">
        {{ userStore.username }}
        <el-icon class="el-icon--right">
          <arrow-down />
        </el-icon>
      </span>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from "vue-router";
import useUserStore from "@/store/modules/user";
import { FullScreen, Refresh, Setting } from "@element-plus/icons-vue";
import useLayOutSettingStore from "@/store/modules/setting";
let layOutSettingStore = useLayOutSettingStore();
let userStore = useUserStore();
let $router = useRouter();
let $route = useRoute();
//刷新按钮点击回调
const updateRefresh = () => {
  layOutSettingStore.refresh = !layOutSettingStore.refresh;
};
//全屏按钮点击回调
const fullScreen = () => {
  //dom对象的一个属性：可以用来判断当前是不是全屏模式【全屏：true，不是全屏：false】
  let full = document.fullscreenElement;
  //切换全屏
  if (!full) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
};
//退出登录
const logout = async () => {
  //1.向服务器发送请求{退出登陆接口}
  //2.仓库中相关数据清空
  await userStore.userLogout();
  //3.跳转到登录页面,下次登录自动跳转到上次使用的页面
  $router.push({ path: "/login", query: { redirect: $route.path } });
};
</script>
<script lang="ts">
export default {
  name: "Setting",
};
</script>
<style scoped lang="scss">
.tabbar_right {
  display: flex;
  align-items: center;
}
</style>
