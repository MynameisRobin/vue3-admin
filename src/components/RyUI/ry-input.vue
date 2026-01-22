<template>
  <div>
    <el-input v-if="type === 'textarea'" v-model="inputValue" :type="type" :maxlength="maxlength" :autosize="{ minRows: 2, maxRows: 4 }" :disabled="isDisabled" :readonly="readonly" v-bind="$attrs" @blur="onblur" @input="onInput" />
    <el-input v-else v-model="inputValue" :type="suffix ? 'number' : 'text'" :maxlength="maxlength" :disabled="isDisabled" :readonly="readonly" :clearable="clearable" :placeholder="placeholder" :size="size" :class="{ textChange: suffix === '%' }" v-bind="$attrs" @blur="onblur">
      <!-- 输入框type=text时， 后置文字 -->
      <template v-slot:suffix>
        <div v-if="suffix">{{ suffix }}</div>
      </template>

      <!-- button search -->
      <template v-slot:append>
        <el-button v-if="search" icon="el-icon-search" @click="onSeach" />
      </template>
    </el-input>
  </div>
</template>

<script>
  export default {
    name: 'ry-input',
    props: {
      value: {
        //双向绑定的值
        type: [String, Number],
        default: ''
      },
      oldValue: {
        type: String,
        default: ''
      },
      search: {
        type: Boolean,
        default: false
      },
      suffix: {
        type: String,
        default: ''
      },
      maxlength: {
        type: [Number, String] //支持多种类型
      },
      title: {
        //输入框的标题
        type: String,
        default: ''
      },
      placeholder: {
        //未输入时的占位文字
        type: String,
        default: ''
      },
      disabled: {
        //是否被禁用
        type: Boolean,
        default: false
      },
      type: {
        //输入类型，单行输入框text，多行输入框textarea
        type: String,
        default: 'text'
      },
      readonly: {
        //只读
        type: Boolean,
        default: false
      },
      rules: {
        type: Object,
        default: null
      },
      size: {
        type: String,
        default: 'small'
      }
    },
    data() {
      return {
        inputValue: this.value,
        clearable: true //是否允许清空按钮
      }
    },
    computed: {
      isDisabled() {
        // 审核状态 也是不能编辑
        return this.disabled
      }
    },
    watch: {
      inputValue(newInput, oldInput) {
        this.$emit('input', newInput) // 监听 input 在修改时发起事件，由父组件修改 value 的值
      },
      value(newValue, oldValue) {
        this.inputValue = newValue
      }
    },
    mounted() {
      this.clearable = this.suffix ? false : true
    },
    methods: {
      onSeach(event) {
        let data = {
          event,
          value: this.value
        }
        this.$emit('search', data)
      },
      onInput(val) {},
      onblur(event) {
        let data = {
          event,
          value: this.value
        }
        this.$emit('blur', data)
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
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: transparent;
    border: 1px solid red;
    border-radius: 6px;
  }

  :deep(.textChange) {
    .el-input__inner {
      text-align: right;
    }
  }
</style>
