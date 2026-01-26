import request from "../../../utils/request";
enum API {
  GETUSERPAGE_URL = '/admin/acl/user/',
  ADDUSER_URL = '/admin/acl/user/save',
  UPDATEUSER_URL = '/admin/acl/user/update',
  GETALLROLE_URL = '/admin/acl/user/toAssign/',
  ASSIGNROLE_URL = '/admin/acl/user/doAssignRole',
  REMOVEUSER_URL = '/admin/acl/user/remove/',
  BATCHREMOVE_URL = '/admin/acl/user/batchRemove'
}

//获取用户分页列表
export const reqUserPage = (page: number, limit: number, username: string) => request.get<any, any>(API.GETUSERPAGE_URL + `${page}/${limit}?username=${username}`)
//新增
export const reqAddUser = (data) => request.post<any, any>(API.ADDUSER_URL, data)

export const reqUpdateUser = (data) => request.put<any, any>(API.UPDATEUSER_URL, data)

//角色分配
export const reqAllRole = (adminid: number | string) => request.get<any, any>(API.GETALLROLE_URL + adminid)

export const reqassginRole = (data) => request.post<any, any>(API.ASSIGNROLE_URL, data)

//删除用户
export const reqRemoveUser = (adminid: number | string) => request.delete<any, any>(API.REMOVEUSER_URL + adminid)

export const reqbatchRemove = (data: number[]) => request.delete<any, any>(API.BATCHREMOVE_URL, data)