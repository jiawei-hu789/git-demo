<template>
  <div>
    <el-card>
      <el-form inline class="form">
        <el-form-item label="用户名：">
          <el-input placeholder="请输入用户名" v-model="searchName"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="search">搜索</el-button>
          <el-button type="default" @click="reload">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card style="margin: 20px">
      <el-button
        type="primary"
        style="margin: 10px"
        @click="addUser"
        v-has="`btn.User.add`"
        >添加用户</el-button
      >
      <el-button
        type="primary"
        style="margin: 10px"
        :disabled="!idList.length"
        @click="batchRemove"
      >
        批量删除</el-button
      >
      <el-table
        border
        style="width: 100%"
        :data="userList"
        @selection-change="selectionchange"
      >
        <el-table-column type="selection" width="100" align="center" />
        <el-table-column type="index" label="#" width="100" align="center" />
        <el-table-column
          label="用户名"
          width="100"
          align="center"
          prop="username"
        />
        <el-table-column
          label="用户昵称"
          width="100"
          align="center"
          prop="name"
        />
        <el-table-column
          label="用户角色"
          width="100"
          align="center"
          prop="roleName"
          show-overflow-tooltip
        />
        <el-table-column
          label="创建时间"
          width="100"
          align="center"
          prop="createTime"
          show-overflow-tooltip
        />
        <el-table-column
          label="更新时间"
          width="100"
          align="center"
          prop="updateTime"
          show-overflow-tooltip
        />
        <el-table-column label="操作" align="center">
          <template #default="{ row }">
            <el-button type="primary" icon="UserFilled" @click="assignRole(row)"
              >分配角色</el-button
            >
            <el-button type="primary" icon="edit" @click="editUser(row)"
              >编辑</el-button
            >
            <el-button type="primary" icon="delete" @click="removeUser(row)"
              >删除</el-button
            >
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
        @current-change="getUserPage"
        @size-change="handleSizeChange"
      />
    </el-card>

    <!-- 抽屉 -->
    <el-drawer v-model="drawerUpdate" @close="handleClose">
      <template #header>
        <h4>{{ userObj.id ? "编辑用户" : "添加用户" }}</h4>
      </template>
      <template #default>
        <el-form :rules="rules" :model="userObj" ref="formDOM">
          <el-form-item label="用户姓名：" prop="username">
            <el-input placeholder="请输入用户姓名" v-model="userObj.username">
            </el-input>
          </el-form-item>
          <el-form-item label="用户昵称：" prop="name">
            <el-input
              placeholder="请输入用户昵称："
              v-model="userObj.name"
            ></el-input>
          </el-form-item>
          <el-form-item label="用户密码：" v-show="!userObj.id" prop="password">
            <el-input
              placeholder="请输入用户密码："
              v-model="userObj.password"
            ></el-input>
          </el-form-item>
        </el-form>
      </template>
      <template #footer>
        <div style="flex: auto">
          <el-button @click="cancelClick">取消</el-button>
          <el-button type="primary" @click="confirmClick">确定</el-button>
        </div>
      </template>
    </el-drawer>

    <el-drawer v-model="drawerRole">
      <template #header>
        <h4>分配角色</h4>
      </template>
      <template #default>
        <el-form>
          <el-form-item label="用户名：">
            <el-input
              placeholder="请输入用户名"
              v-model="userObj.username"
              :disabled="true"
            ></el-input>
          </el-form-item>
          <el-form-item label="角色列表">
            <el-checkbox
              v-model="checkAll"
              :indeterminate="isIndeterminate"
              @change="handleCheckAllChange"
            >
              全选
            </el-checkbox>
            <el-checkbox-group
              v-model="checkedRoles"
              @change="handleCheckedCitiesChange"
            >
              <el-checkbox
                v-for="role in allRoles"
                :key="role"
                :label="role.roleName"
                :value="role"
              >
                {{ role.roleName }}
              </el-checkbox>
            </el-checkbox-group>
          </el-form-item>
        </el-form>
      </template>
      <template #footer>
        <div style="flex: auto">
          <el-button @click="cancel">取消</el-button>
          <el-button type="primary" @click="confirm">确定</el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script lang='ts' setup>
import { ElMessage } from "element-plus";
import {
  reqUserPage,
  reqAddUser,
  reqUpdateUser,
  reqAllRole,
  reqassginRole,
  reqbatchRemove,
  reqRemoveUser,
} from "@/api/acl/user/index";
import { ref, onMounted, reactive } from "vue";
import type { userInfo } from "@/api/acl/user/type";
let curPage = ref(1);
let limit = ref(3);
let total = ref(30);
const handleSizeChange = () => {
  getUserPage();
};
let drawerUpdate = ref<boolean>(false);
let drawerRole = ref<boolean>(false);
let userList = ref<userInfo[]>();
//批量删除idlist
let idList = ref<number[]>([]);
let searchName = ref("");
import type { CheckboxValueType } from "element-plus";
//是否全选
const checkAll = ref(false);
const isIndeterminate = ref(true);
//勾选的角色列表
let checkedRoles = ref([]);
let allRoles = ref<string[]>([]);
const validateUsername = (rules, value: any, callback) => {
  if (value === "") {
    callback(new Error("Please input the username"));
  } else {
    if (value.length < 3) {
      callback(new Error("username bigger than 3"));
    }
    callback();
  }
};
const validatePassword = (rules, value: any, callback) => {
  if (value === "") {
    callback(new Error("Please input the password"));
  } else {
    if (value.length < 3) {
      callback(new Error("password bigger than 3"));
    }
    callback();
  }
};
const validateName = (rules, value: any, callback) => {
  if (value === "") {
    callback(new Error("Please input the password"));
  } else {
    if (value.length < 3) {
      callback(new Error("password bigger than 3"));
    }
    callback();
  }
};
//校验规则
const rules = {
  username: [{ validator: validateUsername, trigger: "blur", required: true }],
  password: [{ validator: validatePassword, trigger: "blur", required: true }],
  name: [{ validator: validateName, trigger: "blur", required: true }],
};
//全选
const handleCheckAllChange = (val: boolean) => {
  checkedRoles.value = val ? allRoles.value : [];
  isIndeterminate.value = false;
};
//勾选某一个
const handleCheckedCitiesChange = (value: string[]) => {
  const checkedCount = value.length;
  checkAll.value = checkedCount === allRoles.value.length;
  isIndeterminate.value =
    checkedCount > 0 && checkedCount < allRoles.value.length;
};
//收集新增、修改用户信息
let userObj = reactive({
  name: "",
  username: "",
  password: "",
  id: "",
});
let formDOM = ref();
onMounted(() => {
  getUserPage();
});
//获取用户分页
const getUserPage = async (pager = 1) => {
  curPage.value = pager;
  const result = await reqUserPage(
    curPage.value,
    limit.value,
    searchName.value
  );
  if (result.code === 200) {
    total.value = result.data.total;
    userList.value = result.data.records;
  }
};
//分配角色
const assignRole = async (row) => {
  drawerRole.value = true;
  Object.assign(userObj, row);
  const result = await reqAllRole(userObj.id);
  if (result.code === 200) {
    allRoles.value = result.data.allRolesList;
    checkedRoles.value = result.data.assignRoles;
  }
};
//
const handleClose = () => {
  drawerUpdate.value = false;
  //清除检验提示
  formDOM.value.clearValidate();
};
//cancel
const cancelClick = () => {
  drawerUpdate.value = false;
  //清除检验提示
  formDOM.value.clearValidate();
};
//confirm
const confirmClick = async () => {
  //整个表单校验
  await formDOM.value.validate();
  //编辑
  if (userObj.id) {
    const result = await reqUpdateUser(userObj);
    if (result.code === 200) {
      ElMessage({
        type: "success",
        message: "修改成功",
      });
      getUserPage(curPage.value);
      //若修改当前登录用户信息 需要退出登录
      window.location.reload();
    }
  } else {
    const result = await reqAddUser(userObj);
    if (result.code === 200) {
      ElMessage({
        type: "success",
        message: "添加成功",
      });
      getUserPage();
    }
  }

  drawerUpdate.value = false;
};

//cancel
const cancel = () => {
  drawerRole.value = false;
};
//
const confirm = async () => {
  let roleIdList = checkedRoles.value.map((item) => item.id);
  let data = {
    roleIdList,
    userID: userObj.id,
  };
  const result = await reqassginRole(data);
  if (result.code === 200) {
    ElMessage({
      type: "success",
      message: "分配成功",
    });
    drawerRole.value = false;
    getUserPage(curPage.value);
  }
};
//添加用户按钮
const addUser = () => {
  Object.assign(userObj, {
    name: "",
    username: "",
    password: "",
    id: "",
  });
  drawerUpdate.value = true;
};
//编辑用户
const editUser = (row) => {
  drawerUpdate.value = true;
  Object.assign(userObj, row);
};
//删除用户
const removeUser = async (row) => {
  const result = await reqRemoveUser(row.id);
  if (result.code === 200) {
    ElMessage({
      type: "success",
      message: "删除成功",
    });
    getUserPage(userList.value.length > 1 ? curPage.value : curPage.value - 1);
  }
};
//
const selectionchange = (a) => {
  idList.value = a.map((item) => item.id);
};
//批量删除
const batchRemove = async () => {
  const result = await reqbatchRemove(idList.value);
  if (result.code === 200) {
    ElMessage({
      type: "success",
      message: "删除成功",
    });
  } else {
    ElMessage({
      type: "error",
      message: "删除失败",
    });
  }
};
//搜索
const search = () => {
  getUserPage();
};
//重置
const reload = () => {
  window.location.reload();
};
</script>

<style lang="scss" scoped>
.form {
  display: flex;
  justify-content: space-between;
}
</style>