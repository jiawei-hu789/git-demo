
<template>
  <div class="common-layout layout_container">
    <el-container>
      <el-aside
        width="200px"
        class="layout_slider"
        :class="{ fold: layoutStore.isFolding }"
      >
        <!-- logo组件 -->
        <Logo />
        <!-- 菜单组件 router开启vue-router -->
        <el-menu
          class="menu"
          background-color="$base-menu-color"
          active-text-color="red"
          text-color="#fff"
          router
          :collapse="layoutStore.isFolding"
          :default-active="$route.path"
        >
          <!-- 根据路由动态生成菜单 -->
          <Menu :menuList="userStore.menuRouters"></Menu>
        </el-menu>
      </el-aside>
      <el-container>
        <!-- 顶部区 -->
        <el-header
          class="layout_tabbar"
          :class="{ fold: layoutStore.isFolding }"
        >
          <Tabbar />
        </el-header>
        <!-- 内容展示区 -->
        <el-main class="layout_main" :class="{ fold: layoutStore.isFolding }">
          <router-view v-if="isShow"></router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>


<script lang='ts' setup>
import Menu from "./menu/index.vue";
import Tabbar from "./tabbar/index.vue";
import { useUserStore } from "@/store/user/index";
import Logo from "./logo/index.vue";
import { useRoute } from "vue-router";
import { useLayoutdStore } from "@/store/layout/index";
const layoutStore = useLayoutdStore();
import { nextTick, ref, watch } from "vue";
const $route = useRoute();
console.log($route.path);

const userStore = useUserStore();
let isShow = ref(true);
//刷新
watch(
  () => layoutStore.refresh,
  () => {
    isShow.value = false;
    //nextTick等待dom更新完成后执行
    nextTick(() => {
      isShow.value = true;
    });
  }
);
</script>

<style lang='scss'>
.layout_container {
  width: 100%;
  height: 100vh;
  // 侧边栏
  .layout_slider {
    height: 100vh;
    background: $base-menu-color;
    width: $base-menu-width;
    transition: all 0.3s linear;
    &.fold {
      width: $base-menu-min-width;
    }
    .menu {
      border-right: none;
    }
  }
  // 顶部
  .layout_tabbar {
    height: 50px;
    border-bottom: 1px solid #000;
  }
  .layout_main {
    padding-left: 20px;
  }
}
</style>