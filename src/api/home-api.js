import request from "./request";
import $util from "./util";

const serverUrl = $util.serverUrl;
export default {
  // 用户优惠券分页查询
  getCouponList(data) {
    return request.post(
      serverUrl(`home/couponPageQuery`),
      data
    );
  },
  // 个人用户余额流水分页查询
  getPersonBalanceList(data) {
    return request.post(
      serverUrl(`home/perBalJnlPageQuery`),
      data
    );
  },
  // 企业员工余额餐补流水分页查询
  getSubBalanceList(data) {
    return request.post(
      serverUrl(`home/subBalJnlPageQuery`),
      data
    );
  },
  // 企业员工单餐餐补流水分页查询
  getSubDedList(data) {
    return request.post(
      serverUrl(`home/subDedJnlPageQuery`),
      data
    );
  },
  // 用户联系人新增
  userPickupAdd(data) {
    return request.post(
      serverUrl(`my/userPickupAdd`),
      data
    );
  },
  // 用户联系人修改
  userPickupUpd(data) {
    return request.post(
      serverUrl(`my/userPickupUpd`),
      data
    );
  },
  // 用户联系人删除
  userPickupDel(data) {
    return request.post(
      serverUrl(`my/userPickupDel`),
      data
    );
  },
  // 用户配送地址新增
  userAddrAdd(data) {
    return request.post(
      serverUrl(`my/userAddrAdd`),
      data
    );
  },
  // 用户配送地址修改
  userAddrUpd(data) {
    return request.post(
      serverUrl(`my/userAddrUpd`),
      data
    );
  },
  // 用户配送地址删除
  userAddrDel(data) {
    return request.post(
      serverUrl(`my/userAddrDel`),
      data
    );
  },
};
