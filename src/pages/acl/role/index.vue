<template>
  <el-card>
    <el-form inline class="form">
      <el-form-item label="用户名：">
        <el-input placeholder="请输入用户名"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary">搜索</el-button>
        <el-button type="default">重置</el-button>
      </el-form-item>
    </el-form>
  </el-card>
  <el-card style="margin: 20px">
    <el-button type="primary" style="margin: 10px">添加角色</el-button>
    <el-table border style="width: 130%" :data="roleList">
      <el-table-column type="index" label="#" width="130" align="center" />
      <el-table-column label="ID" width="130" align="center" prop="id" />
      <el-table-column
        label="职位名称"
        width="130"
        align="center"
        prop="roleName"
      />

      <el-table-column
        label="创建时间"
        width="130"
        align="center"
        prop="createTime"
        show-overflow-tooltip
      />
      <el-table-column
        label="更新时间"
        width="130"
        align="center"
        prop="updateTime"
        show-overflow-tooltip
      />
      <el-table-column label="操作" align="center">
        <template #default="{ row }">
          <el-button
            type="primary"
            icon="UserFilled"
            @click="assignPermission(row)"
            >分配权限</el-button
          >
          <el-button type="primary" icon="edit">编辑</el-button>
          <el-button type="primary" icon="delete">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页器 -->
    <el-pagination
      v-model:current-page="curPage"
      v-model:page-size="limit"
      :page-sizes="[3, 5, 7, 9]"
      :background="true"
      layout=" prev, pager, next, jumper,->,sizes,total"
      :total="total"
      @current-change="getRolePage"
      @size-change="handleSizeChange"
    />
  </el-card>
  <!-- 抽屉 -->
  <el-drawer v-model="drawer">
    <template #header>
      <h4>分配权限</h4>
    </template>
    <template #default>
      <el-tree
        style="max-width: 600px"
        :data="data"
        show-checkbox
        node-key="id"
        default-expand-all
        :default-checked-keys="defaultChecked"
        :props="defaultProps"
        ref="tree"
      />
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="cancelClick">取消</el-button>
        <el-button type="primary" @click="confirmClick">确定</el-button>
      </div>
    </template>
  </el-drawer>
</template>

<script lang='ts' setup>
import { ref, onMounted, reactive } from "vue";
import { reqRolePage, reqMenu, reqAssginRole } from "@/api/acl/role/index";
import { ElMessage } from "element-plus";
let curPage = ref(1);
let limit = ref(3);
let total = ref(30);
let roleList = ref();
let drawer = ref<boolean>(false);
let tree = ref();
const defaultProps = {
  children: "children",
  label: "name",
};
let data = ref();
let roleObj = reactive({
  createTime: "",
  id: "",
  remark: "",
  roleName: "",
  updateTime: "",
});
//默认选中数组
let defaultChecked = ref([]);
//收集选中数组
let checkedList = ref([]);
onMounted(() => {
  getRolePage();
});
const handleSizeChange = () => {
  getRolePage();
};
//
//获取用户分页
const getRolePage = async (pager = 1) => {
  curPage.value = pager;
  const result = await reqRolePage(curPage.value, limit.value);
  if (result.code === 200) {
    total.value = result.data.total;
    roleList.value = result.data.records;
  }
};
//分配权限
const assignPermission = async (row) => {
  Object.assign(roleObj, row);
  const result = await reqMenu(row.id);
  data.value = result.data;
  drawer.value = true;
  let empty = [];
  findChecked(data.value, empty);
  defaultChecked.value = empty;
};
const findChecked = (arr, initarr) => {
  arr.forEach((item) => {
    if (item.select === true && item.type === 2) {
      initarr.push(item.id);
    }
    if (item.children) {
      findChecked(item.children, initarr);
    }
  });
};
const cancelClick = () => {
  drawer.value = false;
};
//确认按钮
const confirmClick = async () => {
  let arr1 = tree.value.getCheckedKeys(false, true);
  let arr2 = tree.value.getHalfCheckedKeys(false, true);
  checkedList.value = [...arr1, ...arr2];
  const result = await reqAssginRole(roleObj.id, checkedList.value);
  if (result.code === 200) {
    ElMessage({
      type: "success",
      message: "分配成功",
    });
    drawer.value = false;
    window.location.reload();
  }
};
</script>

<style>
</style>