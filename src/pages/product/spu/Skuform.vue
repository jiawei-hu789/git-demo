<template>
  <el-card>
    <el-form label-width="100" style="max-width: 1000px">
      <el-form-item label="sku名称">
        <el-input placeholder="sku名称" v-model="skuObj.skuName" />
      </el-form-item>
      <el-form-item label="价格(元)">
        <el-input placeholder="价格(元)" type="number" v-model="skuObj.price" />
      </el-form-item>
      <el-form-item label="重量（克）">
        <el-input
          placeholder="重量（克）"
          type="number"
          v-model="skuObj.weight"
        />
      </el-form-item>
      <el-form-item label="sku描述">
        <el-input
          placeholder="sku描述"
          type="textarea"
          v-model="skuObj.skuDesc"
        />
      </el-form-item>
      <el-form-item label="平台属性">
        <el-form :inline="true">
          <el-form-item
            :label="item.attrName"
            v-for="item in attrList"
            :key="item.id"
          >
            <el-select
              placeholder=""
              style="width: 200px"
              v-model="item.atrrIDANDvalueID"
            >
              <el-option
                v-for="value in item.attrValueList"
                :key="value.id"
                :value="`${item.id}:${value.id}`"
                :label="value.valueName"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </el-form-item>
      <el-form-item label="销售属性">
        <el-form :inline="true">
          <el-form-item
            :label="item.saleAttrName"
            v-for="item in saleAttr"
            :key="item.id"
          >
            <el-select
              placeholder=""
              v-model="item.saleidANDvalueID"
              style="width: 200px"
            >
              <el-option
                v-for="value in item.spuSaleAttrValueList"
                :key="value.id"
                :value="`${item.id}:${value.id}`"
                :label="value.saleAttrValueName"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </el-form-item>
      <el-form-item label="图片名称">
        <el-table border style="width: 100%" :data="spuimgList" ref="table">
          <el-table-column
            prop="date"
            label="Date"
            width="80"
            type="selection"
          />
          <el-table-column label="图片">
            <template #default="{ row }">
              <img
                :src="row.imgUrl"
                alt=""
                style="width: 100px; height: 100px"
              />
            </template>
          </el-table-column>
          <el-table-column prop="imgName" label="名称" />
          <el-table-column label="操作">
            <template #default="{ row }">
              <el-button type="primary" @click="setDefault(row)"
                >设置默认</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="save">保存</el-button>
        <el-button type="primary" @click="cancel">取消</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup>
import { reqAttr } from "@/api/product/attr/index";
import { reactive, ref } from "vue";
let attrList = ref([]);
let spuimgList = ref([]);
let saleAttr = ref([]);
let table = ref();
//收集skuform数据
let skuObj = reactive({
  category3Id: "",
  price: "",
  skuAttrValueList: [],
  skuDefaultImg: "",
  skuDesc: "",
  skuName: "",
  skuSaleAttrValueList: [],
  spuID: "",
  tmId: "",
  weight: "",
});
import { reqSaleList, reqSpuImg, reqAddsku } from "@/api/product/spu/index";
const emits = defineEmits(["returnhome"]);
const save = async () => {
  //收集数据
  let newattr = attrList.value.reduce((pre, next) => {
    if (next.atrrIDANDvalueID) {
      const [attrId, valueID] = next.atrrIDANDvalueID.split(":");
      pre.push({
        attrId,
        valueID,
      });
    }
    return pre;
  }, []);

  let newattrvalue = saleAttr.value.reduce((pre, next) => {
    if (next.saleidANDvalueID) {
      const [saleAttrId, saleAttrValueId] = next.saleidANDvalueID.split(":");
      pre.push({
        saleAttrId,
        saleAttrValueId,
      });
    }
    return pre;
  }, []);
  console.log(newattrvalue);
  skuObj.skuAttrValueList = newattr;
  skuObj.skuSaleAttrValueList = newattrvalue;
  const result = await reqAddsku(skuObj);
  console.log(result);

  emits("returnhome");
};
const cancel = () => {
  emits("returnhome");
};
//设置默认图片回调
const setDefault = (row) => {
  //清空选择
  table.value.clearSelection();
  table.value.toggleRowSelection(row, true);
  skuObj.skuDefaultImg = row.imgUrl;
};

//初始化数据
const initSKuData = async (c1id, c2id, c3id, row) => {
  skuObj.category3Id = row.category3Id;
  skuObj.spuID = row.id;
  skuObj.tmId = row.tmId;
  let result = await reqAttr(c1id, c2id, c3id);
  attrList.value = result.data;
  const { id } = row;
  let img = await reqSpuImg(id);
  spuimgList.value = img.data;
  let sale = await reqSaleList(id);
  saleAttr.value = sale.data;
};

defineExpose({ initSKuData });
</script>

<style>
</style>