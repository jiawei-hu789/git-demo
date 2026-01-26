import { createRouter, createWebHashHistory } from "vue-router";
//引入路由表
import { constantRouters, asyncRouters, anyRouters } from './routers.js'
import { useUserStore } from "@/store/user/index";
import NProgress from 'nprogress'
// import 'nprogress.js'
import 'nprogress/nprogress.css'
import { ElMessage } from "element-plus";

const router = createRouter({
  //路由模式hashf
  history: createWebHashHistory(),
  routes: constantRouters

})
//路由切换进度条业务
router.beforeEach(async (to, from, next) => {
  //组件外使用store
  NProgress.start();
  const userStore = useUserStore();
  const token = userStore.token
  //登录成功
  if (token) {
    if (to.path === '/login') {
      next('/')

    }
    else {
      if (userStore.userInfo.username) {
        //有用户信息 放行
        next()
      }
      else {
        //获取用户信息
        try {
          await userStore.getUserInfo()
          next()
        } catch (error) {
          //token过期 退出登录
          userStore.loginOut()
          next({ path: '/login' })
          ElMessage({
            type: 'error',
            message: error.message
          })
        }
      }
    }
  }
  //未登录
  else {
    if (to.path === '/login') {
      next()
    }
    else {
      next({ path: '/login' })
    }
  }

}
)
router.afterEach((to) => {
  NProgress.done();
  //修改网页标题
  document.title = to.meta.title
})
export default router