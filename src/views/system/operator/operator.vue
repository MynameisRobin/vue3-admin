<template>
  <div v-loading="loading" class="app-container">
    <div class="common-top">
      <ry-search-form ref="mrForm" labelWidth="180px" :inputStyle="inputStyle" :formList="ryFormList" :data="dataForm" :listTypeInfo="listTypeInfo" class="custom-form" @success="getTableDataList" @change="onChange" @reset="onReset" @formRef="getFormRef" />
    </div>
    <div class="common-line" />
    <div class="common-below">
      <ry-table
        ref="ryTable"
        apiKey="pubOperatorPageQuery"
        apiModuleKey="system"
        :buttonList="buttonList"
        :params="dataForm"
        :columnList="columnList"
        :activatedIsNeed="true"
        @getDataListSelections="getDataListSelections"
        @add="add"
        @update="update"
        @query="query"
        @delete="changeCodeStatus('delete')"
        @freeze="changeCodeStatus('freeze')"
        @unfreeze="changeCodeStatus('unfreeze')"
        @resetPassword="changeCodeStatus('resetPassword')"
      />
    </div>
    <!-- 新增 - 修改 - 详情 -->
    <!-- <add-or-update ref="addOrUpdate" @refreshDataList="getTableDataList" /> -->
  </div>
</template>

<script>
  import mixinViewModule from '@/mixins/view-module'
  // import AddOrUpdate from "./components/operator-dialog.vue";
  const DefaultDataForm = {
    operNo: '', // 操作员编号
    operName: '', // 操作员姓名
    operStatus: '' // 操作员状态
  }

  export default {
    name: 'system-operator',
    mixins: [mixinViewModule],
    // components: { AddOrUpdate },
    data() {
      return {
        inputStyle: 'width: 350px',
        // 列表展示数据
        listTypeInfo: {
          cfdList: []
        },
        dataForm: {
          ...DefaultDataForm
        },
        ryFormList: [
          {
            type: 'text',
            label: '操作员编号',
            value: 'operNo'
          },
          {
            type: 'text',
            label: '操作员姓名',
            value: 'operName'
          },
          {
            type: 'select',
            label: '操作员状态',
            value: 'operStatus',
            dictName: 'OperStatus'
          }
        ],
        // Table组件
        columnList: [
          {
            key: 'operNo',
            label: '操作员编号'
          },
          {
            key: 'operName',
            label: '操作员姓名'
          },
          {
            key: 'operStatus',
            label: '操作员状态',
            dictName: 'OperStatus'
          },
          {
            key: 'operEmail',
            label: '操作员邮箱'
          },
          {
            key: 'operMbl',
            label: '操作员手机号'
          },
          {
            key: 'operTel',
            label: '操作员固话'
          },
          {
            key: 'createdAt',
            label: '创建时间'
          },
          {
            key: 'createdBy',
            label: '创建人'
          }
        ],
        // table组件可选用
        buttonList: [
          { label: '新增', event: 'add', permission: 'system:operator:add' },
          { label: '详情', event: 'query', permission: true },
          { label: '修改', event: 'update', permission: true },
          { label: '删除', event: 'delete', permission: true },
          { label: '冻结', event: 'freeze', permission: true },
          { label: '解冻', event: 'unfreeze', permission: true },
          { label: '重置密码', event: 'resetPassword', permission: true }
        ],
        loading: false //弹框加载
      }
    },
    methods: {
      // 删除(delete) - 冻结(freeze) - 解冻(unfreeze) - 重置密码(resetPassword)
      changeCodeStatus(type) {
        if (this.dataListSelections.length == 0 || this.dataListSelections.length != 1) {
          this.$message('请选择一行数据')
          return
        }
        let des = ''
        let txt = ''
        let operateFlag = ''
        let row = this.dataListSelections[0]
        if (type === 'delete') {
          txt = '删除'
          des = `将删除操作员【${row.operName}】`
          operateFlag = ''
        } else if (type === 'freeze') {
          txt = '冻结'
          des = `将冻结操作员【${row.operName}】`
          operateFlag = '1'
        } else if (type === 'unfreeze') {
          txt = '解冻'
          des = `将解冻操作员【${row.operName}】`
          operateFlag = '2'
        } else if (type === 'resetPassword') {
          txt = '重置密码'
          des = `将重置操作员【${row.operName}】的密码`
          operateFlag = '3'
        }
        let apiModuleKey = 'system'
        let apiKey = this.type === 'delete' ? 'pubOperatorDel' : 'pubOperatorStatusModify'
        this.$confirm(`${des}, 请确认!`, txt + '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.loading = true
          this.$api[apiModuleKey][apiKey]({
            data: { operNo: row.operNo, operateFlag }
          })
            .then(res => {
              this.loading = false
              if (res.success) {
                this.getTableDataList()
                this.$message.success(`${des}操作成功!`)
              }
            })
            .catch(error => {
              this.loading = false
              console.error(error)
            })
        })
      }
    }
  }
</script>
<style scoped lang="scss">
  :deep(.custom-form.page-form > div.el-form-item) {
    width: 540px;
  }
</style>
