//用户信息类型
export interface userInfo {
  createTime?: string,
  id?: string | number,
  name: string
  password: string,
  phone?: string,
  roleName?: string,
  updateTime?: string,
  username: string
}