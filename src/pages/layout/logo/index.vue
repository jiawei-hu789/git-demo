
<template>
  <div class="logo">
    <img src="@/assets/vite.svg" alt="" />
    <span v-show="!layoutStore.isFolding">硅谷甄选运营平台</span>
  </div>
</template>

<script lang='ts' setup>
import { useLayoutdStore } from "@/store/layout/index";
const layoutStore = useLayoutdStore();
</script>

<style lang='scss'>
.logo {
  height: 30px;
  img {
    height: auto;
  }
}
</style>