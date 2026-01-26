export interface responceData {
  code: number,
  message: string,
  ok: boolean
}
interface categoryObj {
  id: number | string
  name: string
  category1ID?: number
  category2ID?: number
}
export interface Categoryresponce extends responceData {
  data: categoryObj[]
}