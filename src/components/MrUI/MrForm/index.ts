import { ElForm } from "element-plus";
import { h, defineComponent } from "vue";

export default defineComponent({
  name: "MrForm",
  props: {},
  methods: {
    validate(callback) {
      return this.$refs.ElForm.validate(callback);
    },
    validateField(callback) {
      return this.$refs.ElForm.validateField(callback);
    },
    resetFields() {
      return this.$refs.ElForm.resetFields();
    },
    clearValidate(callback) {
      return this.$refs.ElForm.clearValidate(callback);
    }
  },
  render() {
    const attrs = this.$attrs;
    const slots = this.$slots;
    return h(
      ElForm,
      {
        ...attrs,
        ref: "ElForm"
      },
      {
        ...slots
      }
    );
  }
});
