const utils = {
  checkSavingRules(dataForm, accountFormData) {
    if (dataForm.ccy !== accountFormData.oppCcy) {
      return "saving.ccy_mismatching";
    } else {
      return "";
    }
  },

  getShowValue(amtValue) {
    if (amtValue) {
      amtValue = amtValue.toString();
      let amt = this.tirmFormatter(amtValue);
      amt = this.moneyFormatter(amt);
      return amt;
    } else {
      return "";
    }
  },

  //千分位格式化
  moneyFormatter(amtValue) {
    if (amtValue == null) return "";
    let n = "";
    n = String(amtValue);
    if (!n) return n;
    const str = n.split(".");
    const re = /\d{1,3}(?=(\d{3})+$)/g;
    const n1 = str[0].replace(re, "$&,");
    const res = str.length > 1 && str[1] ? `${n1}.${str[1]}` : `${n1}.00`;
    return res;
  },
  tirmFormatter(amtValue) {
    const re = /[,]/g;
    const val_new = amtValue.replace(re, "");
    return val_new;
  },

  formatAmt(amtValue) {
    if (amtValue == null) return "";
    let n = "";
    n = String(amtValue);
    if (!n) return n;
    const str = n.split(".");
    const re = /\d{1,3}(?=(\d{3})+$)/g;
    const n1 = str[0].replace(re, "$&,");
    const res = str.length > 1 && str[1] ? `${n1}.${str[1]}` : `${n1}.00`;
    return res;
  },

  // 下载
  download(url) {
    let rpt_path = url;
    rpt_path = rpt_path.replace(/\\/g, "/");
    const pos = rpt_path.lastIndexOf("/");
    const fil_nm = rpt_path.substr(pos + 1);
    const fil_pth = rpt_path.substr(0, pos + 1);
    const a = document.createElement("a"); // 创建一个<a></a>标签
    a.href =
      "http://182.188.3.62:8581/mbu/wkf/fileDownload?filePath=" +
      fil_pth +
      "&fileName=" +
      fil_nm; //重点（如测试发现下载文件不存在/找不到，检查路径）
    a.download = fil_pth; // 设置下载文件文件名
    a.style.display = "none"; // 隐藏a标签
    document.body.appendChild(a); // 将a标签追加到文档对象中
    a.click(); // 模拟点击了a标签，会触发a标签的href的读取，浏览器就会自动下载了
    a.remove(); // 一次性的，用完就删除a标签
  },

  /**
   * 下载图片
   * @param imgsrc 图片地址
   * @param name 下载图片的文件名
   */
  downloadIamge(imgsrc, name) {
    //下载图片地址和图片名
    const image = new Image();
    // 解决跨域 Canvas 污染问题
    image.setAttribute("crossOrigin", "anonymous");
    image.onload = function () {
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0, image.width, image.height);
      const url = canvas.toDataURL("image/png"); //得到图片的base64编码数据
      const a = document.createElement("a"); // 生成一个a元素
      const event = new MouseEvent("click"); // 创建一个单击事件
      a.download = name || "photo"; // 设置图片名称
      a.href = url; // 将生成的URL设置为a.href属性
      a.dispatchEvent(event); // 触发a的单击事件
    };
    image.src = imgsrc;
  },

  /**
   * 比较两个数据
   * @param old_data 老得数据
   * @param new_data 新的数据
   * @returns 返回比较的结果true/false true:有变化 false：没有变化
   */
  compareObjData(old_data, new_data) {
    const flag = old_data !== new_data;
    return flag;
  }
};
export default utils;
