import axios from './axios'
import { getReqBusNo } from '@/utils'

export default {
  post: (url, params, options) => {
    if (!params) {
      params = {}
    }
    let commons = {
      // 流水号
      feReqId: getReqBusNo()
    }
    // 生成签名
    Object.assign(params, commons)
    // const signature = generateSignature(params, 'Iq1sW6kB1kwVY19x');
    // params.sign = signature;
    console.log('===params=', params)
    return axios({
      url: url,
      method: 'post',
      data: params,
      timeout: 20000,
      ...options
    })
  },
  upload: (url, formData, options) => {
    formData.append('feReqId', getReqBusNo())
    return axios({
      url: url,
      method: 'post',
      data: formData,
      timeout: 20000,
      ...options
    })
  },
  get: (url, params, options) => {
    return axios({
      url: url,
      method: 'get',
      params,
      ...options
    })
  },
  put: (url, params, options) => {
    return axios({
      url: url,
      method: 'put',
      data: params,
      ...options
    })
  },
  delete: (url, params, options) => {
    return axios({
      method: 'delete',
      url: url,
      data: params,
      ...options
    })
  },
  update: (url, formData, options) => {
    return axios.post(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      timeout: 100000,
      ...options
    })
  },
  exportexcl: (url, params, options) => {
    return axios({
      method: 'get',
      url: url,
      params,
      responseType: 'blob',
      ...options
    })
  },
  exportexclPost: (url, params, options) => {
    return axios({
      method: 'post',
      url: url,
      data: params,
      responseType: 'blob',
      ...options
    })
  }
}
