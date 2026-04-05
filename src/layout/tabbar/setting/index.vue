<template>
  <div class="tabbar_right">
    <!-- 刷新按钮 -->
    <el-button :icon="Refresh" circle @click="updateRefresh"></el-button>
    <!-- 全屏按钮 -->
    <el-button :icon="FullScreen" circle @click="fullScreen"></el-button>
    <!-- placement出现位置 title标题 width宽度 trigger触发方式 content提示内容 -->
    <el-popover
      placement="bottom"
      title="主题设置"
      :width="300"
      trigger="hover"
    >
      <!-- 表单元素 -->
      <el-form>
        <el-form-item label="主题颜色">
          <!-- teleported: 是否将 popover 的下拉列表渲染至 body 下，false的目的是将其渲染只 el-popover 下，防止 el-popover 自动关闭 -->
          <el-color-picker
            v-model="color"
            show-alpha
            :predefine="predefineColors"
            size="small"
            :teleported="false"
            @change="setColor"
          />
        </el-form-item>
        <el-form-item label="暗黑模式">
          <el-switch
            @change="changeDark"
            v-model="dark"
            size="small"
            inline-prompt
            active-icon="MoonNight"
            inactive-icon="Sunny"
          />
        </el-form-item>
      </el-form>
      <template #reference>
        <el-button :icon="Setting" circle></el-button>
      </template>
    </el-popover>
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
defineOptions({ name: "Setting" });
import { useRouter, useRoute } from "vue-router";
import useUserStore from "@/store/modules/user";
import { FullScreen, Refresh, Setting } from "@element-plus/icons-vue";
import useLayOutSettingStore from "@/store/modules/setting";
import { ref } from "vue";
let layOutSettingStore = useLayOutSettingStore();
let userStore = useUserStore();
let $router = useRouter();
let $route = useRoute();
// 收集开关的数据
let dark = ref<boolean>(false);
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
// 颜色组件数据
const color = ref("rgba(255, 69, 0, 0.68)");
const predefineColors = ref([
  "#ff4500",
  "#ff8c00",
  "#ffd700",
  "#90ee90",
  "#00ced1",
  "#1e90ff",
  "#c71585",
  "rgba(255, 69, 0, 0.68)",
  "rgb(255, 120, 0)",
  "hsv(51, 100, 98)",
  "hsva(120, 40, 94, 0.5)",
  "hsl(181, 100%, 37%)",
  "hsla(209, 100%, 56%, 0.73)",
  "#c7158577",
]);

// 暗黑模式切换
const changeDark = () => {
  // 获取 HTML 根节点
  let html = document.documentElement;
  // 判断HTML标间是否有类名dark
  dark.value ? (html.className = "dark") : (html.className = "");
};

// 主题颜色设置
const setColor = () => {
  // 通过js修改根节点的样式属性与属性值
  const html = document.documentElement;
  html.style.setProperty("--el-color-primary", color.value);
};
</script>
<style scoped lang="scss">
.tabbar_right {
  display: flex;
  align-items: center;
}
</style>
