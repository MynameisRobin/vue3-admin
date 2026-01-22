import { createApp } from 'vue';

// const requireAll = requireContext => requireContext.keys().map(requireContext)
const req = import.meta.glob('./*.svg');
// const iconMap = requireAll(req)
// console.log(req)

const app = createApp({});
app.config.globalProperties.$IconSvg = req;