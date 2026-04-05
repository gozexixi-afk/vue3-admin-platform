<template>
  <div class="tabbar_left">
    <el-icon style="margin-right: 10px" @click="changeIcon">
      <component :is="LayOutSettingStore.fold ? 'Fold' : 'Expand'"></component>
    </el-icon>
    <!-- 面包屑 -->
    <el-breadcrumb :separator-icon="ArrowRight">
      <el-breadcrumb-item
        v-for="(item, index) in $route.matched"
        :key="index"
        v-show="item.meta.title"
        :to="item.path"
      >
        <!-- 图标 -->
        <el-icon style="margin: 0px 2px">
          <component :is="item.meta.icon"></component>
        </el-icon>
        <span>{{ item.meta.title }}</span>
      </el-breadcrumb-item>
    </el-breadcrumb>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router";
import { ArrowRight } from "@element-plus/icons-vue";
import useLayOutSettingStore from "@/store/modules/setting";
//获取layout相关的仓库
let LayOutSettingStore = useLayOutSettingStore();
let $route = useRoute();
//点击图标方法
const changeIcon = () => {
  LayOutSettingStore.fold = !LayOutSettingStore.fold;
};
</script>
<script lang="ts">
export default {
  name: "Breadcrumb",
};
</script>
<style scoped lang="scss">
.tabbar_left {
  display: flex;
  align-items: center;
  margin-left: 20px;
}
</style>
