<template>
  <div class="ry-table">
    <!-- 操作按钮，按需设置，代码耦合度高，不建议使用 -->
    <div v-if="buttonList.length" class="mb10 flex">
      <el-button-group>
        <template v-for="(item, index) in buttonList" :key="index">
          <el-button v-if="isAuth(item.permission)" class="common-btn" size="small" :icon="item.icon || ''" type="primary" @click="clickHandle(item)">{{ item.label }}</el-button>
        </template>
      </el-button-group>
      <div v-if="showTool" class="btn-right flex">
        <div class="content-f" @click="getTableData">
          <!-- <el-icon size="20"><ry-svg name="ArrowsClockwise" /></el-icon> -->
          <span style="font-size: 14px; font-weight: 400">{{ $t('common.refresh') }}</span>
        </div>

        <table-filter :tableList="columnData" @columnFilter="columnFilter" />
        <!-- <mr-biz-export /> -->
      </div>
    </div>

    <el-table :id="tableId" ref="ryTable" size="small" border stripe :row-class-name="tableRowClassName" :data="dataList" style="width: 100%" :max-height="tableHeight" @row-click="handleRowClick" @selection-change="dataListSelectionChangeHandle">
      <!-- 多选 -->
      <el-table-column v-if="!radioFlag && selectionFlag" min-width="50" center align="center" type="selection" fixed />
      <!-- 单选 -->
      <el-table-column v-if="radioFlag && !selectionFlag" width="50" center align="center">
        <template v-slot="scope">
          <el-radio v-model="radio" class="radio ml10" label="" @change="dataListSelectionChangeHandle(scope.row)">&nbsp;</el-radio>
        </template>
      </el-table-column>

      <!-- 序号列 -->
      <el-table-column v-if="serialNumber" label="序号" align="center" type="index" width="70" center />

      <!-- 循环遍历表头展示数据 -->
      <el-table-column
        v-for="item in showList"
        v-show="!item.hidden"
        :key="item.value"
        :min-width="item.width || '120px'"
        :prop="item.value"
        :column-key="item.dictName || ''"
        :label="item.label"
        :align="item.align || 'center'"
        :sortable="item.sortable"
        header-align="center"
        :fixed="item.fixed || false"
        show-overflow-tooltip
      >
        <template #default="scope">
          <!-- 根据需求添加效果 返回的slot可以优化 -->
          <slot v-if="item.slotname" :scope="scope" :name="item.slotname" />

          <!-- 这里使用div会导致省略号消失 -->
          <span v-else-if="item.format">{{ $dict[item.format] && $dict[item.format](scope.row, scope.column, scope.row[item.key]) }}</span>

          <span v-else-if="item.dictName">{{ $dict.formatter(scope.row, scope.column, scope.row[item.key]) }}</span>
          <!-- 自定义渲染 -->
          <span v-else-if="item.render">{{ item.render(scope.row) }}</span>

          <span v-else>{{ scope.row[item.key] }}</span>
        </template>
      </el-table-column>
    </el-table>

    <div v-if="openPage" class="mt10 common-pagination">
      <el-pagination ref="pagination" :current-page="pageNum" :page-sizes="pageSizes" :page-size="pageSize" :total="total" background layout="total, sizes, prev, pager, next, jumper" @size-change="pageSizeChangeHandle" @current-change="pageCurrentChangeHandle" />
    </div>
  </div>
</template>
<script>
  import { reactive } from 'vue'
  import { useUserStoreHook } from '@/store/modules/user'
  import TableFilter from './table-filter.vue'
  export default {
    name: 'ry-table',
    components: { TableFilter },
    props: {
      tableId: {
        type: String,
        default: 'ry-table'
      },
      apiKey: {
        type: String
      },
      apiModuleKey: {
        type: String
      },
      // 开启后获取选择的方法就无法使用了，而且混入view-module.js也会失效
      selectionFlag: {
        type: Boolean,
        default: true
      },
      // 是否开启单选
      radioFlag: {
        type: Boolean,
        default: false
      },
      // 是否开启分页，默认开启
      openPage: {
        type: Boolean,
        default: true
      },
      // 序号
      serialNumber: {
        type: Boolean,
        default: false
      },
      // 此页面是否在激活（进入）时，调用查询数据列表接口？
      activatedIsNeed: {
        type: Boolean,
        default: false
      },
      // 请求的参数也就是dataForm
      params: {
        type: Object,
        default: () => {
          return {}
        }
      },
      // 表头数据  文案和绑定值，以及需要特殊处理的slot
      columnList: {
        type: Array,
        default: () => []
      },
      buttonList: {
        type: Array,
        default: () => []
      },
      tableHeight: {
        // 可以监听屏幕高度获取。
        type: Number,
        default: 500
      },
      // 是否显示右边的按钮
      showTool: {
        type: Boolean,
        default: true
      }
    },
    data() {
      return {
        radio: null, // 单选
        dataForm: this.params || {}, // 查询条件
        columnData: [], // 内部使用的列头
        columnShow: reactive({}), // 控制筛选列显示隐藏
        showList: this.columnList,
        dataList: [], // 数据列表
        order: '', // 排序，asc／desc
        orderField: '', // 排序，字段
        pageNum: 1, // 当前页码
        pageSize: 10, // 每页数
        total: 0, // 总条数
        dataListLoading: false, // 数据列表，loading状态
        dataListSelections: [], // 数据列表，多选项
        pageSizes: [10, 20, 50, 100] // 分页配置
      }
    },
    watch: {
      // 深度监听查询条件是否变更
      params: {
        handler(newVal, oldVal) {
          this.dataForm = newVal
        },
        deep: true
      },
      // 深度监听表格数据是否变更
      dataList: {
        handler(newVal) {
          this.dataList = newVal
        },
        deep: true
      },
      // 深度监听表格数据是否变更
      columnList: {
        handler(newVal, oldVal) {
          this.showList = newVal
          this.getColumnData()
        },
        deep: true
      },
      columnShow: {
        handler() {
          this.getShowList()
        },
        deep: true,
        immediate: true
      }
    },
    created() {
      this.getColumnData()
      if (!this.openPage) {
        this.pageSize = 999
      }
      if (this.activatedIsNeed) {
        this.getTableData()
      }
    },
    methods: {
      isAuth(auth) {
        const { permissions } = useUserStoreHook()
        console.log(permissions, auth)
        if (auth === true) {
          return true
        }
        return permissions && permissions.includes(auth)
      },
      //列筛选
      columnFilter(columnShow) {
        this.columnData.forEach(item => {
          this.columnShow[item.key] = columnShow[item.key]
        })
      },
      getShowList() {
        const listStatus = Object.keys(this.columnShow).every(key => {
          return this.columnShow[key] == '' || this.columnShow[key] == null
        })
        if (!listStatus) {
          const result = []
          this.columnData.forEach(item => {
            if (this.columnShow[item.key]) {
              result.push(item)
            }
          })
          this.showList = result
        } else {
          this.showList = this.columnData
        }
      },
      getColumnData() {
        let columnData = JSON.parse(JSON.stringify(this.columnList))
        this.columnData = columnData.filter(_ => !_.isNotRender)
      },
      resetTableData(isResetPage) {
        this.radio = ''
        this.rowData = ''
        this.dataListSelections = []
        this.dataList = []
        if (isResetPage) {
          this.pageNum = 1
          this.pageSize = 10
          if (!this.openPage) {
            this.pageSize = 999
          }
        }
        // 选中的数据清空
        this.$emit('getDataListSelections', [])
        this.$nextTick(() => {
          this.$emit('tableRef', this.$refs['ryTable'])
        })
      },
      tableRowClassName({ row, rowIndex }) {
        if (rowIndex == this.radio) {
          return 'common-table-background'
        }
      },
      handleRowClick(row, column, event) {
        // 获取当前选中的数据
        this.dataListSelectionChangeHandle(row)
        this.radio = row.index
      },
      /**
       * @name 获取数据列表
       * @params isResetPage 是否需要重置分页
       * @dataForm 有主动传参就用
       */
      getTableData(isResetPage = false, dataForm = null) {
        this.dataListLoading = true
        this.resetTableData(isResetPage)
        if (dataForm) {
          this.dataForm = dataForm
        }

        const params = {
          pageInfo: {
            pageNum: this.pageNum,
            pageSize: this.pageSize
          },
          data: {
            ...this.dataForm
          }
        }

        this.$api[this.apiModuleKey]
          [this.apiKey]({
            ...params
          })
          .then(res => {
            const { data, pageInfo } = res
            this.dataListLoading = false
            let dataList = data || []
            this.dataList = dataList.map((item, index) => {
              // return Object.assign(item, {
              //   index
              // })
              return item
            })
            let total = parseInt(pageInfo.total || 0)
            this.total = total
          })
          .catch(() => {
            this.dataListLoading = false
          })
      },
      toggleSelection(rows) {
        if (rows) {
          rows.forEach(row => {
            this.$refs.multipleTable.toggleRowSelection(row)
          })
        } else {
          this.$refs.multipleTable.clearSelection()
        }
      },
      // 单选/多选
      dataListSelectionChangeHandle(val) {
        let arr = []
        if (Array.isArray(val)) {
          arr = val
        } else {
          arr = [val]
        }
        this.dataListSelections = arr
        this.$emit('getDataListSelections', arr)
      },
      // 排序
      dataListSortChangeHandle(data) {
        if (!data.order || !data.prop) {
          this.order = ''
          this.orderField = ''
          return false
        }
        this.order = data.order.replace(/ending$/, '')
        this.orderField = data.prop.replace(/([A-Z])/g, '_$1').toLowerCase()
        this.getTableData(1)
      },
      // 分页, 每页条数
      pageSizeChangeHandle(val) {
        this.pageNum = 1
        this.pageSize = val
        this.getTableData()
      },
      // 分页, 当前页
      pageCurrentChangeHandle(val) {
        this.pageNum = val
        this.getTableData()
      },
      // 按钮点击
      clickHandle(item) {
        this.$emit(item.event, {
          ...item
        })
      }
    }
  }
</script>

<style lang="scss" scoped>
  .content-f {
    display: flex;
    gap: 4px;
    align-items: center;
    justify-content: center;
    height: 32px;
    padding: 0 12px;
    cursor: pointer;
  }

  :deep(.el-table tr) {
    height: 44px;
  }

  .title-content {
    display: flex;
    align-items: center;
    justify-content: center;

    .title-image {
      width: 22px;
      height: 22px;
    }

    .title-text {
      margin-left: 8px;
    }
  }

  :deep(.el-table th.el-table__cell) {
    background: #f5f5f5;
  }
</style>
