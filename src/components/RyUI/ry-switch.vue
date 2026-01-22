<template>
  <el-switch
    v-model="inputValue"
    @input="handleInput"
    :active-text="activeText"
    :inactive-text="inactiveText"
    :active-color="activeColor"
    :inactive-color="inactiveColor"
    :disabled="isDisabled"
  ></el-switch>
</template>

<script>
export default {
  name: "ry-switch",
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    activeText: {
      type: String,
      default: "",
    },
    inactiveText: {
      type: String,
      default: "",
    },
    activeColor: {
      type: String,
    },
    inactiveColor: {
      type: String,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      inputValue: this.value,
    };
  },
  computed: {
    isDisabled() {
      return this.disabled;
    },
  },
  watch: {
    value(newValue, oldValue) {
      this.inputValue = newValue;
    },
  },
  methods: {
    handleInput(value) {
      this.$emit("input", value);
    },
  },
};
</script>

<style scoped></style>
