<template>
  <el-form ref="ryForm" class="ry-form" :model="dataForm" :rules="rules" :label-width="labelWidth" size="small" label-position="right" :style="formStyle">
    <div v-show="!item.isShow" v-for="item in fieldList" :key="item.value" :style="ryFormItemBoxStyle(item)">
      <el-form-item :prop="item.value" :label="item.label ? item.label + '：' : ''" :class="item.className" :style="`width:${item.width || '100%'};`" :label-width="item.labelWidth">
        <!-- 自定义label -->
        <template slot="label" v-if="item.slotlabelname">
          <slot :name="item.slotlabelname" :scope="dataForm[item.value]" />
        </template>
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
          :clearable="item.clearable || true"
          :size="item.size"
          :maxlength="item.maxlength"
          :suffix="item.suffix || ''"
          :search="item.search"
          @blur="onblur(item.event, dataForm[item.value])"
          @change="value => changeEvent(item.event, value)"
        >
        </ry-input>

        <!-- ry-amt-input -->
        <ry-amt-input v-if="item.type === 'ry-amt-input'" v-model="dataForm[item.value]" :readonly="item.readonly || readonly" :disabled="item.disabled || disabled" :clearable="item.clearable || true" :size="item.size" :maxlength="item.maxlength"></ry-amt-input>

        <!-- ry-input-number -->
        <ry-input-number
          v-if="item.type === 'ry-input-number'"
          :size="item.size || 'small'"
          :disabled="item.disabled || disabled"
          :readonly="item.readonly || readonly"
          v-model="dataForm[item.value]"
          :controls-position="item.position || 'right'"
          :min="item.min"
          :max="item.max"
          @change="value => changeEvent(item.event, value)"
        />

        <!-- ry-select -->
        <ry-select
          v-if="item.type === 'select'"
          :readonly="item.readonly || readonly"
          :disabled="item.disabled || disabled"
          v-model="dataForm[item.value]"
          :multiple="item.multiple || false"
          :placeholder="getPlaceholder(item)"
          :dictName="item.dictName"
          :clearable="item.clearable || true"
          :optionList="listTypeInfo[item.list]"
          @change="value => changeEvent(item.event, value)"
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
          :clearable="item.clearable || true"
          :placeholder="getPlaceholder(item)"
          :is-range="item.isRange"
          :format="item.format || 'yyyy-MM-dd'"
          :value-format="item.valueFormat || 'yyyyMMdd'"
          :range-separator="item.rangeSeparator"
          @change="value => changeEvent(item.event, value)"
        />

        <!-- el-date-picker -->
        <el-date-picker
          v-if="item.type === 'datetimerange'"
          type="datetimerange"
          v-model="dataForm[item.value]"
          :value-format="item.valueFormat || 'yyyy-MM-dd HH:mm:ss'"
          :format="item.format || 'yyyy-MM-dd HH:mm:ss'"
          range-separator="-"
          :default-time="['00:00:00', '23:59:59']"
          :readonly="item.readonly"
          :disabled="item.disabled"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          @change="value => changeEvent(item.event, value)"
          :clearable="item.clearable"
        >
        </el-date-picker>

        <!-- 级联选择器 -->
        <el-cascader
          v-if="item.type === 'cascader'"
          v-model="dataForm[item.value]"
          :options="listTypeInfo[item.list]"
          :props="{ expandTrigger: 'hover' }"
          :filterable="item.filterable"
          :clearable="item.clearable"
          :disabled="item.disabled || disabled"
          @change="value => changeEvent(item.event, value)"
        >
        </el-cascader>

        <!-- Radio 单选框 -->
        <el-radio-group v-if="item.type === 'radio'" v-model="dataForm[item.value]" :disabled="item.disabled || disabled" @change="value => changeEvent(item.event, value)">
          <el-radio v-for="(childItem, childIndex) in listTypeInfo[item.list]" :key="childIndex" :label="childItem.value" :disabled="childItem.disabled || childItem.auditabled" style="margin-bottom: 10px; line-height: 2">
            {{ childItem.label }}
          </el-radio>
        </el-radio-group>

        <!-- Checkbox 复选框-->
        <el-checkbox-group v-if="item.type === 'checkbox'" v-model="dataForm[item.value]" :min="item.min" :max="item.max" :disabled="item.auditabled || item.disabled || disabled" @change="value => changeEvent(item.event, value)">
          <el-checkbox v-for="(childItem, childIndex) in listTypeInfo[item.list]" :key="childIndex" :label="childItem.value" :disabled="childItem.disabled" :checked="childItem.checked" style="margin-bottom: 10px">
            {{ childItem.label }}
          </el-checkbox>
        </el-checkbox-group>

        <!-- Switch 开关-->
        <el-switch v-if="item.type === 'switch'" v-model="dataForm[item.value]" :active-color="item.color" :disabled="item.disabled || disabled" @change="value => changeEvent(item.event, value)"> </el-switch>
      </el-form-item>
    </div>

    <!-- 补全偶数才能对齐 -->
    <el-form-item v-if="!(fieldList.length % 2 === 0)"></el-form-item>
  </el-form>
</template>
<script>
  export default {
    name: 'ry-form',
    props: {
      type: {
        type: String,
        // add update info
        default: ''
      },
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
      // 展示类型(是否启用浮动模式)
      typePattern: {
        type: Boolean,
        default: true
      },
      // 是否显示查询按钮（不显示则需要自定义按钮）
      isShowBtn: {
        type: Boolean,
        default: true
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
      },
      // auditabled
      auditabledProp: {
        type: Boolean,
        default: false
      },
      // 是否需要对比修改的数据，默认是需要
      isNoSubmitDiff: {
        type: Boolean,
        default: false
      }
    },
    data() {
      return {
        oldDataStr: '',
        fieldList: this.formList,
        readonly: this.readonlyProp,
        disabled: this.disabledProp,
        auditabled: this.auditabledProp,
        dataForm: this.data
      }
    },
    watch: {
      type: {
        handler(newVal) {
          console.log(newVal)
          this.getFieldList()
        },
        immediate: true
      },
      formList: {
        handler(newVal) {
          this.getFieldList()
        },
        deep: true
      },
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
      },
      auditabledProp: {
        handler(newVal) {
          this.auditabled = newVal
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
      this.$emit('formRef', this.$refs['ryForm'])
      this.getFieldList()
      this.oldDataStr = JSON.stringify(this.dataForm)
    },
    methods: {
      init(dataForm = {}) {
        // 旧数据手动操作，有的是接口获取再赋值
        this.oldDataStr = JSON.stringify(dataForm)
      },
      /**
       * ry-form-item box 的 style layout
       * @param {Number} lineNum - 每行占比数量，默认为2
       * @returns {String} - style 字符串
       * @example
       * ryFormItemBoxStyle(1) // width: calc(100% / 1)
       * ryFormItemBoxStyle() // width: calc(100% / 2)
       * ryFormItemBoxStyle(3) // width: calc(100% / 3)
       */
      ryFormItemBoxStyle(item = {}) {
        // 宽度默认一半
        let num = item.lineNum || 2
        let width = `width: calc(100% / ${num});`
        return `${width}`
      },
      getFieldList() {
        let formList = JSON.parse(JSON.stringify(this.formList))
        this.fieldList = formList.filter(_ => !_.isNotRender)
        // 清除表单校验
        this.$nextTick(() => {
          if (this.$refs['ryForm']) {
            this.$refs['ryForm'].clearValidate()
          }
        })
      },
      getShowValue(showData, item) {
        let str = showData[item.value]
        if (item.type === 'select') {
          this.getItemList(item).forEach(itm => {
            if (itm.value == str) {
              str = itm.label
              showData[item.value] = str
              return
            }
          })
        }
        console.log('getShowValue----', str)
        return str
      },
      getItemList(item) {
        let list = Array.isArray(item.list) ? item.list : []
        return list
      },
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
        } else if (row.type === 'select' || row.type === 'time' || row.type === 'date') {
          placeholder = '请选择'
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
      }
    }
  }
</script>
<style lang="scss" scoped>
  .ry-form {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }
</style>
