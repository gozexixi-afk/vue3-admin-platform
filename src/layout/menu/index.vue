<template>
  <!-- <div> -->
  <template v-for="item in menuList" :key="item.path">
    <template v-if="!item.children">
      <el-menu-item
        v-if="!item.meta.hidden"
        :index="item.path"
        @click="goRoute"
      >
        <!-- 图标 -->
        <el-icon>
          <component :is="item.meta.icon"></component>
        </el-icon>
        <template #title>
          <span>{{ item.meta.title }}</span>
        </template>
      </el-menu-item>
    </template>
    <template v-if="item.children && item.children.length == 1">
      <el-menu-item
        v-if="!item.children[0].meta.hidden"
        :index="item.children[0].path"
        @click="goRoute"
      >
        <el-icon>
          <component :is="item.children[0].meta.icon"></component>
        </el-icon>
        <template #title>
          <span>{{ item.children[0].meta.title }}</span>
        </template>
      </el-menu-item>
    </template>
    <el-sub-menu
      :index="item.path"
      v-if="item.children && item.children.length > 1"
    >
      <template #title>
        <el-icon>
          <component :is="item.meta.icon"></component>
        </el-icon>
        <span>{{ item.meta.title }}</span>
      </template>
      <!-- 递归组件---》遍历多层子路由 -->
      <Menu :menuList="item.children"></Menu>
    </el-sub-menu>
  </template>
  <!-- </div> -->
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
let $router = useRouter();
//获取父组件传递的全部路由数组
defineProps(["menuList"]);
//点击菜单的回调
const goRoute = (vc: any) => {
  $router.push(vc.index);
};
</script>
<!-- 递归组件必须有名字 -->
<script lang="ts">
export default {
  name: "Menu",
};
</script>
<style scoped></style>
