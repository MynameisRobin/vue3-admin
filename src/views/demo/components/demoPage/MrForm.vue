<template>
  <div>
    123123123
    <ry-search-form ref="mrForm" :formList="mrFormList" :data="dataForm" :old_data="old_data" :listTypeInfo="listTypeInfo" @success="getResult" />

    <mr-button-group>
      <mr-button type="primary" @click="switchDictName()">切换select枚举 </mr-button>
    </mr-button-group>
  </div>
</template>
<script>
  const defaultDataForm = {
    text: '',
    input_number: '',
    roleStatus: '',
    time: '',
    date: '',
    datetime: '',
    mr_checkbox: '',
    mr_amt_input: '1234567'
  }
  export default {
    name: 'demo-page-comp-mr-form',
    data() {
      return {
        listTypeInfo: {
          productList: [],
          chekckboxList: [
            { label: 'test1', value: 'test1' },
            { label: 'test2', value: 'test2' }
          ]
        },
        //用于设置查询条件请求参数
        mrFormList: [
          {
            label: 'test1',
            // label: this.$t("demo.demoPage.text"),
            value: 'text',
            type: 'text'
          },
          {
            label: 'test2',
            // label: this.$t("demo.demoPage.mr-input-number"),
            value: 'input_number',
            type: 'mr-input-number'
          },
          {
            label: 'test3',
            // label: this.$t("demo.demoPage.select"),
            value: 'categoryStatus',
            type: 'select',
            dictName: 'FoodCategoryUpdateStatus'
            //list: "productList"
            // requestArg: {
            //   requestUrl: "qryProductInfo.dom",
            //   requestParam: {
            //     limit: 10,
            //     offset: 0,
            //     status: "0",
            //     totalrows: 0
            //   },
            //   requestMethod: "post",
            //   labelField: "prd_nm",
            //   valueField: "prd_cd"
            // }
          }
          // {
          //   label: this.$t("demo.demoPage.mr-amt-input"),
          //   value: "mr_amt_input",
          //   type: "mr-amt-input"
          // },
          // {
          //   label: this.$t("demo.demoPage.time"),
          //   value: "time",
          //   type: "time",
          //   format: "HH:mm",
          //   valueFormat: "HHmm"
          // },
          // {
          //   label: this.$t("demo.demoPage.date"),
          //   value: "date",
          //   type: "date"
          // },
          // {
          //   label: this.$t("demo.demoPage.datetimerange"),
          //   value: "datetime",
          //   type: "datetime"
          // },
          // {
          //   label: this.$t("demo.demoPage.mr-checkbox"),
          //   value: "mr_checkbox",
          //   type: "mr-checkbox",
          //   list: "chekckboxList"
          // },
          // {
          //   label: this.$t("demo.demoPage.mr-radio"),
          //   value: "mr_radio",
          //   type: "mr-radio",
          //   list: "chekckboxList"
          // },
          // {
          //   label: this.$t("demo.demoPage.mr-switch"),
          //   value: "mr_switch",
          //   type: "mr-switch"
          // },
          // {
          //   label: this.$t("demo.demoPage.mr-upload"),
          //   value: "mr_upload",
          //   type: "mr-upload"
          // }
        ],
        dataForm: {
          ...defaultDataForm
        },
        old_data: {
          ...defaultDataForm
        }
      }
    },
    methods: {
      getResult() {
        console.log(this.dataForm)
      },
      switchDictName() {
        for (const key in this.mrFormList) {
          if (this.mrFormList[key].value === 'categoryStatus') {
            this.mrFormList[key].dictName = this.mrFormList[key].dictName === 'FoodCategoryUpdateStatus' ? 'FoodCategoryStatus' : 'FoodCategoryUpdateStatus'
          }
        }
      }
    }
  }
</script>
