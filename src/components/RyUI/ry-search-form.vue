<template>
  <el-form ref="rySearchForm" class="page-form ry-search-form mt20" :model="dataForm" :rules="rules" :label-width="labelWidth" size="small" :style="formStyle">
    <el-form-item v-show="!item.isShow" v-for="item in fieldList" :key="item.value" :prop="item.value" :label="item.label + '：'" :class="item.className">
      <!-- solt 通过具名插槽来实现多个自定义-->
      <template v-if="item.slotname">
        <slot :name="item.slotname" :scope="dataForm[item.value]" />
      </template>

      <!-- ry-input -->
      <ry-input
        v-if="item.type === 'text' || item.type === 'number' || item.type === 'textarea'"
        :type="item.type"
        :placeholder="getPlaceholder(item)"
        v-model="dataForm[item.value]"
        :readonly="item.readonly || readonly"
        :disabled="item.disabled || disabled"
        :clearable="item.clearable"
        :size="item.size"
        :maxlength="item.maxlength"
        :suffix="item.suffix || ''"
        :search="item.search"
        :style="inputStyle"
        @blur="onblur(item.event, dataForm[item.value])"
        @change="changeEvent(item.event, dataForm[item.value])"
      >
      </ry-input>

      <!-- ry-amt-input -->
      <ry-amt-input v-if="item.type === 'ry-amt-input'" v-model="dataForm[item.value]" :readonly="item.readonly || readonly" :disabled="item.disabled || disabled" :clearable="item.clearable" :style="inputStyle" :size="item.size" :maxlength="item.maxlength"></ry-amt-input>

      <!-- ry-input-number -->
      <ry-input-number v-if="item.type === 'ry-input-number'" :style="inputStyle" :size="item.size || 'small'" :disabled="item.disabled || disabled" :readonly="item.readonly || readonly" v-model="dataForm[item.value]" :controls-position="item.position || 'right'" :min="item.min" :max="item.max" />

      <!-- ry-select -->
      <ry-select
        v-if="item.type === 'select'"
        :readonly="item.readonly || readonly"
        :disabled="item.disabled || disabled"
        v-model="dataForm[item.value]"
        :multiple="item.multiple || false"
        :placeholder="getPlaceholder(item)"
        :dictName="item.dictName"
        :style="inputStyle"
        :clearable="item.clearable"
        :optionList="listTypeInfo[item.list]"
        @change="changeEvent(item.event, dataForm[item.value])"
      >
      </ry-select>

      <!-- ry-date-picker -->
      <ry-date-picker
        :type="item.type"
        v-if="item.type === 'date' || item.type === 'time' || item.type === 'datetime' || item.type === 'year' || item.type === 'daterange'"
        v-model="dataForm[item.value]"
        :disabled="item.disabled || disabled"
        :readonly="item.readonly || readonly"
        :startPlaceholder="item.startPlaceholder || ''"
        :endPlaceholder="item.endPlaceholder || ''"
        :clearable="item.clearable"
        :style="inputStyle"
        :placeholder="getPlaceholder(item)"
        :is-range="item.isRange"
        :format="item.format || 'yyyy-MM-dd'"
        :value-format="item.valueFormat || 'yyyyMMdd'"
        :range-separator="item.rangeSeparator"
        @change="changeEvent(item.event, dataForm[item.value])"
      />

      <!-- el-date-picker -->
      <el-date-picker
        v-if="item.type === 'datetimerange'"
        type="datetimerange"
        :style="inputStyle"
        v-model="dataForm[item.value]"
        :value-format="item.valueFormat || 'yyyyMMddHHmmss'"
        :format="item.format || 'yyyy-MM-dd HH:mm:ss'"
        range-separator="-"
        :default-time="['00:00:00', '23:59:59']"
        :readonly="item.readonly"
        start-placeholder="开始时间"
        end-placeholder="结束时间"
        @change="changeEvent(item.event, dataForm[item.value])"
        :clearable="item.clearable"
      >
      </el-date-picker>

      <!-- Radio 单选框 -->
      <div class="radio-view" v-if="item.type === 'radio'" :style="inputStyle">
        <el-radio-group v-model="dataForm[item.value]" @change="changeEvent(item.event, dataForm[item.value])">
          <el-radio v-for="(childItem, childIndex) in listTypeInfo[item.list]" :key="childIndex" :label="childItem.value" :disabled="childItem.disabled" style="margin-bottom: 10px; line-height: 2">
            {{ childItem.label }}
          </el-radio>
        </el-radio-group>
      </div>
    </el-form-item>

    <!-- 补全偶数才能对齐 -->
    <el-form-item v-if="!(fieldList.length % 2 === 0)"></el-form-item>

    <!-- 查询按钮 -->
    <el-col :span="24">
      <div class="btn">
        <el-button size="small" type="primary" @click="submitForm">查 询</el-button>
        <el-button size="small" type="default" @click="resetForm">重 置</el-button>
      </div>
    </el-col>
  </el-form>
</template>
<script>
  export default {
    name: 'ry-form',
    props: {
      // 自定义类名
      className: {
        type: String,
        default: ''
      },
      // 表单数据
      data: {
        type: Object,
        default: () => {}
      },
      // 相关字段
      formList: {
        type: Array,
        default: () => []
      },
      // 相关的列表 (必填)
      listTypeInfo: {
        type: Object,
        default: () => {}
      },
      // label宽度
      labelWidth: {
        type: String,
        default: '140px'
      },
      // 统一所有框样式
      inputStyle: {
        type: String,
        default: 'width: 350px'
      },
      // form表单样式
      formStyle: {
        type: String,
        default: ''
      },
      // form全部禁用
      disabledProp: {
        type: Boolean,
        default: false
      }
    },
    data() {
      return {
        fieldList: this.formList,
        readonly: this.readonlyProp,
        disabled: this.disabledProp,
        dataForm: this.data
      }
    },
    watch: {
      data: {
        handler(newVal) {
          this.dataForm = newVal
        },
        deep: true
      },
      readonlyProp: {
        handler(newVal) {
          this.readonly = newVal
        },
        deep: true
      },
      disabledProp: {
        handler(newVal) {
          this.disabled = newVal
        },
        deep: true
      }
    },
    computed: {
      // 解析表单的正则验证
      rules() {
        let rules = []
        rules =
          this.formList &&
          this.formList.reduce((map, i) => {
            if (i.rules) {
              map[i.value] = i.rules
            }
            return map
          }, {})
        return rules
      }
    },
    mounted() {
      // 将form实例返回到父级 (为了更方便使用Ref)
      this.$emit('formRef', this.$refs['rySearchForm'])
    },
    methods: {
      /**
       * placeholder 输入框占位文本
       * 通过方法，里面处理你想要的数据，最终return 出去
       * */
      getPlaceholder(row) {
        let placeholder
        if (row.placeholder) {
          placeholder = row.placeholder || ''
        } else if (row.type === 'text' || row.type === 'textarea' || row.type === 'password') {
          placeholder = '请输入'
          // placeholder = "请输入" + row.label;
        } else if (row.type === 'select' || row.type === 'time' || row.type === 'date') {
          placeholder = '请选择'
          // placeholder = "请选择" + row.label;
        } else {
          placeholder = '请输入'
        }
        return placeholder
      },
      onblur(event, value) {
        let data = {
          event,
          value
        }
        this.$emit('blur', data)
      },
      // 发生改变的时候
      changeEvent(event, value) {
        let data = {
          event,
          value
        }
        this.$emit('change', data)
      },
      // 提交表单
      submitForm() {
        this.$refs['rySearchForm'].validate(valid => {
          if (valid) {
            this.$emit('success', this.dataForm)
          } else {
            console.log('error submit!!')
            return false
          }
        })
      },
      // 清除表单
      resetForm() {
        this.$nextTick(() => {
          if (this.$refs['rySearchForm']) {
            this.$refs['rySearchForm'].resetFields()
            this.$refs['rySearchForm'].clearValidate()
          }
          // 防止清不干净
          this.$emit('reset')
        })
      }
    }
  }
</script>
<style lang="scss" scoped>
  .ry-search-form {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;

    overflow: hidden;

    &.page-form {
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;

      .el-form-item {
        // width: 30%;
        // max-width: 500px;
        // width: 480px;
      }
    }

    .btn {
      display: flex;
      align-items: center;
      // justify-content: flex-end;
      padding-top: 20px;
      margin-top: 20px;
      border-top: 1px solid #f3f1f1;
    }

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
  }

  @media screen and (max-width: 1350px) {
    .ry-search-form {
      .page-form {
        justify-content: center;
        .el-form-item {
          width: 90%;
          text-align: center;
        }
      }
    }
  }
</style>
