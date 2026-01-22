import { ElSwitch } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrSwitch",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElSwitch,
      {
        ...attrs,
        ref: "ElSwitch"
      },
      {
        ...slots
      }
    );
  }
});
