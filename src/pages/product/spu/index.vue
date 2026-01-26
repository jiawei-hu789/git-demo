<template>
  <div>
    <Category
      :categoryList1="categoryList1"
      :categoryList2="categoryList2"
      :categoryList3="categoryList3"
      @getID1="getCategory1"
      @getID2="getCategory2"
      @getID3="getCategory3"
    />
    <el-card v-show="scene === 0">
      <el-button type="primary" @click="addSpu">添加SPU</el-button>
      <el-table :data="spuList" border style="width: 100%">
        <el-table-column label="序号" width="80" type="index" />
        <el-table-column prop="spuName" label="SPU名称" width="180" />
        <el-table-column prop="description" label="SPU描述" />
        <el-table-column prop="" label="操作">
          <template #default="{ row }">
            <el-button icon="plus" @click="addSku(row)"></el-button>
            <el-button icon="edit" @click="updateSpu(row)"></el-button>
            <el-button icon="view" @click="showSKU(row)"></el-button>
            <el-button icon="delete" @click="deleteSpu(row)"></el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- 对话框组件 -->
      <el-dialog v-model="dialogTableVisible" title="SKU列表" width="800">
        <el-table :data="skuList">
          <el-table-column property="skuName" label="sku名称" width="150" />
          <el-table-column property="price" label="sku价格" width="200" />
          <el-table-column property="weight" label="sku重量" />
          <el-table-column label="sku图片">
            <template #default="{ row }">
              <img
                :src="row.skuDefaultImg"
                alt=""
                style="width: 100px; height: 100px"
              />
            </template>
          </el-table-column>
        </el-table>
      </el-dialog>
      <!-- 分页器组件 -->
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
    <Skuform v-show="scene === 2" @Returnhome="Returnhome" ref="skuform" />
    <Spuform v-show="scene === 1" @Returnhome="Returnhome" ref="spuform" />
  </div>
</template>

<script lang='ts' setup>
import Skuform from "./Skuform.vue";
import Spuform from "./Spuform.vue";
import { reqCat1, reqCat2, reqCat3 } from "@/api/product/attr/index";
import { reqSpuPage, reqFindSku, reqDeleteSpu } from "@/api/product/spu/index";
import { ElMessage } from "element-plus";
import { onMounted, ref, watch } from "vue";
let spuform = ref();
let skuform = ref();
let curPage = ref(1);
let limit = ref(3);
let total = ref(10);
//场景 0 展示已有spu 1 添加or修改spu 2 添加sku
let scene = ref(0);
//对话框显示
let dialogTableVisible = ref(false);
//
let skuList = ref([]);
//回到展示页
const Returnhome = () => {
  scene.value = 0;
  getspuList();
};
//当前页数变化
const handleCurrentChange = () => {
  getspuList(curPage.value);
};
//每页数量变化
const handleSizeChange = () => {
  getspuList();
};
let categoryList1 = ref();
let categoryList2 = ref();
let categoryList3 = ref();
let categoryID1 = ref();
let categoryID2 = ref();
let categoryID3 = ref();
//获取的spu列表
let spuList = ref();
//添加spu回调
const addSpu = () => {
  scene.value = 1;
  spuform.value.getinitData();
};
//添加sku回调
const addSku = (row) => {
  scene.value = 2;
  skuform.value.initSKuData(
    categoryID1.value,
    categoryID2.value,
    categoryID3.value,
    row
  );
};
//修改spu回调
const updateSpu = (row) => {
  scene.value = 1;
  spuform.value.getHasData(row);
};
//查看sku
const showSKU = async (row) => {
  dialogTableVisible.value = true;
  const result = await reqFindSku(row.id);
  if (result.code === 200) {
    skuList.value = result.data;
  }
};
//删除spu
const deleteSpu = async (row) => {
  const result = await reqDeleteSpu(row.id);
  if (result.code === 200) {
    ElMessage({
      type: "success",
      message: "删除成功",
    });

    getspuList(spuList.value.length > 1 ? curPage.value : curPage.value - 1);
  }
};
onMounted(async () => {
  //获取一级分类
  const result = await reqCat1();
  if (result.code === 200) {
    categoryList1.value = result.data;
  }
});
//获取id
const getCategory1 = (id) => {
  categoryID1.value = id;
};
const getCategory2 = (id) => {
  categoryID2.value = id;
};
const getCategory3 = (id) => {
  categoryID3.value = id;
};

watch(categoryID1, async (newva) => {
  //获取二级分类
  const result = await reqCat2(newva);
  if (result.code === 200) {
    categoryList2.value = result.data;
  }
});

watch(categoryID2, async (newva) => {
  //获取三级分类
  const result = await reqCat3(newva);
  if (result.code === 200) {
    categoryList3.value = result.data;
  }
});

watch(categoryID3, () => {
  //清空上一次attrlist
  spuList.value = [];
  //保证id3有才发请求
  if (categoryID3.value !== null) {
    getspuList();
  }
});
//获取spu分页列表api
const getspuList = async (pager = 1) => {
  curPage.value = pager;
  const result = await reqSpuPage(
    curPage.value,
    limit.value,
    categoryID3.value
  );
  console.log("spu", result);

  if (result.code === 200) {
    total.value = result.data.total;
    spuList.value = result.data.records;
  }
};
</script>

<style>
</style>