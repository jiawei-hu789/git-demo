import axios from "axios";
import { useUserStore } from '../store/user'
//axios二次封装
const request = axios.create({
  //基础路径
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 5000
})

//请求拦截器
request.interceptors.request.use(config => {
  const userStore = useUserStore()
  if (userStore.token) {
    config.headers.token = userStore.token
  }

  //返回配置对象 headers 携带公共参数
  // config.headers.token = 'abc'
  // console.log(config);
  return config
})

//响应拦截器
request.interceptors.response.use((response) => {
  // console.log('响应内容', response.data);
  //成功回调 简化数据
  return response.data
}, (error) => {
  return Promise.reject(error)
})

export default request