import { http } from "@/utils/http";

async function getDictData() {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const env = import.meta.env;
    if (env.MODE === 'development') {
      console.log('开发环境');
      // await import("/api/static/js/dict/dict.js");
      script.src = "/api/static/js/dict/dict.js";
    } else {
      console.log('非开发环境');
      // await import("/static/js/dict/dict.js");
      script.src = "/static/js/dict/dict.js";
    }
    script.type = 'module'; // 如果是 ES 模块
    script.onload = () => {
      console.log('脚本加载成功');
      resolve();
    };
    script.onerror = () => {
      console.error('脚本加载失败');
      reject();
    };
    document.body.appendChild(script);
  })
}
export default getDictData;
