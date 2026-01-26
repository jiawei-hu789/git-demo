import { defineStore } from 'pinia'
import { reqLogin, reqUserInfo, reqLogout } from "@/api/user";
//引入数据类型
import type { loginForm } from "@/api/user/type"
import type { userState } from '../type/type.js'
import router from '@/router'

//引入深拷贝方法
import cloneDeep from 'lodash/cloneDeep'
//引入表
import { constantRouters, asyncRouters, anyRouters } from '../../router/routers.js'
const filterRouters = (asynro: any, match: any) => {
  const result = asynro.filter(item => {
    if (match.includes(item.name)) {
      if (item.children) {
        item.children = filterRouters(item.children, match)
      }
      return true
    }
  })
  return result
}
export const useUserStore = defineStore('user', {
  state: (): userState => {
    return { 'token': '', menuRouters: constantRouters, userInfo: {} }
  },
  //持久化存储
  persist: true,
  actions: {
    //async函数返回promise对象(取决于函数的返回值)
    async userLogin(data: loginForm) {
      const result = await reqLogin(data)
      if (result.code === 200) {
        this.token = result.data
        return 'ok' //return Promise.resolve(ok)
      }
      else {
        throw new Error(result.message)
        // return Promise.reject(new Error(result.message))
      }

    },
    //获取用户信息
    async getUserInfo() {
      const result = await reqUserInfo()
      if (result.code === 200) {
        this.userInfo = result.data
        //异步路由
        const asyncList = filterRouters(cloneDeep(asyncRouters), result.data.routes)
        //菜单
        this.menuRouters = [...constantRouters, ...asyncList, anyRouters]
        let arr = [...asyncList, anyRouters]
        //路由表只注册了常量路由，追加异步路由和任意路由
        arr.forEach(item => {
          router.addRoute(item)
        })
        return 'ok'
      }
      else {
        return Promise.reject('获取用户信息失败')
      }

    },
    //退出登录
    async logOut() {
      const result = await reqLogout()
      if (result.code === 200) {
        this.token = ''
        this.userInfo = {}
        return 'ok'
      }
      else {
        return Promise.reject(new Error(result.message))
      }
    }
  },
  getters: {

  }
})