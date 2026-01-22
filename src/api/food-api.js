import request from "./request";
import $util from "./util";

const serverUrl = $util.serverUrl;
export default {
  // 中央厨房分页查询
  foodPageQuery(data) {
    return request.post(serverUrl(`food/foodPageQuery`), data);
  },
  // 查询菜品规格列表
  foodSkuListQuery(data) {
    return request.post(serverUrl(`food/foodSkuListQuery`), data);
  },
  // 新增菜品
  foodAdd(data) {
    return request.post(serverUrl(`food/foodAdd`), data);
  },
  // 修改菜品
  foodUpd(data) {
    return request.post(serverUrl(`food/foodUpd`), data);
  },
  // 查询菜品详情
  foodDetailQuery(data) {
    return request.post(serverUrl(`food/foodDetailQuery`), data);
  },
  // 菜品状态变更
  foodStatusChange(data) {
    return request.post(serverUrl(`food/foodStatusChange`), data);
  },
  // 查询菜品列表
  foodListQuery(data) {
    return request.post(serverUrl(`food/foodListQuery`), data);
  },
  // 分页查询菜品菜单列表
  menuPageQuery(data) {
    return request.post(serverUrl(`food/menuPageQuery`), data);
  },
  // 查询菜品分类列表
  menuListQuery(data) {
    return request.post(serverUrl(`food/menuListQuery`), data);
  },
  // 查询菜品菜单详情
  menuDetailQuery(data) {
    return request.post(serverUrl(`food/menuDetailQuery`), data);
  },
  // 新增菜品菜单
  menuAdd(data) {
    return request.post(serverUrl(`food/menuAdd`), data);
  },
  // 修改菜品菜单
  menuUpd(data) {
    return request.post(serverUrl(`food/menuUpd`), data);
  },
  // 删除菜品菜单
  menuDel(data) {
    return request.post(serverUrl(`food/menuDel`), data);
  },
};
