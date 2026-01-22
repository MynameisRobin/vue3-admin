import request from './request'
import $util from './util'

const serverUrl = $util.serverUrl
export default {
  // 中央厨房分页查询
  cfdPageQuery(data) {
    return request.post(serverUrl(`cfd/cfdPageQuery`), data)
  },
  // 中央厨房详情查询
  cfdDetailQuery(data) {
    return request.post(serverUrl(`cfd/cfdDetailQuery`), data)
  },
  // 中央厨房列表查询
  cfdListQuery(data) {
    return request.post(serverUrl(`cfd/cfdListQuery`), data)
  },
  // 中央厨房新增
  cfdAdd(data) {
    return request.post(serverUrl(`cfd/cfdAdd`), data)
  },
  // 中央厨房修改
  cfdUpd(data) {
    return request.post(serverUrl(`cfd/cfdUpd`), data)
  },
  // 中央厨房关停
  cfdShutdown(data) {
    return request.post(serverUrl(`cfd/cfdShutdown`), data)
  },
  // 分页查询中央厨房日历
  calPageQuery(data) {
    return request.post(serverUrl(`cfd/calPageQuery`), data)
  },
  // 查询中央厨房详情
  calDetailQuery(data) {
    return request.post(serverUrl(`cfd/calDetailQuery`), data)
  },
  // 新增中央厨房日历
  calAdd(data) {
    return request.post(serverUrl(`cfd/calAdd`), data)
  },
  // 修改中央厨房日历
  calUpd(data) {
    return request.post(serverUrl(`cfd/calUpd`), data)
  },
  // 分页查询服务区域
  regionPageQuery(data) {
    return request.post(serverUrl(`cfd/regionPageQuery`), data)
  },
  // 查询服务区域
  regionDetailQuery(data) {
    return request.post(serverUrl(`cfd/regionDetailQuery`), data)
  },
  // 新增服务区域
  regionAdd(data) {
    return request.post(serverUrl(`cfd/regionAdd`), data)
  },
  // 修改服务区域
  regionUpd(data) {
    return request.post(serverUrl(`cfd/regionUpd`), data)
  },
  // 删除服务区域
  regionDel(data) {
    return request.post(serverUrl(`cfd/regionDel`), data)
  },
  // 查询服务区域列表
  regionListQuery(data) {
    return request.post(serverUrl(`cfd/regionListQuery`), data)
  }
}
