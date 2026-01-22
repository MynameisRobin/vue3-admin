import request from './request'
import $util from './util'

const serverUrl = $util.serverUrl
export default {
  // 分页查询企业绑定员工列表
  bindUserPageQuery(data) {
    return request.post(serverUrl(`corp/bindUserPageQuery`), data)
  },
  // 查询企业绑定员工详情
  bindUserDetailQuery(data) {
    return request.post(serverUrl(`corp/bindUserDetailQuery`), data)
  },
  // 新增企业员工
  bindUserAdd(data) {
    return request.post(serverUrl(`corp/bindUserAdd`), data)
  },
  // 批量新增企业员工
  bindUserBatchAdd(data) {
    return request.post(serverUrl(`corp/bindUserBatchAdd`), data)
  },
  // 修改企业员工
  bindUserUpd(data) {
    return request.post(serverUrl(`corp/bindUserUpd`), data)
  },
  // 下载批量新增模板
  bindUserBatchAddTempDownload(data) {
    return request.post(serverUrl(`corp/bindUserBatchAddTempDownload`), data)
  },
  // 分页查询员工餐补余额流水
  subBalJnlPageQuery(data) {
    return request.post(serverUrl(`corp/subBalJnlPageQuery`), data)
  },
  // 分页查询员工单餐餐补流水
  subDedJnlPageQuery(data) {
    return request.post(serverUrl(`corp/subDedJnlPageQuery`), data)
  },
  // 分页查询餐补订单批次
  subOrderBatPageQuery(data) {
    return request.post(serverUrl(`corp/subOrderBatPageQuery`), data)
  },
  // 新增餐补订单批次
  subOrderBatAdd(data) {
    return request.post(serverUrl(`corp/subOrderBatAdd`), data)
  },
  // 删除餐补订单批次
  subOrderBatDel(data) {
    return request.post(serverUrl(`corp/subOrderBatDel`), data)
  },
  // 餐补订单批次导入明细
  subOrderBatImportData(data) {
    return request.post(serverUrl(`corp/subOrderBatImportData`), data)
  },
  // 查询餐补订单批次详情
  subOrderBatDetailQuery(data) {
    return request.post(serverUrl(`corp/subOrderBatDetailQuery`), data)
  },
  // 分页查询餐补订单
  subOrderPageQuery(data) {
    return request.post(serverUrl(`corp/subOrderPageQuery`), data)
  },
  // 餐补订单批次发放
  subOrderBatDistribute(data) {
    return request.post(serverUrl(`corp/subOrderBatDistribute`), data)
  },
  // 餐补订单批次导入中断
  subOrderBatImportInterrupt(data) {
    return request.post(serverUrl(`corp/subOrderBatImportInterrupt`), data)
  },
  // 餐补订单批次发放中断
  subOrderBatDistributeInterrupt(data) {
    return request.post(serverUrl(`corp/subOrderBatDistributeInterrupt`), data)
  },
  // 下载余额餐补导入明细模板
  balSubsidyTempDownload(data) {
    return request.post(serverUrl(`corp/balSubsidyTempDownload`), data)
  },
  // 下载单餐餐补导入明细模板
  deductSubsidyTempDownload(data) {
    return request.post(serverUrl(`corp/deductSubsidyTempDownload`), data)
  }
}
