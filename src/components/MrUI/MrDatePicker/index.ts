import { ElDatePicker } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrDatePicker",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElDatePicker,
      {
        ...attrs,
        ref: "ElDatePicker",
        class: "w100per"
      },
      {
        ...slots
      }
    );
  }
});
