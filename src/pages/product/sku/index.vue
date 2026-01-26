<template>
  <div>
    <el-card>
      <el-table :data="skuPageList" border style="width: 100%">
        <el-table-column label="序号" type="index" width="150" />
        <el-table-column prop="skuName" label="名称" width="150" />
        <el-table-column prop="skuDesc" label="描述" width="150" />
        <el-table-column label="默认图片" width="150">
          <template #default="{ row }">
            <img
              :src="row.skuDefaultImg"
              alt=""
              style="width: 100px; height: 100px"
            />
          </template>
        </el-table-column>
        <el-table-column prop="weight" label="重量(g)" width="150" />
        <el-table-column prop="price" label="价格(元)" width="150" />
        <el-table-column label="操作" width="300" fixed="right">
          <template #default="{ row }">
            <el-button
              :type="row.isSale === 1 ? 'info' : 'success'"
              :icon="row.isSale === 1 ? 'bottom' : 'top'"
              @click="onSale(row)"
            ></el-button>
            <el-button type="primary" icon="edit"></el-button>
            <el-button
              type="info"
              icon="InfoFilled"
              @click="showDetail(row)"
            ></el-button>
            <el-button type="primary" icon="delete"></el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        v-model:current-page="curPage"
        v-model:page-size="limit"
        :page-sizes="[3, 5, 7, 9]"
        :background="true"
        layout=" prev, pager, next, jumper,->,sizes,total"
        :total="total"
        @current-change="handleCurrentChange"
        @size-change="handleSizeChange"
      />
    </el-card>
    <!-- 抽屉-->
    <el-drawer v-model="drawer" title="商品详情">
      <el-row style="margin: 10px">
        <el-col :span="6">名称</el-col>
        <el-col :span="18">123</el-col>
      </el-row>
      <el-row style="margin: 10px">
        <el-col :span="6">描述</el-col>
        <el-col :span="18">123</el-col>
      </el-row>
      <el-row style="margin: 10px">
        <el-col :span="6">价格</el-col>
        <el-col :span="18">123</el-col>
      </el-row>
      <el-row style="margin: 10px">
        <el-col :span="6">平台属性</el-col>
        <el-col :span="18">
          <el-tag>11</el-tag>
        </el-col>
      </el-row>
      <el-row style="margin: 10px">
        <el-col :span="6">销售属性</el-col>
        <el-col :span="18">
          <el-tag>11</el-tag>
        </el-col>
      </el-row>
      <el-row style="margin: 10px">
        <el-col :span="6">图片</el-col>
        <el-col :span="18">
          <el-carousel :interval="4000" type="card" height="200px">
            <el-carousel-item v-for="item in 6" :key="item">
              <h3 text="2xl" justify="center">{{ item }}</h3>
            </el-carousel-item>
          </el-carousel>
        </el-col>
      </el-row>
    </el-drawer>
  </div>
</template>

<script lang='ts' setup>
import { reqSkuPage, reqCancel, reqonSale } from "@/api/product/sku/index";
import { ElMessage } from "element-plus";
import { ref, onMounted } from "vue";
let curPage = ref(1);
let limit = ref(3);
let total = ref(30);
let drawer = ref(false);
const handleCurrentChange = () => {
  getSKulist(curPage.value);
};
const handleSizeChange = () => {
  getSKulist();
};
let skuPageList = ref([]);
onMounted(() => {
  getSKulist();
});
//上下架sku
const onSale = async (row) => {
  //上架
  if (!row.isSale) {
    const result = await reqonSale(row.id);
    if (result.code === 200) {
      ElMessage({
        type: "success",
        message: "上架成功",
      });
      getSKulist();
      // row.isSale = 1;
    }
  } else {
    const result = await reqCancel(row.id);
    if (result.code === 200) {
      ElMessage({
        type: "success",
        message: "下架成功",
      });
      getSKulist();
      // row.isSale = 0;
    }
  }
};
//展示商品详情
const showDetail = (row) => {
  drawer.value = true;
};
//获取sku分页列表api
const getSKulist = async (pager = 1) => {
  curPage.value = pager;
  const result = await reqSkuPage(curPage.value, limit.value);
  if (result.code === 200) {
    total.value = result.data.total;
    skuPageList.value = result.data.records;
  }
};
</script>

<style scoped lang='scss'>
.el-carousel__item h3 {
  color: #475669;
  opacity: 0.75;
  line-height: 200px;
  margin: 0;
  text-align: center;
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>