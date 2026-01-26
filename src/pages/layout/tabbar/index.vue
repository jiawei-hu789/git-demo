<template>
  <div class="tabbar">
    <div class="tabbar_left">
      <!-- 折叠按钮 -->
      <el-icon @click="changeFold">
        <Expand v-show="layoutStore.isFolding" />
        <Fold v-show="!layoutStore.isFolding" />
      </el-icon>
      <!-- 面包屑 -->
      <el-breadcrumb :separator-icon="ArrowRight" class="bread">
        <!-- 动态渲染 -->
        <el-breadcrumb-item
          v-for="item in $route.matched"
          :key="item.path"
          :to="item.path"
          v-show="!item.meta.hidden"
        >
          <el-icon>
            <component :is="item.meta.icon"></component>
          </el-icon>
          {{ item.meta.title }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="tabbar_right">
      <el-button icon="Refresh" circle @click="handerRefresh" />
      <el-button icon="FullScreen" circle @click="handerfullRefresh" />

      <el-popover
        placement="bottom"
        title="主题设置"
        :width="200"
        trigger="click"
      >
        <el-form>
          <el-form-item label="主题颜色">
            <el-color-picker
              v-model="color"
              show-alpha
              :teleported="false"
              @change="changeColor"
            />
          </el-form-item>
          <el-form-item label="暗黑模式">
            <el-switch v-model="dark" @change="changeDark" />
          </el-form-item>
        </el-form>
        <template #reference>
          <el-button icon="Menu" circle />
        </template>
      </el-popover>
      <div class="avater">
        <img :src="userStore.userInfo.avatar" alt="" />
      </div>
      <span>{{ userStore.userInfo.name }}</span>
      <!-- 下拉菜单 -->
      <el-dropdown>
        <span class="el-dropdown-link">
          <el-icon class="el-icon--right">
            <arrow-down />
          </el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="handlerExit">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script lang='ts' setup>
import { useRoute, useRouter } from "vue-router";
import { ArrowRight } from "@element-plus/icons-vue";
import { useLayoutdStore } from "@/store/layout/index";
import { useUserStore } from "@/store/user/index";
import { ref } from "vue";
//主题颜色
let color = ref("#409EFF");
//改变主题颜色
const changeColor = () => {
  const el = document.documentElement;
  // 获取 css 变量
  getComputedStyle(el).getPropertyValue(`--el-color-primary`);

  // 设置 css 变量
  el.style.setProperty("--el-color-primary", color.value);
};
//暗黑开关
let dark = ref(false);
const userStore = useUserStore();
const layoutStore = useLayoutdStore();
const $route = useRoute();
const $router = useRouter();
// userStore.getUserInfo();
//折叠按钮

const changeFold = () => {
  layoutStore.isFolding = !layoutStore.isFolding;
};
//changeDark
const changeDark = (val) => {
  const html = document.documentElement;
  val ? (html.className = "dark") : (html.className = "");
};
//刷新按钮
const handerRefresh = () => {
  layoutStore.refresh = !layoutStore.refresh;
};
//全屏模式切换
const handerfullRefresh = () => {
  // true-全屏， null-不为全屏
  // console.log(document.fullscreenElement);
  if (!document.fullscreenElement) {
    //切换全屏模式
    document.documentElement.requestFullscreen();
  } else {
    //退出全屏模式
    document.exitFullscreen();
  }
};
//退出登录
const handlerExit = async () => {
  //向服务器发请求-本次token失效
  //清空token
  await userStore.logOut();
  $router.push("/login");
};
</script>

<style lang='scss'>
.tabbar {
  height: 100%;
  display: flex;
  justify-content: space-between;
  .tabbar_left {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
  }
  .tabbar_right {
    display: flex;
    justify-content: center;
    align-items: center;
    // .item {
    //   display: flex;
    //   justify-content: center;
    //   align-items: center;
    //   width: 30px;
    //   height: 30px;
    //   border-radius: 50%;
    //   border: solid 1px gray;
    // }
    .avater {
      margin: 0 10px;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      overflow: hidden;
      img {
        width: 100%;
        width: 100%;
      }
    }
  }
}
</style>