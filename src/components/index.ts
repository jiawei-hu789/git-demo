//注册为全局组件
//自定义插件

import SvgIcon from './SvgIcon/index.vue'
import Category from './Category/index.vue'

const allGlobalComponent = { SvgIcon, Category }
export default {
  install(app) {
    Object.keys(allGlobalComponent).forEach((key) => {
      app.component(key, allGlobalComponent[key])
    })
  }
}