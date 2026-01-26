// 登录接口需要携带参数ts类型
export interface loginForm {
  username: string,
  password: string
}

export interface responceData {
  code: number,
  message: string,
  ok: boolean
}
// 登录接口返回数据类型
export interface loginResponseData extends responceData {
  data: string

}

interface userInfo {
  "data": {
    "avatar": string,
    "buttons": string[],
    "name": string,
    "roles": string[],
    "routes": string[]
  },

}
// 定义服务器返回用户信息相关的数据类型

export interface userReponseData extends responceData {
  data: userInfo

}

