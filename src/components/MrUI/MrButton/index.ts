import { ElButton } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrButton",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElButton,
      {
        ...attrs,
        ref: "ElButton"
      },
      {
        ...slots
      }
    );
  }
});
