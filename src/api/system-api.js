import request from './request'
import $util from './util'

const serverUrl = $util.serverUrl

export default {
  /**
   * 权限 -通用接口
   */
  /**
   *  角色列表查询
   */
  pubRoleListQuery(data) {
    return request.post(serverUrl(`pub/roleListQuery`), data)
  },

  /**
   * 操作员管理
   */
  // 操作员管理 - 分页查询
  pubOperatorPageQuery(data) {
    return request.post(serverUrl(`pub/operatorPageQuery`), data)
  },
  // 操作员管理 - 详情
  pubOperatorDetailQuery(data) {
    return request.post(serverUrl(`pub/operatorDetailQuery`), data)
  },
  // 操作员管理 - 新增
  pubOperatorAdd(data) {
    return request.post(serverUrl(`pub/operatorAdd`), data)
  },
  // 操作员管理 - 修改
  pubOperatorUpd(data) {
    return request.post(serverUrl(`pub/operatorUpd`), data)
  },
  // 操作员管理 - 删除
  pubOperatorDel(data) {
    return request.post(serverUrl(`pub/operatorDel`), data)
  },
  // 操作员管理 - 更改状态
  pubOperatorStatusModify(data) {
    return request.post(serverUrl(`pub/operatorStatusModify`), data)
  },
  // 操作员管理 - 修改密码
  pubOperatorPasswordUpdate(data) {
    return request.post(serverUrl(`pub/operatorPasswordUpdate`), data)
  },

  /**
   * 菜单查询
   */
  // 菜单查询 - 列表
  pubFuncTreeQuery(data) {
    return request.post(serverUrl(`pub/funcTreeQuery`), data)
  },
  // 菜单查询 - 新增
  pubFuncAdd(data) {
    return request.post(serverUrl(`pub/funcAdd`), data)
  },
  // 菜单查询 - 修改
  pubFuncUpd(data) {
    return request.post(serverUrl(`pub/funcUpd`), data)
  },
  // 菜单查询 - 详情
  pubFuncDetailQuery(data) {
    return request.post(serverUrl(`pub/funcDetailQuery`), data)
  },

  // 菜单查询 - 删除
  pubFuncDelete(data) {
    return request.post(serverUrl(`pub/funcDel`), data)
  },
  /**
   * 用户管理
   */
  // 用户管理 - 列表
  pubRolePageQuery(data) {
    return request.post(serverUrl(`pub/rolePageQuery`), data)
  },
  // 用户管理 - 菜单tree数据
  pubFuncTreeQuery(data) {
    return request.post(serverUrl(`pub/funcTreeQuery`), data)
  },
  // 用户管理 - 新增
  pubRoleAdd(data) {
    return request.post(serverUrl(`pub/roleAdd`), data)
  },
  // 用户管理 - 修改
  pubRoleUpd(data) {
    return request.post(serverUrl(`pub/roleUpd`), data)
  },
  // 用户管理 - 详情
  pubRoleDetailQuery(data) {
    return request.post(serverUrl(`pub/roleDetailQuery`), data)
  },
  // 用户管理 - 删除
  pubRoleDel(data) {
    return request.post(serverUrl(`pub/roleDel`), data)
  },

  /**
   * 字典管理
   */
  // 字典管理 - 列表
  pubDictPageQuery(data) {
    return request.post(serverUrl(`pub/dictPageQuery`), data)
  },
  // 字典管理 - 新增
  pubDictAdd(data) {
    return request.post(serverUrl(`pub/dictAdd`), data)
  },
  // 字典管理 - 修改
  pubDictUpd(data) {
    return request.post(serverUrl(`pub/dictUpd`), data)
  },
  // 字典管理 - 删除
  pubDictDelete(data) {
    return request.post(serverUrl(`pub/dictDel`), data)
  },
  // 字典管理 - 详情
  pubDictQuery(data) {
    return request.post(serverUrl(`pub/dictDetailQuery`), data)
  },

  /**
   * 操作员日志
   */
  // 操作员日志 - 列表
  pubLogPageQuery(data) {
    return request.post(serverUrl(`pub/logPageQuery`), data)
  },
  // 操作员日志 - 详情
  pubLogDetailQuery(data) {
    return request.post(serverUrl(`pub/logDetailQuery`), data)
  }
}
