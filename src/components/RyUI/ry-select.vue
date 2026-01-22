<template>
  <div>
    <el-select :class="{ 'ry-select-readonly': readonly }" :clearable="clearable" :placeholder="placeholder" :multiple="multiple" v-model="inputValue" :disabled="isDisabled" :size="size" @change="changeEvent" style="width: 100%" :multiple-limit="multipleLimit">
      <el-option v-for="(optItem, index) in getOptionList()" :key="index" :label="optItem.label ? optItem.label : optItem" :value="optItem.value ? optItem.value : optItem" :disabled="optItem.disabled"> </el-option>
    </el-select>
  </div>
</template>

<script>
  export default {
    name: 'ry-select',
    props: {
      value: [String, Array],
      // oldValue: [String, Array],
      oldValue: {
        type: String,
        default: ''
      },
      dictName: {
        //双向绑定的值
        type: String,
        default: ''
      },
      clearable: {
        type: Boolean,
        default: true
      },
      optionList: {
        type: Array
      },
      multiple: {
        type: Boolean,
        default: false
      },
      multipleLimit: {
        type: Number
      },
      disabled: {
        //是否被禁用
        type: Boolean,
        default: false
      },
      readonly: {
        //是否只读，只读亦是禁用
        type: Boolean,
        default: false
      },
      // medium/small/mini
      size: {
        type: String,
        default: ''
      },
      placeholder: {
        //未输入时的占位文字
        type: String,
        default: ''
      }
    },
    data() {
      return {
        inputValue: this.value
      }
    },
    computed: {
      isDisabled() {
        //审核状态 也是不能编辑
        return this.readonly || this.disabled
      }
    },
    methods: {
      changeEvent() {
        this.$emit('change', this.inputValue)
        this.$emit('update:modelValue', this.inputValue)
      },
      getOptionList() {
        let arr = []
        if (this.dictName && this.dictName.length > 0) {
          arr = this.$dict.get(this.dictName)
        } else {
          arr = this.optionList || []
        }
        return arr
      },
      getShowValue(value) {
        let str = value
        let optArr = this.getOptionList()
        optArr.forEach(itm => {
          if (itm.value == str) {
            str = itm.label
          }
        })
        console.log('getShowValue----', str)
        return str
      }
    },
    watch: {
      inputValue(newInput, oldInput) {
        this.$emit('change', newInput)
        this.$emit('update:modelValue', newInput)
        // this.$emit('input', newInput)
      },
      value(newValue, oldValue) {
        this.inputValue = newValue
      }
    }
  }
</script>

<style lang="scss">
  .ry-select-readonly {
    .el-input.is-disabled .el-input__inner {
      background: #fff;
    }
  }
</style>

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
    border-radius: 6px; // div:hover{
    //   background-color: red;
    // }
  }
</style>
