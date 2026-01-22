import { formatAmt } from "@/utils";
// import Cookies from "js-cookie";
/* eslint-disable */
const dict = {
  formatter: function (row, column, cellValue, index) {
    if (cellValue == null || cellValue === "") {
      return "";
    }
    let name = column.columnKey;
    if (name == null) {
      name = column.property;
    }
    return dict.convert(name, cellValue);
  },
  // dateFormatter: function (row, column, cellValue, index) {
  //   return formatDate(cellValue)
  // },
  // timeFormatter: function (row, column, cellValue, index) {
  //   return formatTime(cellValue)
  // },
  // dateTimeFormatter: function (row, column, cellValue, index) {
  //   return formatDateTime(cellValue)
  // },
  amtFormatter: function (row, column, cellValue, index) {
    return formatAmt(cellValue);
  },
  convert: function (name, value) {
    if (!dictData.hasOwnProperty(name)) {
      return value;
    }
    //示例数据{"common_flag":"0":{"en-US":"NOT COMMON ROLE", "zh-CN":"非通用角色"}}
    let valueData = dictData[name];
    if (valueData) {
      return valueData[value];
    }
  },
  get: function (name) {
    if (!dictData.hasOwnProperty(name)) {
      return [];
    }
    let valueDatas = dictData[name];
    let arr = [];
    for (var key in valueDatas) {
      let langDatas = valueDatas[key];
      if (langDatas) {
        arr.push({
          value: key,
          label: langDatas,
        });
      }
    }
    let sortData = arr.sort((a, b) => {
      return a.value - b.value;
    });
    return sortData;
  },
  getAddAll: function (name) {
    let data = this.get(name);
    data.unshift({
      value: "",
      label: "All",
    });
    return data;
  },
  getAdd: function (name) {
    let data = this.get(name);
    return data;
  },
  //key：字典名字
  //val: 对应的value值
  //返回 value对应的 lable值
  getValueForm(key, val) {
    let arr = this.get(key);
    let res = "";
    arr.forEach((item) => {
      if (item.value == val) {
        res = item.label;
        return res;
      }
    });
    return res;
  },
};

export default dict;
