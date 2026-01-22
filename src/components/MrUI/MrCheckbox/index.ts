import { ElCheckbox } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrCheckbox",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElCheckbox,
      {
        ...attrs,
        ref: "ElCheckbox"
      },
      {
        ...slots
      }
    );
  }
});
