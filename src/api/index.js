const apiFiles = import.meta.glob("./*-api.js", { eager: true });
const apis = {};

for (const path in apiFiles) {
  // 提取文件名（例如：user-api.js -> user）
  const moduleName = path.replace(/^\.\/(.*)-api\.js$/, "$1");
  apis[moduleName] = apiFiles[path].default;
}
export default apis;
