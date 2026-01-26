<template>
  <div class="tourist">
    <p class="title">实时游客统计</p>
    <div>
      <img src="../images/dataScreen-title.png" alt="" />
    </div>
    <span class="reverse"> 可预约总量99999人 </span>
    <span class="people" v-for="(item, index) in people" :key="index">
      {{ item }}
    </span>
    <div class="chart" ref="chart"></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import * as echarts from "echarts";
import "echarts-liquidfill";
let people = ref("216908人");
let chart = ref();
//初始化echarts实例
onMounted(() => {
  const myChart = echarts.init(chart.value);
  myChart.setOption({
    title: {
      text: "水球图",
    },
    series: [
      {
        type: "liquidFill",
        name: "预约量",
        data: [0.6, 0.4, 0.3],
        color: "aquamarine",
        lable: {
          formatter: "{a},{b},{c}",
        },
        //隐藏轮廓
        outline: {
          // show: false,
        },
        emphasis: {
          itemStyle: {
            opacity: 0.9,
          },
        },
      },
    ],
    radius: "100%",
    outline: {
      show: true,
      borderDistance: 8,
      itemStyle: {
        color: "none",
        borderColor: "#294D99",
        borderWidth: 8,
        shadowBlur: 20,
        shadowColor: "rgba(0, 0, 0, 0.25)",
      },
    },
  });
});
</script>

<style lang='scss' scoped>
.tourist {
  margin-top: 10px;
  position: relative;
  flex: 1;
  background: url("../images/dataScreen-main-lb.png");
  background-size: cover;
  .title {
    color: white;
  }

  .reverse {
    color: white;
    position: absolute;
    right: 0;
    top: 55px;
  }
  .people {
    display: inline-block;
    margin-top: 50px;
    width: 60px;
    height: 60px;
    font-weight: 700;
    font-size: 30px;
    color: aquamarine;
    text-align: center;
    line-height: 50px;
    background: url("../images/total.png") no-repeat;
    background-size: cover;
  }
  .chart {
    width: 300px;
    height: 300px;
  }
}
</style>