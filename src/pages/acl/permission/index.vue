<template>
  <el-table
    :data="MenuList"
    style="width: 100%; margin-bottom: 20px"
    row-key="id"
    border
  >
    <el-table-column prop="name" label="名称" sortable />
    <el-table-column prop="code" label="权限值" sortable />
    <el-table-column prop="updateTime" label="修改时间" sortable />
    <el-table-column label="操作" sortable>
      <template #default="{ row }">
        <el-button type="primary" :disabled="!row.children">添加菜单</el-button>
        <el-button type="primary" :disabled="row.level === 1">编辑</el-button>
        <el-button type="primary" :disabled="row.level === 1">删除</el-button>
      </template>
    </el-table-column>
  </el-table>
</template>

<script lang='ts' setup>
import { reqMenuList } from "@/api/acl/menu/index";
import { ref, onMounted, reactive } from "vue";
const tableData = [
  {
    id: 1,
    date: "2016-05-02",
    name: "wangxiaohu",
    address: "No. 189, Grove St, Los Angeles",
  },
  {
    id: 2,
    date: "2016-05-04",
    name: "wangxiaohu",
    address: "No. 189, Grove St, Los Angeles",
  },
  {
    id: 3,
    date: "2016-05-01",
    name: "wangxiaohu",
    address: "No. 189, Grove St, Los Angeles",
    children: [
      {
        id: 31,
        date: "2016-05-01",
        name: "wangxiaohu",
        address: "No. 189, Grove St, Los Angeles",
      },
      {
        id: 32,
        date: "2016-05-01",
        name: "wangxiaohu",
        address: "No. 189, Grove St, Los Angeles",
      },
    ],
  },
  {
    id: 4,
    date: "2016-05-03",
    name: "wangxiaohu",
    address: "No. 189, Grove St, Los Angeles",
  },
];
let MenuList = ref([]);
onMounted(async () => {
  const result = await reqMenuList();
  if (result.code === 200) {
    MenuList.value = result.data;
  }
});
</script>

<style>
</style>