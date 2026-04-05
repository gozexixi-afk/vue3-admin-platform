<template>
  <!-- 展示和消失添加过渡动画。（要说的话确实高级很多） -->
  <router-view v-slot="{ Component }">
    <transition name="fade">
      <!-- 渲染layout一级路由组件的子组件 -->
      <component :is="Component" v-if="flag" />
    </transition>
  </router-view>
</template>

<script setup lang="ts">
import useLayOutSettingStore from "@/store/modules/setting";
import { nextTick, ref, watch } from "vue";
let layOutSettingStore = useLayOutSettingStore();
//控制组件是否重建
let flag = ref(true);
//监听仓库内部数据是否发生变化
watch(
  () => layOutSettingStore.refresh,
  () => {
    //点击刷新：路由组件销毁
    flag.value = false;
    //nextTick保证响应式数据发生变化dom更新完毕
    nextTick(() => {
      flag.value = true;
    });
  },
);
</script>
<script lang="ts">
export default {
  name: "Main",
};
</script>
<style scoped>
.fade-enter-from {
  opacity: 0;
  transform: scale(0);
}

.fade-enter-active {
  transition: all 0.5s ease;
}

.fade-enter-to {
  opacity: 1;
  transform: scale(1);
}
</style>
