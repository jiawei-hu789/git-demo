<template>
  <div class="age">
    <p class="title">男女比例</p>
    <div><img src="../images/dataScreen-title.png" alt="" /></div>
    <div class="chart" ref="chart"></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import * as echarts from "echarts";
let chart = ref();
onMounted(() => {
  const myChart = echarts.init(chart.value);
  let option = {
    tooltip: {
      trigger: "item",
    },
    legend: {
      top: "5%",
      right: "10px",
      orient: "vertical",
      textStyle: {
        color: "white",
      },
    },
    series: [
      {
        name: "Access From",
        type: "pie",
        radius: ["40%", "70%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: "#fff",
          borderWidth: 2,
        },
        label: {
          show: true,
          position: "inside",
        },

        labelLine: {
          show: false,
        },
        data: [
          { value: 1048, name: "Search Engine" },
          { value: 735, name: "Direct" },
          { value: 580, name: "Email" },
          { value: 484, name: "Union Ads" },
          { value: 300, name: "Video Ads" },
        ],
      },
    ],
  };
  myChart.setOption(option);
});
</script>

<style lang='scss' scoped>
.age {
  margin-top: 20px;
  flex: 1;
  background: url("../images/dataScreen-main-lb.png") no-repeat;
  background-size: cover;
  .title {
    color: white;
  }
  .chart {
    width: 100%;
    height: 100%;
  }
}
</style>