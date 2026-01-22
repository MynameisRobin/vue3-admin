import { ElInput } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrInput",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElInput,
      {
        ...attrs,
        ref: "ElInput",
        class: "w100per"
      },
      {
        ...slots
      }
    );
  }
});
