import { ElTabPane } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrTabPane",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElTabPane,
      {
        ...attrs,
        ref: "ElTabPane"
      },
      {
        ...slots
      }
    );
  }
});
