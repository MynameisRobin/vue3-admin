import { ElOption } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrOption",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElOption,
      {
        ...attrs,
        ref: "ElOption"
      },
      {
        ...slots
      }
    );
  }
});
