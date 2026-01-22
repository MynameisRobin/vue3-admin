import { ElRow } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrRow",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElRow,
      {
        ...attrs,
        ref: "ElRow"
      },
      {
        ...slots
      }
    );
  }
});
