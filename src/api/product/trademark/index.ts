// 品牌管理模块接口
import request from "@/utils/request";
import type { Trademark, TrademarkResponseData } from "./type";

// 各接口地址
const API = {
  // 获取已有品牌接口地址
  EXISTING_TRADEMARKS_URL: "/admin/product/baseTrademark/", // {page}/{limit}
  // 新增品牌接口地址
  ADD_TRADEMARK_URL: "/admin/product/baseTrademark/save",
  // 修改品牌接口地址
  UPDATE_TRADEMARK_URL: "/admin/product/baseTrademark/update",
  // 删除品牌接口地址
  DELETE_TRADEMARK_URL: "/admin/product/baseTrademark/remove/", // {id}
};

// 获取已有品牌
export const reqHasTrademark = async (page: number, limit: number) => {
  return await request.get<any, TrademarkResponseData>(
    API.EXISTING_TRADEMARKS_URL + `${page}/${limit}`,
  );
};

//添加与修改已有品牌接口
export const reqAddOrUpdateTrademark = async (data: Trademark) => {
  //修改已有品牌
  if (data.id) {
    return await request.put<any, any>(API.UPDATE_TRADEMARK_URL, data);
  } else {
    //新增品牌
    return await request.post<any, any>(API.ADD_TRADEMARK_URL, data);
  }
};

// 删除品牌
export const reqDeleteTrademark = async (id: number) => {
  return await request.delete<any, any>(API.DELETE_TRADEMARK_URL + id);
};

// // 新增品牌
// export const reqAddTrademark = async (data: Trademark) => {
//   return await request.post<any, any>(API.ADD_TRADEMARK_URL, data);
// };

// // 修改品牌
// export const reqUpdateTrademark = async (data: any) => {
//   return await request.put<any, any>(API.UPDATE_TRADEMARK_URL, data);
// };
