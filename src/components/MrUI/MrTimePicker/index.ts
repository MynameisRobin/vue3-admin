import { ElTimePicker } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrTimePicker",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElTimePicker,
      {
        ...attrs,
        ref: "ElTimePicker"
      },
      {
        ...slots
      }
    );
  }
});
