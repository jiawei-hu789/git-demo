import request from "../../../utils/request";

enum API {
  GETROLEPAGE = '/admin/acl/role/',
  GETMENU_URL = '/admin/acl/permission/toAssign/',
  ASSIGNROLE_URL = '/admin/acl/permission/doAssign'
}

//获取角色分页列表
export const reqRolePage = (page: number, limit: number) => request.get<any, any>(API.GETROLEPAGE + `${page}/${limit}`)
//获取菜单
export const reqMenu = (roleID: number) => request.get<any, any>(API.GETMENU_URL + roleID)

//分配权限
export const reqAssginRole = (roleId: number, permissionId: number[]) => request.post<any, any>(API.ASSIGNROLE_URL + `?roleId=${roleId}&permissionId=${permissionId}`)