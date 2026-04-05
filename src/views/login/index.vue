//@ts-nocheck
<template>
  <div class="login_container">
    <el-row>
      <el-col :span="12" :xs="0"></el-col>
      <el-col :span="12" :xs="24">
        <el-form
          class="login_form"
          :model="loginForm"
          :rules="rules"
          ref="loginForms"
        >
          <h1>Hello</h1>
          <h2>{{ setting.title }}运营平台</h2>

          <el-form-item prop="username">
            <el-input
              v-model="loginForm.username"
              :prefix-icon="User"
            ></el-input>
          </el-form-item>
          <el-form-item prop="password">
            <!-- !!!居然这么方便，写一个show-password的属性就可以实现点击眼睛图标切换密码是否可见...还以为要v-model呢... -->
            <el-input
              type="password"
              v-model="loginForm.password"
              show-password
              :prefix-icon="Lock"
            ></el-input>
          </el-form-item>
          <el-form-item>
            <el-button
              type="primary"
              class="login_button"
              @click="login"
              :loading="loading"
              >登录</el-button
            >
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { Lock, User } from "@element-plus/icons-vue";
import { ref, reactive } from "vue";
import { ElNotification } from "element-plus";
import { useRouter, useRoute } from "vue-router";
//引入获取当前时间的函数
import { getTime } from "@/utils/time";
//获取路由器
let $router = useRouter();
let $route = useRoute();
//引入用户小仓库
import useUserStore from "@/store/modules/user";
let useStore = useUserStore();
//定义变量控制按钮加载效果
let loading = ref(false);
//收集账号密码的数据
let loginForm = reactive({ username: "", password: "" });
//获取表单组件
let loginForms = ref(loginForm);
//引入setting配置对象
import setting from "@/setting";
const login = async () => {
  //保证所有表单验证通过才发请求
  // loginForms.value返回的对象上有一个validate（async）方法返回promise对象
  // console.log(loginForms.value)
  //@ts-ignore
  await loginForms.value.validate();
  loading.value = true;
  try {
    //保证登录成功
    await useStore.userLogin(loginForm);
    //编程式导航跳转展示数据首页
    //判断登录时，路由路径中是否有query参数
    let redirect: any = $route.query.redirect;
    $router.push({ path: redirect || "/" });
    //登陆成功提示信息
    ElNotification({
      type: "success",
      message: "欢迎回来",
      title: `HI,${getTime()}好`,
    });
    //登陆成功加载效果消失
    loading.value = false;
  } catch (error) {
    //登陆失败加载效果消失
    loading.value = false;
    //登陆失败提示信息
    ElNotification({
      type: "error",
      message: (error as Error).message,
    });
  }
};
//自定义检验规则
const validatorUserName = (rule: any, value: any, callback: any) => {
  //rule校验规则对象
  //value表单元素文本内容
  //函数如符合条件callback放行通过，不符合注入错误提示信息
  // if (/^\d{5,10}$/.test(value)) {
  if (value.length >= 5) {
    callback();
  } else {
    callback(new Error("账号长度至少为五位"));
  }
};
//定义表单校验规则
const rules = reactive({
  username: [
    //规则说明
    //required：该字段是必须校验的
    //trigger：规则的触发时机blur失去焦点时，change该字段发生变化时
    // {
    //   required: true,//该字段是必须校验的
    //   min: 5,
    //   max: 10,
    //   message: "账号长度至少为五位",
    //   trigger: 'change'
    // }
    {
      trigger: "change",
      validator: validatorUserName,
    },
  ],
  password: [
    {
      required: true,
      min: 6,
      max: 15,
      message: "密码长度至少六位",
      trigger: "change",
    },
  ],
});
</script>

<style scoped lang="scss">
.login_container {
  width: 100%;
  height: 100vh;
  /* 修正后的路径 */
  background: url("@/assets/images/background.jpg") no-repeat;
  background-size: cover;
}

.login_form {
  position: relative;
  width: 80%;
  top: 30vh;
  background: url("@/assets/images/login_form.png") no-repeat;
  background-size: cover;
  padding: 40px;

  h1 {
    color: #fff;
    font-size: 40px;
  }

  h2 {
    color: #fff;
    font-size: 20px;
    margin: 20px 0;
  }

  .login_button {
    width: 100%;
  }
}
</style>
