<template>
  <div class="login_container">
    <el-row>
      <el-col :span="12"></el-col>
      <el-col :span="12">
        <el-form
          class="login_form"
          :model="loginObj"
          :rules="rules"
          ref="loginForms"
        >
          <h1>Hello</h1>
          <h2>欢迎来到硅谷甄选</h2>
          <el-form-item prop="username">
            <el-input
              :prefix-icon="User"
              v-model="loginObj.username"
            ></el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              type="password"
              :prefix-icon="Lock"
              v-model="loginObj.password"
              show-password
            ></el-input>
          </el-form-item>
          <el-form-item>
            <el-button
              type="primary"
              :loading="loading"
              class="btn"
              @click="handleLogin"
              >登录</el-button
            >
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </div>
</template>

<script lang='ts' setup>
import { User, Lock } from "@element-plus/icons-vue";
import { reactive, ref } from "vue";
import { useUserStore } from "@/store/user";
import { ElNotification } from "element-plus";
import { useRouter } from "vue-router";
let userStore = useUserStore();

const validateUsername = (rules, value: any, callback) => {
  if (value === "") {
    callback(new Error("Please input the username"));
  } else {
    if (value.length < 3) {
      callback(new Error("username bigger than 3"));
    }
    callback();
  }
};
const validatePassword = (rules, value: any, callback) => {
  if (value === "") {
    callback(new Error("Please input the password"));
  } else {
    if (value.length < 3) {
      callback(new Error("password bigger than 3"));
    }
    callback();
  }
};
//表单校验规则
const rules = {
  username: [{ validator: validateUsername, trigger: "blur", required: true }],
  password: [{ validator: validatePassword, trigger: "blur", required: true }],
};
//获取表单组件
const loginForms = ref();

//按钮加载
let loading = ref(false);
let loginObj = reactive({
  username: "admin",
  password: "111111",
});
//获取登录时间
function getTime() {
  let message: string = "";
  const hour = new Date().getHours();
  if (hour < 12) message = "上午好";
  else message = "下午好";
  return message;
}
//路由器
const $router = useRouter();
//登录按钮
async function handleLogin() {
  //返回promise对象
  await loginForms.value.validate();
  loading.value = true;
  //通知仓库发请求
  try {
    await userStore.userLogin(loginObj);
    ElNotification({
      type: "success",
      message: "欢迎回来",
      title: `Hi,${getTime()}`,
    });
    //页面跳转
    $router.push("/");
    loading.value = false;
  } catch (error) {
    loading.value = false;
    ElNotification({
      type: "error",
      message: error.message,
    });
  }
}
</script>

<style lang='scss' scoped>
.login_container {
  width: 100%;
  height: 100vh;
  background: url("@/assets/images/background.jpg") no-repeat;
  background-size: cover;
  //表单样式
  .login_form {
    position: relative;
    top: 30vh;
    width: 500px;
    height: 300px;
    background: url("@/assets/images/login_form.png") no-repeat;
    h1 {
      font-size: 30px;
      color: white;
      padding-left: 30px;
    }
    h2 {
      font-size: 20px;
      color: white;
      padding-left: 30px;
      margin: 20px 0;
    }
    el-form-item {
      padding: 0 50px;
      margin: 20px 40px;
    }
    .btn {
      width: 100%;
    }
  }
}
</style>=