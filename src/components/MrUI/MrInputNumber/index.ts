import { ElInputNumber } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrInputNumber",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElInputNumber,
      {
        ...attrs,
        ref: "ElInputNumber"
      },
      {
        ...slots
      }
    );
  }
});
