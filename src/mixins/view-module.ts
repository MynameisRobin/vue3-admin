const DefaultDataForm = {}
export default {
  data() {
    return {
      dataList: [], // 数据列表
      dataListSelections: [], // 数据列表，多选项
      addOrUpdateVisible: false, // 新增／更新，弹窗visible状态
      activatedIsNeed: false,
      rowData: '',
      formRef: null,
      tableRef: null,
      deleteUrl: '',
      deleteKey: ''
    }
  },
  methods: {
    setColumnListProp(key = '', prop = '', value) {
      let Index = this.columnList.findIndex(_ => _.value === key)
      if (Index > -1) {
        this.$set(this.columnList[Index], prop, value)
      }
    },
    getDataListSelections(data) {
      this.dataListSelections = data
    },
    // 组件表单reset手动
    onReset() {
      this.dataForm = {
        ...DefaultDataForm
      }
      this.$nextTick(() => {
        this.formRef && this.formRef.clearValidate()
      })
    },
    getFormRef(data = {}) {
      this.formRef = data
    },
    getTableRef(data = {}) {
      this.tableRef = data
    },
    // 所有change事件的回调
    onChange(data) {
      if (data.event && this[data.event]) {
        this[data.event](data.value)
      }
    },
    getTableDataList(isResetPage = true) {
      const dataForm = this.dataForm || {}
      this.$nextTick(() => {
        this.$refs['ryTable'].getTableData(isResetPage, dataForm)
      })
    },
    // 点击新增
    add(item) {
      this.addOrUpdateVisible = true
      this.$nextTick(() => {
        this.$refs.addOrUpdate.title = item.label || '新增'
        this.$refs.addOrUpdate.type = 'add'
        this.$refs.addOrUpdate.readonly = false
        this.$refs.addOrUpdate.init()
      })
    },
    //  修改
    update(item) {
      if (this.dataListSelections.length == 0) {
        this.$message('请选择一行数据')
        return
      }

      if (this.dataListSelections.length > 1) {
        this.$message('请选择一行数据')
        return
      }
      let row
      if (Array.isArray(this.dataListSelections)) {
        row = this.dataListSelections[0]
      } else {
        row = this.dataListSelections
      }
      this.addOrUpdateVisible = true
      this.$nextTick(() => {
        this.$refs.addOrUpdate.title = item.label || '修改'
        this.$refs.addOrUpdate.type = 'update'
        this.$refs.addOrUpdate.readonly = false
        this.$refs.addOrUpdate.init(row)
      })
    },
    query() {
      if (this.dataListSelections.length == 0) {
        this.$message('请选择一行数据')
        return
      }

      if (this.dataListSelections.length > 1) {
        this.$message('请选择一行数据')
        return
      }
      let row
      if (Array.isArray(this.dataListSelections)) {
        row = this.dataListSelections[0]
      } else {
        row = this.dataListSelections
      }
      this.addOrUpdateVisible = true
      this.$nextTick(() => {
        this.$refs.addOrUpdate.title = '详情'
        this.$refs.addOrUpdate.type = 'info'
        this.$refs.addOrUpdate.readonly = true
        this.$refs.addOrUpdate.init(row)
      })
    },
    // { label: "删除", event: "delete"， idKey: "cfdId", deleteUrlKey: "cfdDel" },
    remove(item) {
      if (this.dataListSelections.length == 0) {
        this.$message('请选择一行数据')
        return
      }

      if (this.dataListSelections.length > 1) {
        this.$message('请选择一行数据')
        return
      }
      let row
      if (Array.isArray(this.dataListSelections)) {
        row = this.dataListSelections[0]
      } else {
        row = this.dataListSelections
      }
      this.removeHandleById(row, item)
    },
    // 删除
    removeHandleById(row, item) {
      this.$confirm('确认删除吗', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        let params = {
          data: {
            [item.idKey]: row[item.idKey]
          }
        }
        this.$api[item.urlKey](params).then(res => {
          this.$message({
            message: '删除成功',
            type: 'success',
            duration: 500,
            onClose: () => {
              this.getTableDataList()
            }
          })
        })
      })
    }
  }
}
