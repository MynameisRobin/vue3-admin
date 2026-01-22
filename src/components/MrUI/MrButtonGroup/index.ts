import { ElButtonGroup } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrButtonGroup",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElButtonGroup,
      {
        ...attrs,
        ref: "ElButtonGroup"
      },
      {
        ...slots
      }
    );
  }
});
