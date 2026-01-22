import { ElTransfer } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrTransfer",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElTransfer,
      {
        ...attrs,
        ref: "ElTransfer"
      },
      {
        ...slots
      }
    );
  }
});
