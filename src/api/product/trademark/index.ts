import request from "../../../utils/request";
import type { markResponceData } from './type'
enum API {
  MARK_URL = '/admin/product/baseTrademark',
  ADDMARK_URL = '/admin/product/baseTrademark/save',
  UPDATEMARK_URL = '/admin/product/baseTrademark/update',
  GETMARKLIST_URL = '/admin/product/baseTrademark/getTrademarkList',
  DELETEMARK_URL = '/admin/product/baseTrademark/remove'
}
//获取品牌分页列表
export const reqMark = (page: number, limit: number) => request.get<any, markResponceData>(API.MARK_URL + `/${page}/${limit}`)

//获取所有
export const reqAllMark = () => request.get<any, any>(API.GETMARKLIST_URL)
//新增品牌
export const reqAddMark = (data) => request.post<any, any>(API.ADDMARK_URL, data)
//修改品牌
export const reqUpdateMark = (data) => request.put<any, any>(API.UPDATEMARK_URL, data)
//删除品牌
export const reqDelMark = (id) => request.delete<any, any>(API.DELETEMARK_URL + '/' + id)