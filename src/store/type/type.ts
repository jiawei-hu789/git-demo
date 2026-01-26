//定义usestore数据类型
import type { RouteRecordRaw } from 'vue-router'
import type { userInfo } from '@/api/user/type.ts'
export interface userState {
  token: string,
  menuRouters: RouteRecordRaw[],
  userInfo: userInfo
}