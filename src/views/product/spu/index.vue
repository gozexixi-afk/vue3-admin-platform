<template>
  <Category :scene="scene"></Category>
  <el-card style="margin: 10px 0px">
    <div v-show="scene == 0">
      <el-button
        type="primary"
        size="default"
        icon="Plus"
        :disabled="categoryStore.c3Id ? false : true"
        @click="addSpu"
        >添加SPU</el-button
      >
      <el-table style="margin: 10px 0px" border :data="records">
        <el-table-column
          label="序号"
          type="index"
          align="center"
          width="80px"
        ></el-table-column>
        <el-table-column label="SPU名称" prop="spuName"></el-table-column>
        <el-table-column
          label="SPU描述"
          prop="description"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column label="SPU操作">
          <template #="{ row, index }">
            <el-button
              type="primary"
              icon="Plus"
              title="添加SKU"
              @click="addSku(row)"
            ></el-button>
            <el-button
              type="warning"
              icon="Edit"
              title="修改SPU"
              @click="updateSpu(row)"
            ></el-button>
            <el-button
              type="info"
              icon="View"
              title="查看SKU列表"
              @click="getSku(row)"
            ></el-button>
            <el-popconfirm
              title="确定删除该SPU吗？"
              @confirm="deleteSpu(row)"
              icon="Delete"
              icon-color="red"
              width="200px"
            >
              <template #reference>
                <el-button
                  type="danger"
                  icon="Delete"
                  title="删除SPU"
                ></el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        v-model:current-page="pageNo"
        v-model:page-size="pageSize"
        :page-sizes="[3, 5, 7, 9]"
        :background="true"
        layout="prev, pager, next, jumper,->,sizes,total "
        :total="pageTotal"
        @current-change="getHasSpu"
        @size-change="changeSize"
      />
    </div>
    <spuForm
      ref="spu"
      v-show="scene == 1"
      @change-scene="changeScene"
    ></spuForm>
    <skuForm
      ref="sku"
      v-show="scene == 2"
      @change-scene="changeScene"
    ></skuForm>
    <!-- 显示所有sku列表的对话框 -->
    <el-dialog v-model="skuListVisible">
      <el-table label-width="auto" label-position="right" :data="skuList">
        <el-table-column
          label="SKU名字"
          align="center"
          prop="skuName"
          width="100px"
        ></el-table-column>
        <el-table-column
          label="SKU价格"
          align="center"
          prop="price"
          width="100px"
        ></el-table-column>
        <el-table-column
          label="SKU重量"
          align="center"
          prop="weight"
          width="100px"
        ></el-table-column>
        <el-table-column label="SKU图片" align="center">
          <template #="{ row }">
            <img :src="row.skuDefaultImg" alt="sku图片" style="width: 100px" />
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </el-card>
</template>

<script setup lang="ts">
defineOptions({ name: "SPU" });
//引入仓库
import { reqHasSpu } from "@/api/product/spu";
import type {
  Records,
  SkuData,
  SpuData,
  SpuResponseData,
  SkuInfoListResponseData,
} from "@/api/product/spu/type";
import { reqSkuInfoList, reqDeleteSpu } from "@/api/product/spu";
import useCategoryStore from "@/store/modules/category";
import { ref, watch, nextTick, onBeforeMount } from "vue";
import skuForm from "./skuForm.vue";
import spuForm from "./spuForm.vue";
import { storeToRefs } from "pinia";
import { ElMessage } from "element-plus";
//场景数值0:显示已有spu 1：添加或修改已有spu 2：添加sku
let scene = ref<number>(0);
//分页默认页码
let pageNo = ref<number>(1);
//每一页展示几条数据
let pageSize = ref<number>(3);
//分页器总页数
let pageTotal = ref<number>(0);
let categoryStore = useCategoryStore();
//已有的spu数组
let records = ref<Records>([]);
//获取子组件实例spu
let spu = ref<any>();
let sku = ref<any>();
//根据spu的id获取sku列表
let skuList = ref<SkuData[]>([]);
let skuListVisible = ref<boolean>(false);
//监听三级分类id变化
watch(
  () => categoryStore.c3Id,
  () => {
    //保证有三级id才发请求
    if (!categoryStore.c3Id) return;
    getHasSpu();
  },
);
//获取某三级分类下已有的spu
const getHasSpu = async (pager = 1) => {
  //修改当前页码(不带参数默认第一页)
  pageNo.value = pager;
  let result: SpuResponseData = await reqHasSpu(
    pageNo.value,
    pageSize.value,
    categoryStore.c3Id,
  );
  if (result.code == 200) {
    records.value = result.data.records;
    pageTotal.value = result.data.total;
  }
};
//分页器下拉菜单变化时触发
const changeSize = () => {
  getHasSpu();
};
//添加新的spu按钮
const addSpu = () => {
  scene.value = 1;
  // console.log(categoryStore.c3Id)
  // 点击添加SPU按钮，调用子组件的方法初始化数据
  spu.value?.initAddSpu(categoryStore.c3Id);
};
//子组件spuform绑定的自定义事件：子组件通知父组件切换场景为0
const changeScene = (obj: any) => {
  //子组件点击取消切换到场景0
  scene.value = obj.flag;
  // 再次获取所有的数据
  // if (obj.params == 'update') {
  getHasSpu(pageNo.value);
  // } else {
  //   getHasSpu();
  // }
};
const updateSpu = async (row: SpuData) => {
  scene.value = 1;
  console.log(row);
  // 关键：等待DOM更新完成（nextTick）
  await nextTick();
  console.log(111, row);
  spu.value.init(row);
  // //再次获取所有的数据
  // getHasSpu();
};
//添加sku按钮
const addSku = (row: SkuData) => {
  scene.value = 2;
  sku.value.initSkuData(categoryStore.c1Id, categoryStore.c2Id, row);
};
//查看sku数据
const getSku = async (row: SpuData) => {
  const result: SkuInfoListResponseData = await reqSkuInfoList(
    row.id as number,
  );
  if (result.code === 200) {
    skuList.value = result.data;
    // 显示对话框
    skuListVisible.value = true;
  }
};
// 点击删除按钮（“删除SPU”）
async function deleteSpu(row: SpuData) {
  let res = await reqDeleteSpu(row.id as number);
  if (res.code === 200) {
    ElMessage.success("删除SPU成功");
    // 重新获取SPU列表
    getHasSpu();
  } else {
    ElMessage.error("删除SPU失败：" + res.message);
  }
}
//路由组件销毁前，清空仓库关于分类的数据
// onBeforeMount(() => {
//   categoryStore.$reset();
// })
</script>
<script lang="ts">
export default {
  name: "SPU",
};
</script>
<style scoped></style>
