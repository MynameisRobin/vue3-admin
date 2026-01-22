<template>
  <div>
    <el-time-picker
      class="wfull"
      v-if="type == 'time'"
      v-model="inputValue"
      :disabled="isDisabled"
      :is-range="isTimeRange"
      :range-separator="rangeSeparator"
      :start-placeholder="startPlaceholder"
      :end-placeholder="endPlaceholder"
      format="HH:mm:ss"
      value-format="HH:mm:ss"
      @change="changeEmit"
      :readonly="isReadOnly"
    />
    <el-date-picker
      class="wfull"
      v-else-if="type == 'datetime'"
      v-model="inputValue"
      :disabled="isDisabled"
      :type="type"
      :range-separator="rangeSeparator"
      :start-placeholder="startPlaceholder"
      :end-placeholder="endPlaceholder"
      :picker-options="pickerOptions"
      format="yyyy-MM-dd HH:mm:ss"
      value-format="yyyy-MM-dd HH:mm:ss"
      @change="changeEmit"
      :readonly="isReadOnly"
    />
    <el-date-picker
      class="wfull"
      v-else-if="type === 'year'"
      v-model="inputValue"
      :disabled="isDisabled"
      :type="type"
      :range-separator="rangeSeparator"
      :start-placeholder="startPlaceholder"
      :end-placeholder="endPlaceholder"
      :picker-options="pickerOptions"
      format="yyyy"
      value-format="yyyy"
      @change="changeEmit"
      :readonly="isReadOnly"
    />
    <el-date-picker
      class="wfull"
      v-else
      v-model="inputValue"
      :disabled="isDisabled"
      :type="type"
      :range-separator="rangeSeparator"
      :start-placeholder="startPlaceholder"
      :end-placeholder="endPlaceholder"
      :picker-options="pickerOptions"
      :placeholder="placeholder"
      format="yyyy-MM-dd"
      value-format="yyyy-MM-dd"
      @change="changeEmit"
      :readonly="isReadOnly"
    />
  </div>
</template>

<script>
  export default {
    name: 'ry-date-picker',
    props: {
      value: [String, Array],
      oldValue: [String, Array],
      //是否审核状态
      auditabled: {
        type: Boolean,
        default: false
      },
      pickerOptions: {
        type: Object
      },
      startPlaceholder: {
        //输入框的标题
        type: String,
        default: ''
      },
      endPlaceholder: {
        //输入框的标题
        type: String,
        default: ''
      },
      dateFormate: {
        type: String,
        default: ''
      },
      placeholder: {
        type: String,
        default: ''
      },
      disabled: {
        //是否被禁用
        type: Boolean,
        default: false
      },
      isTimeRange: {
        type: Boolean,
        default: false
      },
      type: {
        type: String,
        default: 'date'
      },
      rangeSeparator: {
        type: String,
        default: '-'
      },
      readonly: {
        //只读
        type: Boolean,
        default: false
      },
      rules: {
        type: Object,
        default: null
      }
    },
    data() {
      return {
        inputValue: this.value
      }
    },
    computed: {
      isDisabled() {
        return this.disabled
      },
      isReadOnly() {
        return this.readonly
      }
    },

    methods: {
      changeEmit(value) {
        this.$emit('change', {
          value
        })
      },
      getShowValue(value) {
        let str = value
        return str
      }
    },
    watch: {
      inputValue(newInput, oldInput) {
        let str = newInput
        this.$emit('input', str) // 监听 input 在修改时发起事件，由父组件修改 value 的值
      },
      value(newValue, oldValue) {
        this.inputValue = newValue
      }
    }
  }
</script>

<style lang="scss" scoped>
  .wfull {
    width: 100% !important;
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
