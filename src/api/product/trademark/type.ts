import type { responceData } from '../../user/type'

interface data {
  "current": number,
  "pages": number,
  "records": [
    {
      "ID": number,
      "createTime": {
        "time.Time": string
      },
      "id": number,
      "logoUrl": string,
      "tmName": string,
      "updateTime": {
        "time.Time": string
      }
    }
  ],
  "searchCount": boolean,
  "size": number,
  "total": number
}
export interface markResponceData extends responceData {
  data: data
}