import request from './request'
import $util from './util'

const serverUrl = $util.serverUrl
export default {
  // 分页查询会员信息
  userPageQuery(data) {
    return request.post(serverUrl(`user/userPageQuery`), data)
  },
  // 查询会员信息详情
  userDetailQuery(data) {
    return request.post(serverUrl(`user/userDetailQuery`), data)
  },
  // 新增会员
  userAdd(data) {
    return request.post(serverUrl(`user/userAdd`), data)
  },
  // 修改会员
  userUpd(data) {
    return request.post(serverUrl(`user/userUpd`), data)
  },
  // 会员余额变更
  userBalChange(data) {
    return request.post(serverUrl(`user/userBalChange`), data)
  },
  // 查询会员列表
  userListQuery(data) {
    return request.post(serverUrl(`cfd/userListQuery`), data)
  },
  // 分页查询余额变更流水
  perBalJnlPageQuery(data) {
    return request.post(serverUrl(`user/perBalJnlPageQuery`), data)
  },
  // 分页查询充值套餐
  packagePageQuery(data) {
    return request.post(serverUrl(`user/packagePageQuery`), data)
  },
  // 查询充值套餐详情
  packageDetailQuery(data) {
    return request.post(serverUrl(`user/packageDetailQuery`), data)
  },
  // 新增充值套餐
  packageAdd(data) {
    return request.post(serverUrl(`user/packageAdd`), data)
  },
  // 修改充值套餐
  packageUpd(data) {
    return request.post(serverUrl(`user/packageUpd`), data)
  },
  // 分页查询充值订单
  rechargeOrderPageQuery(data) {
    return request.post(serverUrl(`user/rechargeOrderPageQuery`), data)
  },
  // 查询充值订单详情
  rechargeOrderDetailQuery(data) {
    return request.post(serverUrl(`user/rechargeOrderDetailQuery`), data)
  },
  // 充值订单退款
  rechargeOrderRefund(data) {
    return request.post(serverUrl(`user/rechargeOrderRefund`), data)
  }
}
