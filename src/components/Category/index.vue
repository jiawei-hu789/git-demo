<template>
  <el-card>
    <el-form inline>
      <el-form-item label="一级分类">
        <el-select
          style="width: 220px"
          v-model="categoryID1"
          :disabled="disabled"
        >
          <el-option
            v-for="item in categoryList1"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="二级分类">
        <el-select
          style="width: 220px"
          v-model="categoryID2"
          :disabled="disabled"
        >
          <el-option
            v-for="item in categoryList2"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="三级分类">
        <el-select
          style="width: 220px"
          v-model="categoryID3"
          :disabled="disabled"
        >
          <el-option
            v-for="item in categoryList3"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          ></el-option>
        </el-select>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup lang='ts'>
defineProps(["categoryList1", "categoryList2", "categoryList3", "disabled"]);
const emits = defineEmits(["getID1", "getID2", "getID3"]);
import { ref, watchEffect } from "vue";
let categoryID1 = ref(null);
let categoryID2 = ref(null);
let categoryID3 = ref(null);
//不会执行
// if (categoryID1.value !== null) {
//   console.log(categoryID1.value);
// }
watchEffect(() => {
  emits("getID1", categoryID1.value);
  //清空二级、三级分类数据
  categoryID2.value = null;
  categoryID3.value = null;
});
watchEffect(() => {
  emits("getID2", categoryID2.value);
  categoryID3.value = null;
});
watchEffect(() => {
  emits("getID3", categoryID3.value);
});
</script>

<style>
</style>