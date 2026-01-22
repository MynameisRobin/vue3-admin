import dayjs from "dayjs";

/**
 * 获取svg图标(id)列表
 */
export function getIconList() {
  const res = [];
  const list = document.querySelectorAll("svg symbol");
  for (let i = 0; i < list.length; i++) {
    res.push(list[i].id);
  }
  return res;
}

/**
 * 获取uuid
 */
export function getUUID() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
    return (c === "x" ? (Math.random() * 16) | 0 : "r&0x3" | "0x8").toString(
      16
    );
  });
}

/**
 * 获取全局流水号
 */
export function getReqBusNo() {
  // let timestamp = new Date().getTime();
  const timeStr = dayjs().format("YYYYMMDDHHmmss");
  let msStr = dayjs().millisecond().toString();
  if (msStr.length === 1) {
    msStr = "00" + msStr;
  } else if (msStr.length === 2) {
    msStr = "0" + msStr;
  }
  return "" + timeStr + "" + getUUID().substring(0, 16);
}

/**
 * 树形数据转换
 * @param {*} data
 * @param {*} id
 * @param {*} pid
 */
export function treeDataTranslate(data, id = "menu_id", pid = "parent_id") {
  const res = [];
  const temp = {};
  for (let i = 0; i < data.length; i++) {
    temp[data[i][id]] = data[i];
  }
  for (let k = 0; k < data.length; k++) {
    if (temp[data[k][pid]] && data[k][id] !== data[k][pid]) {
      if (!temp[data[k][pid]]["children"]) {
        temp[data[k][pid]]["children"] = [];
      }
      if (!temp[data[k][pid]]["_level"]) {
        temp[data[k][pid]]["_level"] = 1;
      }
      data[k]["_level"] = temp[data[k][pid]]._level + 1;
      temp[data[k][pid]]["children"].push(data[k]);
    } else {
      res.push(data[k]);
    }
  }
  // console.log('res:' + JSON.stringify(res))
  return res;
}

/**
 * 权限菜单数据处理
 * @param {*} data
 * @param {*} id
 */
export function dataListToArray(data, id) {
  const res = [];
  for (let k = 0; k < data.length; k++) {
    res.push(data[k][id]);
  }
  // console.log('res:' + JSON.stringify(res))
  return res;
}

export function dataListToArrayName(data, name) {
  const res = [];
  for (let k = 0; k < data.length; k++) {
    res.push(data[k][name]);
  }
  // console.log('res:' + JSON.stringify(res))
  return res;
}

// 自定义
/**
 * 判断交易是否成功
 */
export function isGDASucc(data) {
  if (
    !data ||
    !data.gda ||
    !data.gda.msg_cd ||
    data.gda.msg_cd.substring(3) !== "00000"
  ) {
    return false;
  } else {
    return true;
  }
}

/**
 * 获取错误信息
 */
export function getGDAMsgInf(data) {
  if (!data || !data.gda || !data.gda.msg_inf) {
    return "";
  }
  return data.gda.msg_inf;
}

/**
 * 获取数据字典
 */
export function getDictValue(name) {
  return this.$http({
    url: this.$http.adornUrl("buipubbpc1/buiHlpQueryByName.do"),
    method: "get",
    data: this.$http.adornData({
      name: name
    })
  });
}

/**
 * 字符串格式化
 */
export function stringFormat(formatted, args) {
  for (let i = 0; i < args.length; i++) {
    const regexp = new RegExp("\\{" + i + "\\}", "gi");
    formatted = formatted.replace(regexp, args[i]);
  }
  return formatted;
}

/**
 * 日期格式化
 * 20200329 => 2020-03-29
 */
export function formatDate(value) {
  if (value == null || value === "") {
    return "";
  }
  return (
    value.substr(0, 4) + "-" + value.substr(4, 2) + "-" + value.substr(6, 2)
  );
}

/**
 * 时间格式化
 * 152101 => 15:21:01
 */
export function formatTime(value) {
  if (value == null || value === "") {
    return "";
  }
  return (
    value.substr(0, 2) + ":" + value.substr(2, 2) + ":" + value.substr(4, 2)
  );
}

/**
 * 日期格式化
 * 20200329 => 2020-03-29
 */
export function formatDateTime(value) {
  if (value == null || value === "") {
    return "";
  }
  return (
    value.substr(0, 4) +
    "-" +
    value.substr(4, 2) +
    "-" +
    value.substr(6, 2) +
    " " +
    value.substr(8, 2) +
    ":" +
    value.substr(10, 2) +
    ":" +
    value.substr(12, 2)
  );
}

export function dateFormatter(date) {
  return dayjs(date).format("MMM DD,YYYY");
}

/**
 * 金额格式化 123333.12 => 123,333.12
 * 参数说明：
 * number：要格式化的数字
 * decimals：保留几位小数
 * decPoint：小数点符号
 * thousandsSep：千分位符号
 */
export function formatAmt(number, decimals, decPoint, thousandsSep) {
  number = (number + "").replace(/[^0-9+-Ee.]/g, "");
  const n = !isFinite(+number) ? 0 : +number;
  const prec = !isFinite(+decimals) ? 2 : Math.abs(decimals);
  const sep = typeof thousandsSep === "undefined" ? "," : thousandsSep;
  const dec = typeof decPoint === "undefined" ? "." : decPoint;
  let s = "";
  const toFixedFix = function (n) {
    // var k = Math.pow(10, prec)
    // return '' + Math.ceil(n * k) / k
    return "" + Math.round(n * 100) / 100;
  };

  s = (prec ? toFixedFix(n, prec) : "" + Math.round(n)).split(".");
  const re = /(-?\d+)(\d{3})/;
  while (re.test(s[0])) {
    s[0] = s[0].replace(re, "$1" + sep + "$2");
  }

  if ((s[1] || "").length < prec) {
    s[1] = s[1] || "";
    s[1] += new Array(prec - s[1].length + 1).join("0");
  }
  return s.join(dec);
}

/**
 * 去掉千分符
 * 123,233.01 => 123233.01
 */
export function clearAmt(num) {
  if (!num) return num;
  num = num.toString();
  num = num.replace(/,/gi, "");
  return num;
}
/**
 * 判断是否是对象类型(Array Function Object)
 */
export function isObject(value) {
  return (
    value != null && (typeof value == "object" || typeof value == "function")
  );
}

/**
 * 判断是否是function
 */
export function isFunction(value) {
  return Object.prototype.toString.call(value) === "[object Function]";
}
