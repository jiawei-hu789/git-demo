<template>
  <div>
    <Category
      :categoryList1="categoryList1"
      :categoryList2="categoryList2"
      :categoryList3="categoryList3"
      @getID1="getCategory1"
      @getID2="getCategory2"
      @getID3="getCategory3"
      :disabled="isAdding"
    />
    <el-card style="margin: 10px 0" v-show="!isAdding">
      <el-button
        type="primary"
        icon="plus"
        :disabled="!categoryID3"
        @click="addAttr"
      >
        添加品牌属性
      </el-button>
      <el-table :data="attrList" border style="width: 100%; margin: 20px 0">
        <el-table-column
          prop="date"
          label="序号"
          width="80"
          align="center"
          type="index"
        />
        <el-table-column prop="attrName" label="属性名称" width="180" />
        <el-table-column prop="address" label="属性值">
          <!-- 插槽 -->
          <template #default="{ row }">
            <el-tag
              v-for="item in row.attrValueList"
              :key="item.id"
              style="margin: 0 5px"
            >
              {{ item.valueName }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="品牌操作">
          <template #default="{ row, $index }">
            <el-button
              icon="edit"
              type="primary"
              @click="updateAttr(row, $index)"
            ></el-button>

            <el-popconfirm
              width="220"
              icon="Delete"
              icon-color="#626AEF"
              title="确认删除？"
              @confirm="handleDelete(row.id)"
            >
              <template #reference>
                <el-button icon="delete" type="primary"></el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 添加属性结构 -->
    <el-card v-show="isAdding">
      <el-form inline>
        <el-form-item label="属性名称">
          <el-input
            placeholder="请输入属性名称"
            v-model="attrObj.attrName"
          ></el-input>
        </el-form-item>
      </el-form>
      <el-button
        @click="addAttrValue"
        type="primary"
        icon="plus"
        :disabled="!attrObj.attrName"
        >添加属性</el-button
      >
      <el-button @click="cancel">取消</el-button>
      <!-- 表格 -->
      <el-table
        :data="attrObj.attrValueList"
        border
        style="width: 100% margin:20px 0"
      >
        <el-table-column label="序号" width="80" type="index" />
        <el-table-column label="属性值">
          <template #default="{ row, $index }">
            <el-input
              v-model="row.valueName"
              v-show="row.isEdit"
              @blur="handleBlur(row, $index)"
              :ref="
                (vc) => {
                  inputArr[$index] = vc;
                }
              "
            ></el-input>
            <span v-show="!row.isEdit" @click="handleClick(row, $index)">{{
              row.valueName
            }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #default="{ row, $index }">
            <el-button
              type="warning"
              icon="delete"
              @click="attrObj.attrValueList.splice($index, 1)"
            ></el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-button
        type="primary"
        @click="saveNewAttr"
        :disabled="!attrObj.attrValueList.length"
        >保存</el-button
      >
      <el-button @click="cancel">取消</el-button>
    </el-card>
  </div>
</template>

<script lang='ts' setup>
import {
  reqCat1,
  reqCat2,
  reqCat3,
  reqAttr,
  reqUpdataAttr,
  reqDeleteAttr,
} from "@/api/product/attr/index";
import { ElMessage } from "element-plus";
import { nextTick, onMounted, reactive, ref, watch } from "vue";
let categoryList1 = ref();
let categoryList2 = ref();
let categoryList3 = ref();
let categoryID1 = ref();
let categoryID2 = ref();
let categoryID3 = ref();

//存储input组件实例数组
let inputArr = ref([]);
inputArr.value.forEach((element) => {
  element.focus();
});
//修改属性接口参数
//  {
//   "ID": 0,
//   "attrName": "string",
//   "attrValueList": [
//     {
//       "attrId": 0,归属于哪个属性
//       "id": 0,
//       "valueName": "string"
//     }
//   ],
//   "categoryId": 0,归属于哪个三级分类
//   "categoryLevel": 3,三级分类
//   "createTime": {
//     "time.Time": "string"
//   },
//   "id": 0,
//   "updateTime": {
//     "time.Time": "string"
//   }
// }

//获取的属性值列表
let attrList = ref();
let isAdding = ref(false);
//收集添加的属性数据
let attrObj = reactive({
  attrName: "",
  attrValueList: [],
  categoryId: "",
  categoryLevel: 3,
});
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
  attrList.value = [];
  //保证id3有才发请求
  if (categoryID3.value !== null) {
    getAttr(categoryID1.value, categoryID2.value, categoryID3.value);
  }
});
//获取属性值api
const getAttr = async (id1, id2, id3) => {
  let result = await reqAttr(id1, id2, id3);
  console.log("@@", result);
  if (result.code === 200) {
    attrList.value = result.data;
  }
};

//添加按钮回调
const addAttr = () => {
  //清空数据 合并
  Object.assign(attrObj, {
    attrName: "",
    attrValueList: [],
    categoryId: "",
    categoryLevel: 3,
  });
  isAdding.value = !isAdding.value;
};
//修改按钮回调
const updateAttr = (row, $index) => {
  isAdding.value = !isAdding.value;
  //展示当前数据   Object.assign浅拷贝 用JSON深拷贝
  Object.assign(attrObj, JSON.parse(JSON.stringify(row)));
};
//删除按钮回调
const handleDelete = async (id) => {
  let result = await reqDeleteAttr(id);
  if (result.code === 200) {
    ElMessage({
      type: "success",
      message: "删除成功",
    });
    getAttr(categoryID1.value, categoryID2.value, categoryID3.value);
  }
};
//添加属性按钮回调
const addAttrValue = () => {
  //表格添加一行
  attrObj.attrValueList.push({
    valueName: "",
    //编辑模式与查看模式的切换
    isEdit: true,
  });
  nextTick(() => {
    inputArr.value[inputArr.value.length - 1].focus();
  });
};
//取消按钮回调
const cancel = () => {
  isAdding.value = !isAdding.value;
};
//保存按钮回调
const saveNewAttr = async () => {
  attrObj.categoryId = categoryID3;
  const result = await reqUpdataAttr(attrObj);
  if (result.code === 200) {
    isAdding.value = !isAdding.value;
    ElMessage({
      type: "success",
      message: result.message,
    });
    //再次获取所以数据
    getAttr(categoryID1.value, categoryID2.value, categoryID3.value);
  }
};
//失去焦点回调
const handleBlur = (row, $index) => {
  //输入为空
  if (row.valueName.trim() === "") {
    ElMessage({
      type: "error",
      message: "输入不能为空",
    });
    attrObj.attrValueList.splice($index, 1);
    return;
  }
  //属性值重复
  const repeat = attrObj.attrValueList.find((item) => {
    if (item !== row) {
      return item.valueName === row.valueName;
    }
  });
  if (repeat) {
    attrObj.attrValueList.splice($index, 1);
    ElMessage({
      type: "error",
      message: "属性值不能重复",
    });
    return;
  }

  row.isEdit = !row.isEdit;
};
//点击span回调
const handleClick = (row, $index) => {
  row.isEdit = !row.isEdit;
  //自动聚焦
  nextTick(() => {
    inputArr.value[$index].focus();
  });
};
</script>

<style>
</style>