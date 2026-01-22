import { ElTabs } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrTabs",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElTabs,
      {
        ...attrs,
        ref: "ElTabs"
      },
      {
        ...slots
      }
    );
  }
});
