import request from './request'
import $util from './util'

const serverUrl = $util.serverUrl
export default {
  // 获取验证码
  captcha(data) {
    return request.get(serverUrl(`captcha`), data)
  },
  // 登录
  login(data) {
    return request.post(serverUrl(`login`), data)
  },
  // 登录操作员查询
  getInfo(data) {
    return request.post(serverUrl(`loginOperQuery`), data)
  },
  // 登出
  logout(data) {
    return request.post(serverUrl(`logout`), data)
  },
  // 公共上传
  upload(data) {
    return request.upload(serverUrl(`plt/file/upload`), data)
  }
}
