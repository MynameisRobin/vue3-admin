import { ElCol } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrCol",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElCol,
      {
        ...attrs,
        ref: "ElCol"
      },
      {
        ...slots
      }
    );
  }
});
