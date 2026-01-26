
import request from "../../../utils/request";
import type { Categoryresponce } from './type'
enum API {
  GETCAT1_URL = '/admin/product/getCategory1',
  GETCAT2_URL = '/admin/product/getCategory2/',
  GETCAT3_URL = '/admin/product/getCategory3/',
  GETATTR_URL = '/admin/product/attrInfoList/',
  UPDATAATTR_URL = '/admin/product/saveAttrInfo',
  DELETEATTR_URL = '/admin/product/deleteAttr/'
}
//获取分类api
export const reqCat1 = () => request.get<any, Categoryresponce>(API.GETCAT1_URL)
export const reqCat2 = (catgoryid1: number) => request.get<any, Categoryresponce>(API.GETCAT2_URL + catgoryid1)
export const reqCat3 = (catgoryid2: number) => request.get<any, Categoryresponce>(API.GETCAT3_URL + catgoryid2)
//获取属性值
export const reqAttr = (catgoryid1: number, catgoryid2: number, catgoryid3: number) => request.get<any, any>(API.GETATTR_URL + `${catgoryid1}/${catgoryid2}/${catgoryid3}`)

//添加、修改属性
export const reqUpdataAttr = (data) => request.post<any, any>(API.UPDATAATTR_URL, data)
//删除属性
export const reqDeleteAttr = (attrid: number | string) => request.delete<any, any>(API.DELETEATTR_URL + attrid)