import request from "../../../utils/request";

enum API {
  GETSPUPAGE_URL = '/admin/product/',
  GETALLTRADEMARK_URL = '/admin/product/baseTrademark/getTrademarkList',
  GETSPUPIMG_URL = '/admin/product/spuImageList/',
  GETSALELIST_URL = '/admin/product/spuSaleAttrList/',
  GETALLSALE = '/admin/product/baseSaleAttrList',
  ADDSPU_URL = '/admin/product/saveSpuInfo',
  UPDATESPU_URL = '/admin/product/updateSpuInfo',
  ADDSKU_URL = '/admin/product/saveSkuInfo',
  GETSKUBYSPUID_URL = '/admin/product/findBySpuId/',
  DELETESPU_URL = '/admin/product/deleteSpu/'
}

export const reqSpuPage = (page: number, limit: number, c3id: number | string) => request.get<any, any>(API.GETSPUPAGE_URL + `${page}/${limit}?category3Id=${c3id}`)
//获取品牌列表
export const reqTrademark = () => request.get<any, any>(API.GETALLTRADEMARK_URL)
//获取图片
export const reqSpuImg = (spuid: number) => request.get<any, any>(API.GETSPUPIMG_URL + spuid)
//获取销售属性
export const reqSaleList = (spuid: number) => request.get<any, any>(API.GETSALELIST_URL + spuid)
//获取所有销售属性
export const reqAllSale = () => request.get<any, any>(API.GETALLSALE)
//新增spu//更新spu
export const reqaddORupdate = (data: any) => {
  if (data.id) {
    return request.post<any, any>(API.UPDATESPU_URL)
  }
  else {
    return request.post<any, any>(API.ADDSPU_URL)
  }
}
//添加sku
export const reqAddsku = () => request.post<any, any>(API.ADDSKU_URL)
//spu找sku
export const reqFindSku = (spuid: number) => request.get<any, any>(API.GETSKUBYSPUID_URL + spuid)
//删除spu
export const reqDeleteSpu = (spuid: number) => request.delete<any, any>(API.DELETESPU_URL + spuid)


