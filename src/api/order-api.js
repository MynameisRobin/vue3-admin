import request from './request'
import $util from './util'

const serverUrl = $util.serverUrl
export default {
  // 分页查询点餐订单批次
  foodOrderBatPageQuery(data) {
    return request.post(serverUrl(`order/foodOrderBatPageQuery`), data)
  },
  // 查询点餐订单批次详情
  foodOrderBatDetailQuery(data) {
    return request.post(serverUrl(`order/foodOrderBatDetailQuery`), data)
  },
  // 导出点餐订单批次
  foodOrderBatExport(data) {
    return request.post(serverUrl(`order/foodOrderBatExport`), data)
  },
  // 点餐订单批次汇总
  foodOrderBatSummary(data) {
    return request.post(serverUrl(`order/foodOrderBatSummary`), data)
  },
  // 点餐订单批次配送
  foodOrderBatDistribute(data) {
    return request.post(serverUrl(`order/foodOrderBatDistribute`), data)
  },
  // 点餐订单批次完成
  foodOrderBatFinish(data) {
    return request.post(serverUrl(`order/foodOrderBatFinish`), data)
  },
  // 打印点餐订单批次
  foodOrderBatPrint(data) {
    return request.post(serverUrl(`order/foodOrderBatPrint`), data)
  },
  // 打印点餐订单批次下非散单订单
  foodOrderBatSumOrderPrint(data) {
    return request.post(serverUrl(`order/foodOrderBatSumOrderPrint`), data)
  },
  // 分页查询堂食点餐订单
  dineinOrderPageQuery(data) {
    return request.post(serverUrl(`order/dineinOrderPageQuery`), data)
  },
  // 查询堂食点餐订单详情
  dineinOrderDetailQuery(data) {
    return request.post(serverUrl(`order/dineinOrderDetailQuery`), data)
  },
  // 分页查询外卖点餐订单
  wmOrderPageQuery(data) {
    return request.post(serverUrl(`order/wmOrderPageQuery`), data)
  },
  // 查询外卖订单详情
  wmOrderDetailQuery(data) {
    return request.post(serverUrl(`order/wmOrderDetailQuery`), data)
  },
  // 订单退款
  refund(data) {
    return request.post(serverUrl(`order/refund`), data)
  },
  // 查询在线支付流水
  onlinePayJnlPageQuery(data) {
    return request.post(serverUrl(`order/onlinePayJnlPageQuery`), data)
  },
  // 导出堂食点餐订单
  dineinOrderExport(data) {
    return request.post(serverUrl(`order/dineinOrderExport`), data)
  },
  // 导出外卖点餐订单
  wmOrderExport(data) {
    return request.post(serverUrl(`order/wmOrderExport`), data)
  },
  // 订单状态修改
  orderStatusChange(data) {
    return request.post(serverUrl(`order/orderStatusChange`), data)
  },
  // 订单打印
  orderPrint(data) {
    return request.post(serverUrl(`order/orderPrint`), data)
  },
  // 通道结果查询
  onlinePayJnlResultQuery(data) {
    return request.post(serverUrl(`order/onlinePayJnlResultQuery`), data)
  }
}
