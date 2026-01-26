<template>
  <div class="map">
    <div class="chart" ref="chart"></div>
  </div>
</template>

<script setup >
import { ref, onMounted } from "vue";
import * as echarts from "echarts";
import geoJSON from "./map.json";
let chart = ref();
//注册地图
echarts.registerMap("china", geoJSON);
onMounted(() => {
  const myChart = echarts.init(chart.value);
  myChart.setOption({
    geo: [
      {
        map: "china",
        lable: {
          show: true,
        },
      },
    ],
    grid: {
      left: 0,
      top: 0,
    },
    series: {
      type: "lines", //航线
      //动画效果
      effect: {
        show: true,
        symbol: "arrow",
        symbolSize: 3,
        color: "orange",
      },
      data: [
        {
          coords: [
            [117.190182, 39.125596], // 起点
            [111.670801, 40.818311], // 终点
          ],
          // 统一的样式设置
          lineStyle: {
            color: "red",
            width: 3,
            curveness: 0.4,
          },
        },
      ],
    },
  });
});
</script>
<style lang="scss" scoped>
.map {
  flex: 4;
  .chart {
    width: 100%;
    height: 100%;
  }
}
</style>