<template>
  <div>
    <h1>测试axios</h1>
  </div>
  <SvgIcon name="home" color="blue" width="30px" height="30px"></SvgIcon>
  router-view
  <router-view></router-view>
</template>

<script lang="ts" setup>
import { reqLogin } from "./api/user";
import { onMounted } from "vue";
import type router from "./router";
onMounted(() => {
  reqLogin({
    username: "admin",
    password: "111111",
  });
});
</script>

<style lang="scss" scoped>
div {
  // 必须用 {} 包裹样式规则
  h2 {
    color: red;
  }
}
</style>
