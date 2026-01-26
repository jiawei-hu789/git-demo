<template>
  <el-card>
    <el-form label-width="100" :model="spuObj">
      <el-form-item label="spu名称">
        <el-input placeholder="请输入spu名称" v-model="spuObj.spuName" />
      </el-form-item>
      <el-form-item label="spu品牌">
        <el-select placeholder="请选择品牌" v-model="spuObj.tmId">
          <el-option
            :label="item.tmName"
            :value="item.tmName"
            v-for="item in trademarklist"
            :key="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="spu描述">
        <el-input
          type="textarea"
          placeholder="请输入描述"
          v-model="spuObj.description"
        />
      </el-form-item>
      <el-form-item label="spu照片">
        <el-upload
          v-model:file-list="spuObj.spuImageList"
          action="/api/admin/product/fileUpload"
          list-type="picture-card"
          :on-preview="handlePictureCardPreview"
          :headers="headers"
        >
          <el-icon><Plus /></el-icon>
        </el-upload>

        <el-dialog v-model="dialogVisible">
          <img w-full :src="dialogImageUrl" alt="Preview Image" />
        </el-dialog>
      </el-form-item>
      <el-form-item label="spu销售属性">
        <el-select
          :placeholder="
            remainAttr.length ? `还有${remainAttr.length}个为选择` : '暂无数据'
          "
          v-model="attrIDandName"
        >
          <el-option
            :label="item.name"
            :value="`${item.id}:${item.name}`"
            v-for="item in remainAttr"
            :key="item.id"
          />
        </el-select>
        <el-button icon="plus" :disabled="!attrIDandName" @click="addAttr"
          >添加销售属性</el-button
        >
        <el-table border style="width: 100%" :data="spuObj.spuSaleAttrList">
          <el-table-column label="序号" width="80" type="index" />
          <el-table-column prop="saleAttrName" label="属性名称" width="100" />
          <el-table-column label="属性值">
            <template #default="{ row }">
              <el-tag
                style="margin: 10px"
                v-for="item in row.spuSaleAttrValueList"
                :key="item.id"
                closable
                type="success"
                @close="handleClose(item, row)"
                >{{ item.saleAttrValueName }}</el-tag
              >
              <el-input
                v-show="row.inputVisible"
                ref="InputRef"
                v-model="row.inputValue"
                class="w-20"
                size="small"
                style="width: 100px"
                @keyup.enter="handleInputConfirm(row)"
                @blur="handleInputConfirm(row)"
              />
              <el-button
                v-show="!row.inputVisible"
                class="button-new-tag"
                icon="plus"
                size="small"
                type="primary"
                @click="showInput(row)"
              >
              </el-button>
            </template>
          </el-table-column>
          <el-table-column prop="" label="操作" width="80">
            <template #default="{ row, $index }">
              <el-button
                icon="delete"
                size="small"
                @click="deleteAttr($index)"
              ></el-button>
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

<script setup lang='ts'>
import { useUserStore } from "@/store/user";
import {
  reqTrademark,
  reqSaleList,
  reqSpuImg,
  reqAllSale,
  reqaddORupdate,
} from "@/api/product/spu/index";
import { ref, reactive, computed, nextTick } from "vue";
import { ElMessage } from "element-plus";
const userStore = useUserStore();

const InputRef = ref();

const handleClose = (tag: string, row) => {
  row.spuSaleAttrValueList.splice(row.spuSaleAttrValueList.indexOf(tag, 1));
};

const showInput = (row) => {
  row.inputVisible = true;
  row.inputValue = "";
  nextTick(() => {
    InputRef.value.focus();
  });
};
//失去焦点
const handleInputConfirm = (row) => {
  if (row.inputValue) {
    row.spuSaleAttrValueList.push({
      baseSaleAttrId: row.baseSaleAttrId,
      saleAttrValueName: row.inputValue,
    });
  }
  row.inputVisible = false;
  row.inputValue = "";
};
//请求头
const headers = { Token: userStore.token };
const dialogImageUrl = ref("");
const dialogVisible = ref(false);

//图片预览
const handlePictureCardPreview = (uploadFile) => {
  dialogImageUrl.value = uploadFile.url;
  dialogVisible.value = true;
};
const emits = defineEmits(["returnhome"]);

//取消回调
const cancel = () => {
  emits("returnhome");
};
//删除属性值回调
const deleteAttr = ($index) => {
  spuObj.spuSaleAttrList.splice($index, 1);
};
//一个spu对象属性
let spuObj = reactive({
  category3Id: "",
  description: "",
  spuImageList: [{}],
  spuName: "",
  spuSaleAttrList: [],
  tmId: "",
});
//保存回调
const save = async () => {
  //数据格式
  spuObj.spuImageList = spuObj.spuImageList.map((item) => {
    return {
      imgName: item.name,
      imgUrl: (item.response && item.response.data) || item.url,
    };
  });
  console.log("spubj", spuObj);

  const result = await reqaddORupdate(spuObj);
  if (result.code === 200) {
    ElMessage({
      type: "success",
      message: spuObj.id ? "更新成功" : "添加成功",
    });
    emits("returnhome");
  } else {
    ElMessage({
      type: "error",
      message: spuObj.id ? "更新失败" : "添加失败",
    });
  }
};
//品牌列表
let trademarklist = ref([]);
//所有属性
let allSaleAttr = ref([]);
//剩余未选属性
let remainAttr = computed(() => {
  let result = allSaleAttr.value.filter((item) => {
    return spuObj.spuSaleAttrList.every((sale) => {
      return sale.saleAttrName !== item.name;
    });
  });
  return result;
});
//收集新增属性值
let attrIDandName = ref("");

//新增销售属性
const addAttr = () => {
  const arr = attrIDandName.value.split(":");
  const [baseSaleAttrId, saleAttrName] = arr;
  spuObj.spuSaleAttrList.push({
    baseSaleAttrId,
    saleAttrName,
    spuSaleAttrValueList: [],
  });
};
//不能在onMounted发请求 组件一开始就挂载

//获取数据
const getHasData = async (spu) => {
  let result = await reqTrademark();
  trademarklist.value = result.data;
  Object.assign(spuObj, spu);
  //获取销售属性
  const saleResult = await reqSaleList(spu.id);
  spuObj.spuSaleAttrList = saleResult.data;
  //图片
  const imgResult = await reqSpuImg(spu.id);
  //修改数据格式
  spuObj.spuImageList = imgResult.data.map((item) => {
    return {
      name: item.imgName,
      url: item.imgUrl,
    };
  });
  //
  const allsale = await reqAllSale();
  allSaleAttr.value = allsale.data;
};
//添加spu获取数据-品牌列表和所有销售属性
const getinitData = async () => {
  Object.assign(spuObj, {
    category3Id: "",
    description: "",
    spuImageList: [],
    spuName: "",
    spuSaleAttrList: [],
    tmId: "",
  });
  let result = await reqTrademark();
  trademarklist.value = result.data;
  const allsale = await reqAllSale();
  allSaleAttr.value = allsale.data;
};
//暴露 父组件可以使用
defineExpose({ getHasData, getinitData });
</script>

<style lang="scss" scoped>
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>

<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>
