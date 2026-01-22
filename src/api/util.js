export default {
  serverUrl(apiName) {
    if (process.env.NODE_ENV === 'development') {
      return `/api/${apiName}`
    } else {
      return `/${apiName}`
    }
    // return `/mock/${apiName}`
  },
  /* -----------------------------localStorage------------------------------------ */
  /*
   * set localStorage
   */
  setStorage(name, content) {
    if (!name) return
    if (typeof content !== 'string') {
      content = JSON.stringify(content)
    }
    window.localStorage.setItem(name, content)
  },

  /**
   * get localStorage
   */
  getStorage(name) {
    if (!name) return
    let content = window.localStorage.getItem(name)
    if (content && content !== 'undefined' && content !== 'null') {
      if (content.startsWith('{') || content.startsWith('[')) {
        content = JSON.parse(content)
      }
    } else {
      content = null
    }
    return content
  },

  /**
   * delete localStorage
   */
  removeStorage(name) {
    if (!name) return
    window.localStorage.removeItem(name)
  },

  /*
   * set sessionStorage
   */
  setSessionStorage(name, content) {
    if (!name) return
    if (typeof content !== 'string') {
      content = JSON.stringify(content)
    }
    window.sessionStorage.setItem(name, content)
  },
  /**
   * get sessionStorage
   */
  getSessionStorage(name) {
    if (!name) return
    return window.sessionStorage.getItem(name)
  },

  getSessionStorage2Obj(name) {
    if (!name) return
    let content = window.sessionStorage.getItem(name)
    if (content && content !== 'undefined' && content !== 'null') {
      if (content.startsWith('{') || content.startsWith('[')) {
        content = JSON.parse(content)
      }
    } else {
      content = null
    }
    return content
  },
  /**
   * delete localStorage
   */
  removeSessionStorage(name) {
    if (!name) return
    window.sessionStorage.removeItem(name)
  },
  /**
   * 判断是是否有admin的权限
   */
  isOperation() {
    let roles = JSON.parse(localStorage.getItem('role'))
    if (roles && roles.length) {
      for (let i = 0; i < roles.length; i++) {
        if (roles[i] === 'operation_user' || roles[i] === 'operation') {
          return true
        }
      }
    }
    return false
  },
  isAdmin() {
    let roles = JSON.parse(localStorage.getItem('role'))
    if (roles && roles.length) {
      for (let i = 0; i < roles.length; i++) {
        if (roles[i] === 'operation_user') {
          return true
        }
      }
    }
    return false
  }
}
