<template>
  <div>
    <el-card style="width: 100%">
      <el-button
        icon="plus"
        type="primary"
        @click="showDialog"
        v-has="`btn.Trademark.add`"
        >添加品牌</el-button
      >
      <!-- 对话框组件 -->
      <el-dialog
        v-model="dialogVisible"
        :title="form.id === null ? '添加品牌' : '修改品牌'"
        width="500"
        @close="handleClose"
      >
        <el-form :model="form" :rules="rules" ref="Formref">
          <el-form-item label="品牌名称" prop="tmName">
            <el-input v-model="form.tmName"></el-input>
          </el-form-item>
          <el-form-item label="品牌LOGO" prop="logoUrl">
            <el-upload
              class="avatar-uploader"
              action="/api/admin/product/fileUpload"
              :show-file-list="false"
              :on-success="handleAvatarSuccess"
              :before-upload="beforeAvatarUpload"
              :headers="headers"
            >
              <img
                v-if="form.logoUrl"
                :src="form.logoUrl"
                class="avatar"
                style="width: 100px; height: 100px"
              />
              <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
            </el-upload>
          </el-form-item>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cnacel">取消</el-button>
            <el-button type="primary" @click="addMark"> 确认 </el-button>
          </div>
        </template>
      </el-dialog>
      <!-- 表格组件 -->
      <el-table :data="tableData" border style="width: 100%" class="table">
        <el-table-column
          prop=""
          label="序号"
          width="80"
          align="center"
          type="index"
        />
        <el-table-column prop="tmName" label="品牌名称" width="180" />
        <!-- 插槽 -->
        <el-table-column label="品牌LOGO">
          <template #default="{ row }">
            <img
              :src="row.logoUrl"
              alt=""
              style="width: 100px; height: 100px"
            />
          </template>
        </el-table-column>
        <el-table-column label="品牌操作">
          <template #default="{ row }">
            <el-button
              icon="edit"
              type="primary"
              @click="handleEdit(row)"
            ></el-button>

            <el-popconfirm
              width="220"
              icon="Delete"
              icon-color="#626AEF"
              title="确认删除？"
              ref="popconfirm"
            >
              <template #reference>
                <el-button icon="delete" type="primary"></el-button>
              </template>
              <template #actions="{ cancel }">
                <el-button size="small" @click="cancel">取消</el-button>
                <el-button
                  type="danger"
                  size="small"
                  @click="handleDelete(row)"
                >
                  确认
                </el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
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
  </div>
</template>

<script lang='ts' setup>
import { ref, onMounted, reactive } from "vue";
import {
  reqMark,
  reqAddMark,
  reqAllMark,
  reqUpdateMark,
  reqDelMark,
} from "@/api/product/trademark";
import { useUserStore } from "@/store/user";
import { ElMessage } from "element-plus";
let popconfirm = ref();
let curPage = ref(1);
let limit = ref(3);
let total = ref(10);
let tableData = ref([]);
let dialogVisible = ref(false);
const userStore = useUserStore();
const headers = { Token: userStore.token };
const Formref = ref();
const validatetmName = (rules, value, callback) => {
  if (value.trim().length < 2) {
    callback(new Error("名称不小于2位"));
  } else {
    callback();
  }
};
const validatelogoUrl = (rules, value, callback) => {
  if (value) {
    callback();
  } else {
    callback(new Error("请上传图片"));
  }
};
//表单校验规则
const rules = {
  tmName: [{ validator: validatetmName, trigger: "blur", required: true }],
  logoUrl: [{ validator: validatelogoUrl, trigger: "blur", required: true }],
};
//关闭对话框回调
const handleClose = () => {
  //清除提示
  Formref.value.clearValidate();
};
//组件挂载发请求
onMounted(() => {
  getMarkData();
});
//当前页数修改
const handleCurrentChange = () => {
  getMarkData(curPage.value);
};
const handleSizeChange = () => {
  getMarkData(curPage.value);
};

//获取数据
const getMarkData = async (pager = 1) => {
  curPage.value = pager;
  const result = await reqMark(curPage.value, limit.value);
  console.log(result);
  if (result.code === 200) {
    total.value = result.data.total;
    tableData.value = result.data.records;
  }
};
//上传图片 限制文件格式和大小
const beforeAvatarUpload = (rawFile) => {
  if (rawFile.type !== "image/jpeg" && rawFile.type !== "image/png") {
    ElMessage.error("Avatar picture must be JPG format!");
    return false;
  } else if (rawFile.size / 1024 / 1024 > 2) {
    ElMessage.error("Avatar picture size can not exceed 2MB!");
    return false;
  }
  return true;
};
//上传图片成功
const handleAvatarSuccess = (response) => {
  console.log("##", response);
  form.logoUrl = response.data;
  //清除提示文字
  Formref.value.clearValidate("logoUrl");
};
//新增品牌业务
let form = reactive({
  id: null,
  logoUrl: "",
  tmName: "",
});
const cnacel = () => {
  dialogVisible.value = false;
};
const addMark = async () => {
  //校验整个form 全部通过返回成功promise
  await Formref.value.validate();
  //新增
  if (form.id === null) {
    let result = await reqAddMark(form);
    if (result.code === 200) {
      ElMessage({
        type: "success",
        message: "添加品牌成功",
      });
      dialogVisible.value = false;
      getMarkData();
    }
  }
  //修改
  else {
    let result = await reqUpdateMark(form);
    if (result.code === 200) {
      ElMessage({
        type: "success",
        message: "修改品牌成功",
      });
      dialogVisible.value = false;
      getMarkData(curPage.value);
      form.id = null;
    }
  }
};
//编辑按钮
const handleEdit = (row) => {
  dialogVisible.value = true;
  Object.assign(form, row);
};
//添加按钮
const showDialog = () => {
  Object.assign(form, {
    id: null,
    logoUrl: "",
    tmName: "",
  });
  dialogVisible.value = true;
};
//删除品牌
const handleDelete = async (row) => {
  const result = await reqDelMark(row.id);
  if (result.code === 200) {
    popconfirm.value.hide();
    ElMessage({
      type: "success",
      message: "删除成功",
    });
    getMarkData(tableData.value.length > 1 ? curPage.value : curPage.value - 1);
  }
};
</script>


<style lang="scss" scoped>
.table {
  margin-top: 30px;
}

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