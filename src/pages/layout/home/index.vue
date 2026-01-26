<template>
  <el-card>
    <div class="card">
      <div class="avatar">
        <img :src="userStore.userInfo.avatar" alt="" />
      </div>
      <div>
        <span class="title">{{ userStore.userInfo.name }}</span>
        <h2 class="subtitle">硅谷甄选运营平台</h2>
      </div>
    </div>
  </el-card>
  <div class="bottom">
    <SvgIcon
      name="welcome"
      width="500px "
      height="500px"
      style="margin: 30px auto"
    />
  </div>
</template>

<script lang='ts' setup>
import { onMounted } from "vue";
import { useUserStore } from "@/store/user/index";

const userStore = useUserStore();
</script>

<style lang='scss' scoped>
.card {
  display: flex;
  justify-content: left;
  align-items: center;
  .avatar {
    width: 200px;
    height: 200px;
    border-radius: 50%;
    overflow: hidden;
    img {
      width: 100%;
      height: 100%;
    }
  }
  .title {
    font-weight: 700;
    font-size: 30px;
  }
  .subtitle {
    font-weight: 700;
    font-size: 30px;
    font-style: italic;
    color: aquamarine;
  }
}
.bottom {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}
</style>