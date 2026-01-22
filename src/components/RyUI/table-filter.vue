<template>
  <div>
    <!-- 筛选按钮 -->
    <el-popover placement="bottom" width="auto" :title="''" trigger="click">
      <el-checkbox-group v-model="checkList" @change="columnFilter">
        <!-- <el-checkbox>全选</el-checkbox> -->
        <el-checkbox v-for="(item, index) in tableList" :key="index" :label="item.key">{{ item.label }}</el-checkbox>
      </el-checkbox-group>
      <template #reference>
        <!-- <mr-button size="small">
                    <el-icon color="#4C89E6" class="no-inherit">
                        <Menu />
                    </el-icon>
                </mr-button> -->
        <div class="content-f">
          <el-icon size="20"><ry-svg name="FadersHorizontal" /></el-icon>
          <span style="font-size: 14px; font-weight: 400">{{ $t('common.filter') }}</span>
        </div>
      </template>
    </el-popover>
  </div>
</template>

<script setup lang="ts"></script>

<script lang="ts">
  export default {
    name: 'table-filter',
    props: {
      tableList: {
        type: Array,
        default: () => {
          return []
        }
      }
    },
    data() {
      return {
        allColumnsSelected: true,
        allColumnsSelectedIndeterminate: false,
        key: 1, // table key
        checkList: [], //筛选列选中的数据列表
        columnShow: {} //控制筛选列显示隐藏
      }
    },
    computed: {},
    watch: {
      columnShow: {
        handler(val) {
          if (val) {
            this.$emit('columnFilter', val)
          }
        },
        deep: true
      }
    },

    created() {},
    mounted() {
      this.columnFilter()
    },
    methods: {
      //列筛选
      columnFilter(val) {
        if (val == undefined) {
          this.tableList.forEach(element => {
            // 默认选中全部列
            this.checkList.push(element.key)
            this.columnShow[element.key] = true
          })
        } else {
          Object.keys(this.columnShow).forEach(element => {
            this.columnShow[element] = false
          })
          this.checkList.forEach(element => {
            // 判断是否有某个字段
            if (element in this.columnShow) {
              this.columnShow[element] = true
            }
          })
        }
        this.key = this.key + 1
        this.$emit('columnFilter', this.columnShow)
      }
    }
  }
</script>
<style scoped lang="scss">
  .content-f {
    display: flex;
    gap: 4px;
    align-items: center;
    justify-content: center;
    height: 32px;
    padding: 0 12px;
    cursor: pointer;
  }

  /* 列筛选复选框 */
  .el-popover .el-checkbox {
    display: block;
    margin-bottom: 5px;
  }
</style>
