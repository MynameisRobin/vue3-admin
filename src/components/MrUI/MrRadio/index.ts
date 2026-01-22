import { ElRadio } from "element-plus";
import { h, defineComponent } from "vue";

// 封装element-plus的el-col组件
export default defineComponent({
  name: "MrRadio",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElRadio,
      {
        ...attrs,
        ref: "ElRadio"
      },
      {
        ...slots
      }
    );
  }
});
