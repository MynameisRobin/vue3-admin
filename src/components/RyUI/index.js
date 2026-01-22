import RyInput from "./ry-input.vue";
import RySelect from "./ry-select.vue";
import RySearchForm from "./ry-search-form.vue";
import RyTable from "./ry-table.vue";
import RyForm from "./ry-form.vue";

const install = Vue => {
  Vue.component("ry-switch", () => import("./ry-switch.vue"));
  Vue.component("ry-amt-input", () => import("./ry-amt-input.vue"));
  Vue.component("ry-date-picker", () => import("./ry-date-picker.vue"));
  Vue.component("ry-input-number", () => import("./ry-input-number.vue"));
  Vue.component("ry-dialog", () => import("./ry-dialog.vue"));
  Vue.component("ry-upload", () => import("./ry-upload.vue"));
  Vue.component("ry-editor", () => import("./ry-editor.vue"));
  Vue.component("ry-select", RySelect);
  Vue.component("ry-input", RyInput);
  Vue.component("ry-form", RyForm);
  Vue.component("ry-table", RyTable);
  Vue.component("ry-search-form", RySearchForm);
};

export default {
  install
};
