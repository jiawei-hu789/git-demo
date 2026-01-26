<template>
  <div>
    <!-- <h1>菜单</h1>
    <el-menu-item index="1">首页</el-menu-item>
    <el-menu-item index="2">折叠大屏</el-menu-item>
    <el-sub-menu index="3">
      <template #title>权限管理</template>
      <el-menu-item index="3-1">用户管理</el-menu-item>
      <el-menu-item index="3-2">角色管理</el-menu-item>
      <el-menu-item index="3-3">菜单管理</el-menu-item>
    </el-sub-menu>
    <el-sub-menu index="4">
      <template #title>商品管理</template>
      <el-menu-item index="4-1">item one</el-menu-item>
      <el-menu-item index="4-2">item two</el-menu-item>
      <el-menu-item index="4-3">item three</el-menu-item>
    </el-sub-menu> -->
    <template v-for="item in menuList" :key="item.path">
      <!-- 没有子路由 index作为path进行路由跳转 -->
      <el-menu-item
        v-if="!item.children && !item.meta.hidden"
        :index="item.path"
      >
        <template #title>{{ item.meta.title }}</template>
        <el-icon>
          <!-- 动态渲染组件 -->
          <component :is="item.meta.icon"></component>
        </el-icon>
      </el-menu-item>

      <!-- 有多个子路由 -->
      <el-sub-menu
        v-if="item.children && item.children.length > 1 && !item.meta.hidden"
        :index="item.path"
      >
        <template #title>
          <el-icon>
            <!-- 动态渲染组件 -->
            <component :is="item.meta.icon"></component> </el-icon
          >{{ item.meta.title }}</template
        >

        <!-- 递归组件实现多级路由 -->

        <Menu :menuList="item.children"></Menu>
      </el-sub-menu>
      <!-- 只有一个子路由 -->
      <el-menu-item
        v-if="item.children && item.children.length === 1"
        :index="item.children[0].path"
      >
        <template #title>{{ item.children[0].meta.title }}</template>
        <el-icon>
          <!-- 动态渲染组件 -->
          <component :is="item.children[0].meta.icon"></component>
        </el-icon>
      </el-menu-item>
    </template>
  </div>
</template>

<script lang='ts' setup>
defineProps(["menuList"]);
</script>
<script lang='ts'>
import { defineComponent } from "vue";

export default defineComponent({
  name: "Menu", //递归组件需要name属性
});
</script>



<style lang='scss'>
</style>