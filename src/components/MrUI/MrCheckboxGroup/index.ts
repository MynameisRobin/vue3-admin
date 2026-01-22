import { ElCheckboxGroup } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrCheckboxGroup",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElCheckboxGroup,
      {
        ...attrs,
        ref: "ElCheckboxGroup"
      },
      {
        ...slots
      }
    );
  }
});
