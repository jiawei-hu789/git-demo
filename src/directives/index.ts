//组件外使用pinia
// import pinia from "../store";
import { useUserStore } from '@/store/user/index'

//自定义指令
export const hasBtnPErmission = (app) => {
  app.directive('has', {
    mounted(el, binding) {
      const userStore = useUserStore()
      //el-DOM结点 binding-参数
      const { value } = binding
      // if (!userStore.userInfo.buttons.includes(value)) {
      //   el.parentNode.removeChild(el);
      // }

    }
  })
}