import { createApp } from 'vue'
import App from './App.vue'
//环境变量
console.log(import.meta.env);
import routers from './router'
//全局样式
import '@/styles/index.scss'
import ElementPlus from "element-plus"
import 'element-plus/dist/index.css'

//引入字体图标全局注册
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
//svg
import 'virtual:svg-icons-register'
//element 暗黑模式
// if you just want to import css
import 'element-plus/theme-chalk/dark/css-vars.css'
//引入全局组件插件
import GlobalComponent from './components'
const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
//引入大仓库
import pinia from './store';
import { hasBtnPErmission } from './directives';
hasBtnPErmission(app)
app.use(ElementPlus).use(routers).use(pinia).use(GlobalComponent).mount('#app')
