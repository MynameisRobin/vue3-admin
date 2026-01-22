<template>
  <div>
    <el-input-number style="width: 100%" v-model="inputValue" v-bind="$attrs" @change="handleChange" controls-position="right" :min="min" :max="max"> </el-input-number>
  </div>
</template>

<script>
  export default {
    name: 'ry-input-number-plus',
    props: {
      value: [Number],
      min: {
        type: Number,
        default: -Infinity
      },
      max: {
        type: Number,
        default: Infinity
      }
    },
    computed: {
      isDisabled() {
        //审核状态 也是不能编辑
        return this.disabled
      }
    },
    data() {
      return {
        inputValue: this.value
      }
    },
    mounted() {},
    methods: {
      handleChange(currentValue, oldValue) {
        this.$emit('change', currentValue, oldValue)
      }
    },
    watch: {
      inputValue(newInput, oldInput) {
        this.$emit('input', newInput) // 监听 input 在修改时发起事件，由父组件修改 value 的值
      },
      value(newValue, oldValue) {
        this.inputValue = newValue
        // this.$emit("input", newValue);
      }
    }
  }
</script>

<style lang="scss" scoped>
  .w100 {
    width: 100%;
  }

  .tip {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background-color: transparent;
    border: 1px solid red;
    border-radius: 6px;
  }
</style>
