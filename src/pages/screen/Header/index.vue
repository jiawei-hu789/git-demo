<template>
  <div class="box">
    <div class="left"></div>
    <div class="middle">
      <div class="leftbtn" @click="toHome">首页</div>
      <div class="title">智慧旅游可视化平台</div>
      <div class="rightbtn">统计报告</div>
    </div>
    <div class="right">当前时间 {{ time }}</div>
  </div>
</template>

<script setup >
import { useRouter } from "vue-router";
import moment from "moment";
import { ref, onMounted, onBeforeUnmount } from "vue";
let time = ref();
let timer;
onMounted(() => {
  timer = setInterval(() => {
    time.value = moment().format("MMMM Do YYYY, h:mm:ss a");
  }, 1000);
});
onBeforeUnmount(() => {
  clearInterval(timer);
});
const $router = useRouter();
//首页按钮
const toHome = () => {
  $router.push("/layout/home");
};
</script>

<style lang='scss' scoped>
.box {
  display: flex;
  width: 100%;
  height: 40px;
  .left {
    flex: 1;
    background: url("../images/dataScreen-header-left-bg.png") no-repeat;
    background-size: cover;
  }
  .middle {
    flex: 2;
    display: flex;
    justify-content: space-between;

    .leftbtn {
      width: 140px;
      height: 40px;
      text-align: center;
      line-height: 40px;
      color: #29fcff;
      background: url("../images/dataScreen-header-btn-bg-l.png") no-repeat;
      background-size: cover;
    }
    .rightbtn {
      width: 140px;
      height: 40px;
      text-align: center;
      line-height: 40px;
      color: #29fcff;
      background: url("../images/dataScreen-header-btn-bg-r.png") no-repeat;
      background-size: cover;
    }
    .title {
      height: 74px;
      width: 100%;
      font-size: 30px;
      background: url("../images/dataScreen-header-center-bg.png") no-repeat;
      background-size: cover;
      text-align: center;
      line-height: 74px;
      color: #29fcff;
    }
  }
  .right {
    flex: 1;
    background: url("../images/dataScreen-header-right-bg.png") no-repeat;
    background-size: cover;
    color: #29fcff;
    text-align: center;
    line-height: 40px;
  }
}
</style>