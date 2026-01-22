import { ElRadioGroup } from "element-plus";
import { h, defineComponent } from "vue";

// 封装element-plus的el-col组件
export default defineComponent({
  name: "MrRadioGroup",
  props: {},
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElRadioGroup,
      {
        ...attrs,
        ref: "ElRadioGroup"
      },
      {
        ...slots
      }
    );
  }
});
