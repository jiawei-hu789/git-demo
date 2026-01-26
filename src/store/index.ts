//创建大仓库

import { createPinia } from 'pinia'
//引入pinia持久化存储插件
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
export default pinia