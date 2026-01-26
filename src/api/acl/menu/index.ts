import request from "../../../utils/request";
enum API {
  GETMENULIST_URL = '/admin/acl/permission',
  ADDMENU_URL = '/admin/acl/permission/save'
}

//获取菜单列表
export const reqMenuList = () => request.get<any, any>(API.GETMENULIST_URL)
//