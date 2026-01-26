<template>
  <div class="line">
    <p class="title">未来30天游客量估计</p>
    <div>
      <img src="../images/dataScreen-title.png" alt="" />
    </div>
    <div class="chart" ref="chart"></div>
  </div>
</template>

<script setup >
import { ref, onMounted } from "vue";
import * as echarts from "echarts";
let chart = ref();
onMounted(() => {
  const myChart = echarts.init(chart.value);
  myChart.setOption({
    xAxis: {
      type: "category",
      boundaryGap: false, //X轴两侧不留白
      splitLine: {
        show: false, //不显示分割线
      },
    },
    yAxis: {
      axisLine: {
        show: true, //数值轴默认不显示轴线
      },
      splitLine: {
        show: false, //不显示分割线
      },
    },
    series: [
      {
        type: "line",
        smooth: true,
        data: [123, 442, 1900, 555, 32, 122],
        areaStyle: {
          color: "skyblue",
        },
      },
    ],
  });
});
</script>
<style lang="scss" scoped>
.line {
  flex: 1;
  margin: 0 20px;
  background: url("../images/dataScreen-main-cb.png") no-repeat;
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