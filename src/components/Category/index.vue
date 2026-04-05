<template>
  <!-- 三级分类全局组件 -->
  <el-card>
    <el-form :inline="true">
      <el-form-item label="一级分类">
        <el-select
          placeholder="请选择"
          v-model="categoryStore.c1Id"
          :disabled="scene == 0 ? false : true"
        >
          <el-option
            v-for="c1 in categoryStore.c1Arr"
            :key="c1.id"
            :label="c1.name"
            :value="c1.id"
            @click="handler"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="二级分类">
        <el-select
          placeholder="请选择"
          v-model="categoryStore.c2Id"
          :disabled="scene == 0 ? false : true"
        >
          <el-option
            v-for="c2 in categoryStore.c2Arr"
            :key="c2.id"
            :label="c2.name"
            :value="c2.id"
            @click="handler2"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="三级分类">
        <el-select
          placeholder="请选择"
          v-model="categoryStore.c3Id"
          :disabled="scene == 0 ? false : true"
        >
          <el-option
            v-for="c3 in categoryStore.c3Arr"
            :key="c3.id"
            :label="c3.name"
            :value="c3.id"
          ></el-option>
        </el-select>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup lang="ts">
defineOptions({ name: "Category" });
import useCategoryStore from "@/store/modules/category";
//引入分类接口
import { onMounted } from "vue";
let categoryStore = useCategoryStore();
onMounted(() => {
  //获取一级分类数组
  getC1();
});
const getC1 = () => {
  categoryStore.getC1();
};
//一级分类下拉菜单change事件
const handler = () => {
  //通知仓库获取二级分类数据
  categoryStore.getC2();
  //二三级分类清空
  categoryStore.c2Id = "";
  categoryStore.c3Id = "";
  categoryStore.c2Arr = [];
};
const handler2 = () => {
  categoryStore.getC3();
  categoryStore.c3Id = "";
};
//接受父组件传递过来的scene
defineProps(["scene"]);
</script>
<script lang="ts">
export default {
  name: "Category",
};
</script>
<style scoped>
.el-select {
  --el-select-width: 220px;
}
</style>
