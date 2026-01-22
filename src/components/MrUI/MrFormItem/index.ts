import { ElFormItem } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrFormItem",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElFormItem,
      {
        ...attrs,
        ref: "ElFormItem"
      },
      {
        ...slots
      }
    );
  }
});
