import request from "../../../utils/request";

enum API {
  GETSKUPAGE_URL = '/admin/product/list/',
  ONSALESKU_URL = '/admin/product/onSale/',
  CANCELSKU_URL = '/admin/product/cancelSale/'
}
//获取sku分页列表
export const reqSkuPage = (page: number, limit: number) => request.get<any, any>(API.GETSKUPAGE_URL + `${page}/${limit}`)
//上下架sku
export const reqonSale = (skuid: number) => request.get<any, any>(API.ONSALESKU_URL + skuid)
export const reqCancel = (skuid: number) => request.get<any, any>(API.CANCELSKU_URL + skuid)