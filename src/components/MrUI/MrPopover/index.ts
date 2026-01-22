import { ElPopover } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrPopover",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElPopover,
      {
        ...attrs,
        ref: "ElPopover"
      },
      {
        ...slots
      }
    );
  }
});
