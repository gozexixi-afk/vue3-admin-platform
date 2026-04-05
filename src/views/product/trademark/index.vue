<template>
  <el-card class="box-card">
    <!-- 添加按钮 -->
    <el-button type="primary" size="default" icon="Plus" @click="addTrademark"
      >添加品牌</el-button
    >
    <!-- 表单 -->
    <!-- 
      table {
        border纵向带边框
      }
        table-column{
          label列表标题
          align对齐方式
          width宽度，默认均分
          type selection多选框 index索引 expand可展开的按钮
          prop列对应的字段名
          默认展示数据是div  
            可以使用插槽{ <template #="{row,$index}">   row数据对象
                       eg.     <h1>{{row}}</h1>
                         </template>
}
}
-->
    <el-table border stripe style="margin: 10px 0px" :data="trademarkArr">
      <el-table-column
        label="序号"
        align="center"
        width="80px;"
        type="index"
      ></el-table-column>
      <el-table-column
        label="品牌名称"
        align="center"
        prop="tmName"
      ></el-table-column>
      <el-table-column label="品牌LOGO" align="center">
        <template #="{ row, $index }">
          <img :src="row.logoUrl" height="100px;" alt="图片缺失" />
        </template>
      </el-table-column>
      <el-table-column lable="品牌操作">
        <template #="{ row, $index }">
          <!-- row是对应的行的数据 -->
          <el-button
            type="primary"
            size="small"
            icon="Edit"
            @click="updateTrademark(row)"
          ></el-button>

          <el-popconfirm
            :title="`您确定要删除${row.tmName}吗?`"
            width="200px"
            icon="Delete"
            @confirm="removeTrademark(row.id)"
          >
            <template #reference>
              <el-button type="danger" size="small" icon="Delete"></el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页器
      pagination
        v-model:current-page设置分页器当前页码
        v-model:page-size设置每一个展示数据条数
        page-sizes设置下拉菜单数据 
        size分页大小(小型分页，默认false)
        background按钮背景颜色
        layout设置分页器子组件布局的调整 ->将后面的组件放到右侧
        disabled是否禁用分页
    -->
    <el-pagination
      v-model:current-page="pageNo"
      v-model:page-size="limit"
      :page-sizes="[3, 5, 7, 9]"
      :background="true"
      layout=" prev, pager, next, jumper ,->,sizes, total"
      :total="total"
      @current-change="getHasTrademark"
      @size-change="sizeChange"
    />
    <!-- :pageCount="9" -->
  </el-card>
  <!-- 对话框组件：在添加品牌与修改已有业务时使用 -->
  <!-- v-model控制显示隐藏 title设置对话框左上角标题 -->
  <el-dialog
    v-model="dialogFormVisible"
    :title="trademarkParams.id ? '修改品牌' : '添加品牌'"
  >
    <el-form
      style="width: 80%"
      :model="trademarkParams"
      :rules="rules"
      ref="formRef"
    >
      <el-form-item label="品牌名称" label-width="100px" prop="tmName">
        <el-input
          placeholdor="请您输入品牌名称"
          v-model="trademarkParams.tmName"
        ></el-input>
      </el-form-item>
      <el-form-item label="品牌LOGO" label-width="100px" prop="logoUrl">
        <el-upload
          class="avatar-uploader"
          action="/api/admin/product/fileUpload"
          :show-file-list="false"
          :headers="uploadHeaders"
          :on-success="handleAvatarSuccess"
          :before-upload="beforeAvatarUpload"
        >
          <img
            v-if="trademarkParams.logoUrl"
            :src="trademarkParams.logoUrl"
            class="avatar"
          />
          <el-icon v-else class="avatar-uploader-icon">
            <Plus />
          </el-icon>
        </el-upload>
      </el-form-item>
    </el-form>
    <!-- 具名插槽：footer -->
    <template #footer>
      <el-button type="primary" size="default" @click="cancel">取消</el-button>
      <el-button type="primary" size="default" @click="confirm">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
defineOptions({ name: "Trademark" });
import useUserStore from "@/store/modules/user"; // 为了获取token让el-upload发送请求时带上,以及获取按钮权限
import { ref, onMounted, reactive, computed, nextTick } from "vue";
import {
  reqAddOrUpdateTrademark,
  reqDeleteTrademark,
  reqHasTrademark,
} from "@/api/product/trademark";
import type {
  Records,
  Trademark,
  TrademarkResponseData,
} from "@/api/product/trademark/type";
import { ElMessage, type UploadProps } from "element-plus";

// 获取用户store
const userStore = useUserStore();

// 上传文件的请求头
const uploadHeaders = computed(() => ({
  Token: userStore.token || "", // 注意：使用大写的 'Token'
}));

//当前页码
let pageNo = ref<number>(1);
//每一页展示多少条数据
let limit = ref<number>(3);
//存储已有品牌总数
let total = ref<number>(0);
//存储已有品牌的数组
let trademarkArr = ref<Records>([]);
//对话框显示隐藏
let dialogFormVisible = ref<boolean>(false);
//定义新增品牌的数据
let trademarkParams = reactive<Trademark>({
  tmName: "",
  logoUrl: "",
});
//获取el-form实例
let formRef = ref();
//获取已有品牌的接口封装为函数 没传参时默认为一
const getHasTrademark = async (pager = 1) => {
  pageNo.value = pager;
  let result: TrademarkResponseData = await reqHasTrademark(
    pageNo.value,
    limit.value,
  );
  if (result.code == 200) {
    total.value = result.data.total;
    trademarkArr.value = result.data.records;
  }
};
//组件挂载钩子
onMounted(() => {
  getHasTrademark();
});
//分页器页码发生变化时会触发
//对于当前页码发生变化自定义事件，组件pagenation会给父组件回传数据（当前页码）
// const changePageNo = () => {
//   //当前页码发生变化时再次发请求获取数据
//   getHasTrademark();
// }
//下拉菜单发生变化时触发
//自定义事件会将分页器会将菜单选中的数据返回
const sizeChange = () => {
  // //当每一页的数据量发生变化时页码归1
  // pageNo.value=1;
  getHasTrademark();
};

//添加品牌按钮的回调
const addTrademark = () => {
  //对话框显示
  dialogFormVisible.value = true;
  // 清空数据
  trademarkParams.logoUrl = "";
  trademarkParams.tmName = "";
  trademarkParams.id = 0;
  //清除相关提示
  // 写法一：ts的问号语法  ?====>有formRef组件才调用方法
  // formRef.value?.clearValidate('logoUrl');
  // formRef.value?.clearValidate('tmName');
  //写法二：nextTick钩子
  nextTick(() => {
    formRef.value.clearValidate("logoUrl");
    formRef.value.clearValidate("tmName");
  });
};
//修改品牌按钮回调
const updateTrademark = (row: Trademark) => {
  //对话框显示
  dialogFormVisible.value = true;
  // trademarkParams.id = row.id;
  // //展示已有品牌的数据
  // trademarkParams.tmName = row.tmName;
  // trademarkParams.logoUrl = row.logoUrl;
  // es6合并对象
  Object.assign(trademarkParams, row);
  //清除相关提示
  nextTick(() => {
    formRef.value.clearValidate("logoUrl");
    formRef.value.clearValidate("tmName");
  });
};
//对话框中取消按钮点击关闭对话框
const cancel = () => {
  dialogFormVisible.value = false;
};
//对话框确定按钮点击事件
const confirm = async () => {
  //发请求之前对整个表单进行校验
  //调用方法对整个表单进行校验，如果通过，执行后面的语法
  await formRef.value.validate();
  let result: any = await reqAddOrUpdateTrademark(trademarkParams);
  if (result.code == 200) {
    dialogFormVisible.value = false;
    ElMessage({
      type: "success",
      message: trademarkParams.id ? "修改品牌成功" : "添加品牌成功",
    });
    getHasTrademark(trademarkParams.id ? pageNo.value : 1);
  } else {
    ElMessage({
      type: "error",
      message: trademarkParams.id ? "修改品牌失败" : "添加品牌失败",
    });
    dialogFormVisible.value = false;
  }
};

// 图片上传之前触发钩子函数
// UploadProps['beforeUpload']是该钩子函数的ts类型限制
// rawFile是上传的原始文件对象
const beforeAvatarUpload: UploadProps["beforeUpload"] = (rawFile) => {
  console.log(rawFile);
  if (
    rawFile.type !== "image/jpeg" &&
    rawFile.type !== "image/png" &&
    rawFile.type !== "image/jpg" &&
    rawFile.type !== "image/gif"
  ) {
    ElMessage.error("上传文件格式必须是 JPG/PNG/JPG/GIF 格式之一。");
    return false;
  } else if (rawFile.size / 1024 / 1024 > 2) {
    // 最大2MB
    ElMessage.error("上传文件大小不能超过 2MB。");
    return false;
  }
  return true;
};

// 图片上传成功后触发钩子函数
const handleAvatarSuccess: UploadProps["onSuccess"] = (res, file) => {
  // res post请求返回的数据
  //file 返回的数据（包括图片相关的数据）
  console.log(res);
  if (res.code === 200) {
    trademarkParams.logoUrl = res.data; // 假设后端返回的图片URL在res.data.url中
    ElMessage.success("图片上传成功");
    //清除相关提示
    formRef.value.clearValidate("logoUrl");
  } else {
    ElMessage.error("图片上传失败: " + res.message);
  }
};
//自定义规则
const validatorTmName = (rule: any, value: any, callback: any) => {
  if (value.trim().length >= 2) {
    callback();
  } else {
    callback(new Error("品牌名称位数大于等于两位"));
  }
};
const validatorLogoUrl = (rule: any, value: any, callback: any) => {
  console.log("logourl校验");
  if (value) {
    callback();
  } else {
    callback(new Error("LOGO图片务必上传"));
  }
};
//校验规则
const rules = {
  tmName: [{ required: true, trigger: "blur", validator: validatorTmName }],
  logoUrl: [{ required: true, validator: validatorLogoUrl }],
};

//删除按钮的确定
const removeTrademark = async (id: number) => {
  let result = await reqDeleteTrademark(id);
  if (result.code == 200) {
    ElMessage({
      type: "success",
      message: "删除成功",
    });
    getHasTrademark(
      trademarkArr.value.length > 1 ? pageNo.value : pageNo.value - 1,
    );
  } else {
    ElMessage({
      type: "error",
      message: "删除失败",
    });
  }
};
</script>
<script lang="ts">
export default {
  name: "Trademark",
};
</script>
<style scoped>
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}

.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>
