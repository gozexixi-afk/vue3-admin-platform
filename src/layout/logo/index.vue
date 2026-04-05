<template>
  <div class="logo" v-if="!setting.logoHidden">
    <img :src="setting.logo" alt="" />
    <p>{{ setting.title }}</p>
  </div>
</template>

<script setup lang="ts">
//引入设置标题与logo
import setting from "@/setting";
</script>
<script lang="ts">
export default {
  name: "Logo",
};
</script>
<style scoped lang="scss">
.logo {
  width: 100%;
  height: $base-menu-logo-height;
  color: #fff;
  display: flex;
  align-items: center; // 竖直对齐

  img {
    width: 50px;

    &.fold {
      width: 40px;
      margin-left: -9px;
    }
  }

  p {
    margin-left: 10px;
    font-size: $base-logo-title-size;
    white-space: nowrap; // 为了后面菜单打开/收起时候logo的文字不会换行(虽然只看得见0.几秒)
  }
}
</style>
