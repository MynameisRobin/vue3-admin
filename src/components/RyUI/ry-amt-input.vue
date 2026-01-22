<template>
  <div>
    <el-input
      ref="input"
      v-model="inputValue"
      :placeholder="placeholder"
      :disabled="isDisabled"
      @blur.prevent="onBlur"
      @focus="onFocus"
      @change="onChange"
      @clear="onClear"
      :maxlength="maxlength"
      :readonly="readonly"
      :clearable="true"
      class="textChange"
    />
  </div>
</template>

<script>
export default {
  name: "ry-amt-input",
  props: {
    value: {
      //双向绑定的值
      type: [String, Number],
      default: ""
    },
    oldValue: {
      type: String,
      default: ""
    },
    maxlength: {
      type: Number
    },
    //是否审核状态
    auditabled: {
      type: Boolean,
      default: false
    },
    title: {
      //输入框的标题
      type: String,
      default: ""
    },
    placeholder: {
      //未输入时的占位文字
      type: String,
      default: ""
    },
    disabled: {
      //是否被禁用
      type: Boolean,
      default: false
    },
    readonly: {
      //只读
      type: Boolean,
      default: false
    },
    allowDecimalPoint: {
      //是否允许输入小数点后两位金额
      type: Boolean,
      default: true
    },
    precision: {
      //输入小数点后面多少位
      type: Number,
      default: 2
    },
    rules: {
      type: Object,
      default() {
        return {
          checkAt: "change", // 'change' 输入变化时校验。'blur'失去焦点时校验
          regex: {
            // val: this.allowDecimalPoint ? /^[0-9]+\.{0,1}[0-9]{0,2}$/ : /^[0-9]{0,10}$/,
            val: this.allowDecimalPoint
              ? eval(`/^[0-9]+\\.{0,1}[0-9]{0,${this.precision}}$/`)
              : /^[0-9]{0,10}$/,
            error: "",
            acceptErrVal: false
          },
          autoTrim: false //在校验之前，自动删除收尾的空白符
        };
      }
    }
  },
  data() {
    return {
      focus: false,
      inputValue: this.value,
      isAutoFormatter: false //是否自动格式化，千分位
    };
  },
  mounted() {
    let val_new = this.tirmFormatter(this.value);
    this.inputValue = this.moneyFormatter(val_new);
    console.log("this.inputValue-------", this.inputValue);
  },
  methods: {
    onInputClick() {
      this.$refs["input"].focus();
    },
    onChange(val) {
      // debugger
    },
    onClear() {
      this.clear();
    },

    clear() {
      this.$emit("input", "");
      this.$refs["input"].focus();
    },

    onFocus() {
      this.focus = true;
      this.$emit("focus");
    },

    getShowValue(amtValue) {
      let amt = this.tirmFormatter(amtValue);
      amt = this.moneyFormatter(amt);
      return amt;
    },

    //千分位格式化
    moneyFormatter(amtValue) {
      if (amtValue == null) return "";
      let n = "";
      n = String(amtValue);
      if (!n) return n;
      let str = n.split(".");
      let re = /\d{1,3}(?=(\d{3})+$)/g;
      let n1 = str[0].replace(re, "$&,");
      let res = str.length > 1 && str[1] ? `${n1}.${str[1]}` : `${n1}.00`;
      return res;
    },
    tirmFormatter(amtValue) {
      let re = /[,]/g;
      const amt = amtValue || "";
      let val_new = amt.replace(re, "");
      return val_new;
    },
    onBlur() {
      this.focus = false;
      this.$emit("blur");

      //失去焦点，千分位格式化
      let val_new = this.tirmFormatter(this.inputValue);
      this.inputValue = this.moneyFormatter(val_new);
      this.$emit("input", val_new);
    },

    check() {
      let checkValue = this.tirmFormatter(this.inputValue);
      if (this.rules) {
        let regex = this.rules.regex;
        if (checkValue && regex) {
          if (!regex.val.test(checkValue)) {
            return false;
          }
        }
        return true;
      }
    }
  },

  computed: {
    isDisabled() {
      //审核状态 也是不能编辑
      return this.disabled || this.auditabled;
    }
  },
  watch: {
    value(newInput, oldInput) {
      let val_new = this.tirmFormatter(newInput);
      this.inputValue = this.moneyFormatter(val_new);
    },

    inputValue(val, oldVal) {
      let val_new = this.tirmFormatter(val);

      if (val_new == "." || val_new == "0") {
        return;
      }

      if (this.rules) {
        let regex = this.rules.regex;
        if (
          regex &&
          !regex.acceptErrVal &&
          val_new &&
          !regex.val.test(val_new)
        ) {
          // console.log('输入格式错误，进行限制')
          let rightVal = val_new;
          while (rightVal && rightVal.length > 0) {
            rightVal = rightVal.slice(0, rightVal.length - 1);
            if (regex.val.test(rightVal)) {
              this.$nextTick(() => {
                this.inputValue = rightVal;
              });
              return;
            }
          }
          this.$nextTick(() => {
            this.inputValue = "";
          });
        }

        //去掉金额输入开头的0，除非是0.XX
        let regexCutZero = /^0([0-9]+)$/;
        // let regexCutZero = /^[0-9]*$/;
        let cutZeroReuslt = regexCutZero.exec(val_new);
        if (cutZeroReuslt) {
          this.$nextTick(() => {
            this.inputValue = cutZeroReuslt[1];
          });
        }
      }
    }
  }
};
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

:deep(.textChange) {
  .el-input__inner {
    text-align: right;
  }
}
</style>
