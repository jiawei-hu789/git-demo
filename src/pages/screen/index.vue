<template>
  <div class="container">
    <div class="screen" ref="screen">
      <div class="header"><Header /></div>
      <div class="bottom">
        <div class="left">
          <Tourist />
          <Sex />
          <Age />
        </div>
        <div class="center">
          <Map />
          <Line />
        </div>
        <div class="right"></div>
      </div>
    </div>
  </div>
</template>

<script lang='ts' setup>
import { ref, onMounted } from "vue";
import Header from "./Header/index.vue";
import Tourist from "./Tourist/index.vue";
import Sex from "./Sex/index.vue";
import Age from "./Age/index.vue";

import Map from "./Map/index.vue";
import Line from "./Line/index.vue";
onMounted(() => {
  screen.value.style.transform = `scale(${getscale()}) translate(-50%,-50%)`;
});
let screen = ref();
//监听视口大小变化
window.onresize = () => {
  screen.value.style.transform = `scale(${getscale()}) translate(-50%,-50%)`;
};
function getscale(w = 1920, h = 1080) {
  const wh = window.innerHeight / h;
  const ww = window.innerWidth / w;
  //返回缩放比例小的
  return ww < wh ? ww : wh;
}
</script>

<style lang="scss" scoped>
.container {
  width: 100vw;
  height: 100vh;
  background: url("./images/bg.png") no-repeat;
  .screen {
    position: fixed;
    transform-origin: top left;
    left: 50%;
    top: 50%;
    width: 1920px;
    height: 1080px;
    .header {
    }
    .bottom {
      display: flex;
      height: 1040px;
      .left {
        padding-left: 30px;
        flex: 1;

        display: flex;
        flex-direction: column;
      }
      .center {
        flex: 2;
        display: flex;
        flex-direction: column;
      }
      .right {
        flex: 1;
      }
    }
  }
}
</style>