import { ElCascader } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrCascader",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElCascader,
      {
        ...attrs,
        ref: "ElCascader"
      },
      {
        ...slots
      }
    );
  }
});
