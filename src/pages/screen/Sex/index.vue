<template>
  <div class="sex">
    <p class="title">男女比例</p>
    <div><img src="../images/dataScreen-title.png" alt="" /></div>
    <div class="main">
      <!-- 男女头像 -->
      <div class="rate">
        <div class="man item">
          <h3 class="title">男士</h3>
          <img src="../images/man.png" alt="" />
        </div>
        <div class="woman item">
          <h3 class="title">女士</h3>
          <img src="../images/woman.png" alt="" />
        </div>
      </div>
      <div class="chart" ref="chart"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import * as echarts from "echarts";
let chart = ref();

onMounted(() => {
  const myChart = echarts.init(chart.value);
  myChart.setOption({
    xAxis: {
      show: false,
    },
    yAxis: {
      show: false,
      type: "category",
    },
    series: [
      {
        type: "bar",
        data: [60],
        stack: "x",
        barWidth: "20%",
        itemStyle: {
          color: "skyblue",
          barBorderRadius: 10,
        },
      },
      {
        type: "bar",
        data: [40],
        stack: "x",
        barWidth: "20%",
        itemStyle: {
          color: "green",
          barBorderRadius: 10,
        },
      },
    ],
  });
});
</script>

<style lang='scss' scoped>
.sex {
  flex: 1;
  margin-top: 10px;
  background: url("../images/dataScreen-main-lc.png") no-repeat;
  background-size: cover;
  .title {
    color: white;
  }
  .main {
    padding: 0 30px;
    .rate {
      display: flex;
      margin-top: 50px;
      gap: 20px;
      justify-content: center;
      align-items: center;
      .item {
        width: 110px;
        height: 110px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
      }
      .man {
        background: url("../images/man-bg.png");
      }
      .woman {
        background: url("../images/woman-bg.png");
      }
    }
    .chart {
      margin-top: 30px;
      height: 30px;
    }
  }
}
</style>