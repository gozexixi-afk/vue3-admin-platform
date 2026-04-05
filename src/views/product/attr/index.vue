<template>
  <Category :scene="scene"></Category>
  <el-card style="margin: 10px 0px">
    <div v-show="scene == 0">
      <el-button
        type="primary"
        size="default"
        icon="Plus"
        :disabled="categoryStore.c3Id ? false : true"
        @click="addAttr"
        >添加平台属性</el-button
      >
      <el-table border style="margin: 10px 0px" :data="attrArr">
        <el-table-column
          label="序号"
          type="index"
          align="center"
          width="80px"
        ></el-table-column>
        <el-table-column
          label="属性名称"
          width="120px"
          prop="attrName"
        ></el-table-column>
        <el-table-column label="属性值名称">
          <template #="{ row, $index }">
            <el-tag
              style="margin: 5px"
              v-for="(item, index) in row.attrValueList"
              :key="item.id"
              >{{ item.valueName }}</el-tag
            >
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120px">
          <template #="{ row, $index }">
            <el-button
              type="primary"
              size="small"
              icon="Edit"
              @click="updateAttr(row)"
            ></el-button>

            <el-popconfirm
              :title="`您确定要删除${row.attrName}`"
              @confirm="deleteAttr(row.id)"
            >
              <template #reference>
                <el-button type="danger" size="small" icon="Delete"></el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div v-show="scene == 1">
      <el-form :inline="true">
        <el-form-item label="属性名称">
          <el-input
            placeholder="请输入属性名称"
            v-model="attrParams.attrName"
          ></el-input>
        </el-form-item>
      </el-form>
      <el-button
        type="primary"
        size="default"
        icon="Plus"
        :disabled="attrParams.attrName ? false : true"
        @click="addAttrValue"
        >添加属性值</el-button
      >
      <el-button type="primary" size="default">取消</el-button>
      <el-table
        border
        style="margin: 10px 0px"
        :data="attrParams.attrValueList"
      >
        <el-table-column
          label="序号"
          width="80px"
          type="index"
          align="center"
        ></el-table-column>
        <el-table-column label="属性值名称" prop="valueName">
          <template #="{ row, $index }">
            <el-input
              :ref="(vc: any) => (inputArr[$index] = vc)"
              v-model="row.valueName"
              placeholder="请输入属性值名称"
              v-if="row.flag"
              @blur="toLook(row, $index)"
            ></el-input>
            <div v-else @click="toEdit(row, $index)">{{ row.valueName }}</div>
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #="{ row, $index }">
            <el-button
              type="danger"
              size="small"
              icon="Delete"
              @click="attrParams.attrValueList.splice($index, 1)"
            ></el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-button
        type="primary"
        icon="Document"
        @click="saveAttr"
        :disabled="attrParams.attrValueList.length > 0 ? false : true"
      >
        保存
      </el-button>
      <el-button type="primary" icon="CircleClose" @click="scene = 0">
        取消
      </el-button>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import { watch, reactive, ref, nextTick, onBeforeMount, onMounted } from "vue";
import { reqAddOrUpdateAttr, reqAttr, reqDeleteAttr } from "@/api/product/attr";
import type {
  Attr,
  AttrResponseData,
  AttrValue,
} from "@/api/product/attr/type";
import useCategoryStore from "@/store/modules/category";
import { ElMessage } from "element-plus";
let categoryStore = useCategoryStore();
//存储已有属性与属性值
let attrArr = reactive<Attr[]>([]);
//card组件内容切换
let scene = ref<number>(0); //为0显示table 为1显示添加与修改
//控制编辑与查看模式的切换
let flag = ref<boolean>(true);
//收集新增属性的数据
let attrParams = reactive<Attr>({
  attrName: "",
  attrValueList: [],
  categoryId: "", // 三级分类的id
  categoryLevel: 3, //三级分类
});
// 存储el-input实例
let inputArr = ref<any>([]);

// 获取属性列表到AttrList中
async function getAttr() {
  //清空上一次的数据
  attrArr.length = 0;
  //保证有三级分类才发请求
  if (!categoryStore.c3Id) return;
  //获取分类id
  const { c1Id, c2Id, c3Id } = categoryStore;
  let result: AttrResponseData = await reqAttr(c1Id, c2Id, c3Id);
  if (result.code == 200) {
    Object.assign(attrArr, result.data);
  } else {
    ElMessage.error("获取属性数据失败！" + result.message);
  }
}
watch(
  () => categoryStore.c3Id,
  async () => {
    // //清空上一次的数据
    // attrArr.length = 0
    // //保证有三级分类才发请求
    // if (!categoryStore.c3Id) return;

    // //获取分类id
    // const { c1Id, c2Id, c3Id } = categoryStore;
    // let result: AttrResponseData = await reqAttr(c1Id, c2Id, c3Id)
    // if (result.code == 200) {
    //   Object.assign(attrArr, result.data);
    // }
    if (categoryStore.c3Id) {
      getAttr();
    }
  },
);
//添加属性
const addAttr = () => {
  //先清空数据
  Object.assign(attrParams, {
    attrName: "",
    attrValueList: [],
    categoryId: categoryStore.c3Id, // 三级分类的id
    categoryLevel: 3, //三级分类
  });
  scene.value = 1;
};
//修改属性
const updateAttr = (row: Attr) => {
  scene.value = 1;
  //将已有属性对象赋值给attrparams对象 浅拷贝
  // Object.assign(attrParams, row);
  Object.assign(attrParams, JSON.parse(JSON.stringify(row)));
};
//scene==1时添加属性按钮
const addAttrValue = () => {
  //点击按钮像数组添加属性值对象
  attrParams.attrValueList.push({
    valueName: "",
    flag: true,
  });
  nextTick(() => {
    inputArr.value[attrParams.attrValueList.length - 1].focus();
  });
};
// 点击了"保存"按钮
const saveAttr = async () => {
  //发请求
  let result: any = await reqAddOrUpdateAttr(attrParams);
  if (result.code === 200) {
    ElMessage.success(`${attrParams.id ? "修改" : "添加"}属性成功！`);
    scene.value = 0;
    getAttr();
  } else {
    ElMessage({
      type: "error",
      message: attrParams.id ? "修改失败！" : "添加失败！",
    });
  }
};
//失去焦点
const toLook = async (row: AttrValue, $index: number) => {
  //非法情况1
  if (row.valueName.trim() == "") {
    //删除对应数据
    attrParams.attrValueList.splice($index, 1);
    ElMessage({
      type: "error",
      message: "属性名不能为空",
    });
    return;
  }
  //非法情况2
  let repeat = attrParams.attrValueList.find((item) => {
    if (item != row) {
      return item.valueName === row.valueName;
    }
  });
  if (repeat) {
    attrParams.attrValueList.splice($index, 1);
    ElMessage({
      type: "error",
      message: "属性名不能重复",
    });
    return;
  }
  row.flag = false;
};
const toEdit = (row: AttrValue, $index: number) => {
  row.flag = true;
  nextTick(() => {
    inputArr.value[$index]?.focus();
  });
};
//删除已有属性
const deleteAttr = async (id: number) => {
  let result: any = await reqDeleteAttr(id);
  if (result.code == 200) {
    ElMessage({
      type: "success",
      message: "删除成功",
    });
    //显示剩余的数据
    getAttr();
  } else {
    ElMessage({
      type: "error",
      message: "删除失败",
    });
  }
};
//路由组件销毁时，将仓库分类相关数据删除
onBeforeMount(() => {
  categoryStore.$reset();
});
</script>
<script lang="ts">
export default {
  name: "Attr",
};
</script>
<style scoped></style>
