import request from './request'
import $util from './util'

const serverUrl = $util.serverUrl

export default {
  /**
   * 营销 -通用接口
   */
  // 查询优惠券列表 - 分页查询
  actCouponListQuery(data) {
    return request.post(serverUrl(`act/couponListQuery`), data)
  },
  // 查询中央厨房名称 - 下拉查询
  actCfdListQuery(data) {
    return request.post(serverUrl(`cfd/cfdListQuery`), data)
  },
  // 查询中央厨房名称 - 查询服务区域列表下拉查询
  actRegionListQuery(data) {
    return request.post(serverUrl(`cfd/regionListQuery`), data)
  },
  /**
   * 兑换码活动
   */
  // 兑换码活动 - 分页查询
  actCodePageQuery(data) {
    return request.post(serverUrl(`act/codePageQuery`), data)
  },
  // 兑换码活动 - 新增
  actCodeAdd(data) {
    return request.post(serverUrl(`act/codeAdd`), data)
  },
  // 兑换码活动 - 修改
  actCodeUpd(data) {
    return request.post(serverUrl(`act/codeUpd`), data)
  },
  // 兑换码活动 - 兑换码活动明细
  actCodeDetailQuery(data) {
    return request.post(serverUrl(`act/codeDetailQuery`), data)
  },
  // 兑换码活动 - 查询领取详细
  actCodeClaimPageQuery(data) {
    return request.post(serverUrl(`act/codeClaimPageQuery`), data)
  },
  //  兑换码活动 - 修改兑换码状态
  actCodeStatusChange(data) {
    return request.post(serverUrl(`act/codeStatusChange`), data)
  },

  /**
   * 拼团返利活动
   */
  // 拼团返利活动 - 列表
  actGrpPageQuery(data) {
    return request.post(serverUrl(`act/grpPageQuery`), data)
  },
  // 拼团返利活动 查询详情
  actGrpDetailQuery(data) {
    return request.post(serverUrl(`act/grpDetailQuery`), data)
  },
  // 拼团返利活动 - 新增
  actGrpAdd(data) {
    return request.post(serverUrl(`act/grpAdd`), data)
  },
  // 拼团返利活动 - 修改
  actGrpUpd(data) {
    return request.post(serverUrl(`act/grpUpd`), data)
  },
  // 拼团返利活动 - 修改返利状态
  actGrpStatusChange(data) {
    return request.post(serverUrl(`act/grpStatusChange`), data)
  },
  // 拼团返利活动 - 返利详情
  actGrpStatPageQuery(data) {
    return request.post(serverUrl(`act/grpStatPageQuery`), data)
  },

  /**
   * 优惠券活动
   */
  // 优惠券活动 - 列表查询
  actCouponActPageQuery(data) {
    return request.post(serverUrl(`act/couponActPageQuery`), data)
  },
  // 优惠券活动 - 明细
  actCouponActDetailQuery(data) {
    return request.post(serverUrl(`act/couponActDetailQuery`), data)
  },
  // 优惠券活动 - 新增
  actCouponActAdd(data) {
    return request.post(serverUrl(`act/couponActAdd`), data)
  },
  // 优惠券活动 - 修改
  actCouponActUpd(data) {
    return request.post(serverUrl(`act/couponActUpd`), data)
  },
  // 优惠券活动 - 修改优惠券状态
  actCouponActStatusChange(data) {
    return request.post(serverUrl(`act/couponActStatusChange`), data)
  },
  /**
   * 优惠券信息管理
   */
  // 优惠券信息管理 - 列表查询
  actCouponPageQuery(data) {
    return request.post(serverUrl(`act/couponPageQuery`), data)
  },
  // 优惠券信息管理 - 查询优惠券详情
  actCouponDetailQuery(data) {
    return request.post(serverUrl(`act/couponDetailQuery`), data)
  },
  // 优惠券信息管理 - 新增
  actCouponAdd(data) {
    return request.post(serverUrl(`act/couponAdd`), data)
  },
  // 优惠券信息管理 - 新增
  actCouponUpd(data) {
    return request.post(serverUrl(`act/couponUpd`), data)
  },
  // 优惠券信息管理 - 分页查询优惠卷领取详情
  actCouponClaimPageQuery(data) {
    return request.post(serverUrl(`act/couponClaimPageQuery`), data)
  },
  // 优惠券信息管理 - 查询发放优惠券
  couponUserListQuery(data) {
    return request.post(serverUrl(`user/userListQuery`), data)
  },
  // 优惠券信息管理 - 发放优惠券
  actCouponDistribute(data) {
    return request.post(serverUrl(`act/couponDistribute`), data)
  },
  // 优惠券信息管理 - 优惠卷状态变更
  actCouponStatusChange(data) {
    return request.post(serverUrl(`act/couponStatusChange`), data)
  },
  // 优惠券信息管理 - 优惠卷作废
  actCouponClaimAbolish(data) {
    return request.post(serverUrl(`act/couponClaimAbolish`), data)
  }
}
