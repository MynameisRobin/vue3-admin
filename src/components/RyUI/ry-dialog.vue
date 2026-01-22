<template>
  <div @dragover.prevent>
    <template v-if="getShowType === 'dialog'">
      <el-dialog draggable :width="dialogWidth" :title="title" :before-close="handleClose" :append-to-body="appendToBody" :center="titleFooterCenter" :show-close="showClose" :visible.sync="visible" @opened="open">
        <slot />
        <span v-if="footerSlot" slot="footer" class="dialog-footer">
          <slot name="footer" />
        </span>
        <template v-else>
          <span v-if="type === 'info'" class="dialog-footer">
            <div class="text-center">
              <ry-button @click="handleClose" type="primary"> {{ '取消' }}</ry-button>
            </div>
          </span>
          <span v-else-if="type === 'hideFooter'" class="dialog-footer" />
          <span v-else class="dialog-footer">
            <el-button @click="cancelButton"> {{ '取消' }}</el-button>
            <el-button v-if="!readonly" type="primary" @click="confirmButton"> {{ '保存' }}</el-button>
          </span>
        </template>
      </el-dialog>
    </template>

    <!-- 抽屉 -->
    <template v-else>
      <el-drawer :size="dialogWidth" :title="title" :before-close="handleClose" :append-to-body="appendToBody" :center="titleFooterCenter" :show-close="showClose" :visible.sync="visible" @opened="open" custom-class="ry-drawer">
        <div class="ry-drawer__content">
          <div class="ry-drawer__content-slot">
            <slot />
          </div>
          <div v-if="footerSlot" class="ry-drawer__footer">
            <slot name="footer" />
          </div>
          <div class="ry-drawer__footer" v-else>
            <div v-if="type == 'info'" class="dialog-footer">
              <div class="text-center">
                <el-button @click="handleClose" type="primary"> {{ '取消' }}</el-button>
              </div>
            </div>
            <div v-else-if="type == 'hideFooter'" class="dialog-footer" />
            <div v-else class="drawer-footer-btns">
              <el-button v-if="!readonly" type="primary" @click="confirmButton"> {{ '保存' }}</el-button>
              <el-button @click="cancelButton"> {{ '取消' }}</el-button>
            </div>
          </div>
        </div>
      </el-drawer>
    </template>
  </div>
</template>

<script>
  export default {
    name: 'ry-dialog',
    props: {
      showType: {
        type: String,
        default: 'drawer' //dialog,drawer
      },
      dialogVisible: {
        type: Boolean,
        default: false
      },
      title: {
        type: String,
        default: ''
      },
      appendToBody: {
        //内层嵌套dialog
        type: Boolean,
        default: true
      },
      titleFooterCenter: {
        //标题与底部是否居中
        type: Boolean,
        default: false
      },
      footerSlot: {
        //底部是否使用插槽
        type: Boolean,
        default: false
      },
      titleSlot: {
        type: Boolean,
        default: true
      },
      showClose: {
        //是否显示关闭按钮
        type: Boolean,
        default: false
      },
      readonly: {
        //是否只读，控制显示确认按钮 true-不显示 false-显示
        type: Boolean,
        default: true
      },
      size: {
        type: String,
        default: 'middle'
      },
      type: {
        type: String,
        default: ''
      }
    },
    data() {
      return {
        visible: false,
        dialogWidth: '',
        switchBox: this.showType
      }
    },
    watch: {
      dialogVisible: {
        handler() {
          this.visible = this.dialogVisible
        },
        immediate: true
      },
      size: {
        handler() {
          if (this.size == 'confirm') {
            this.dialogWidth = '480px'
          } else if (this.size == 'small') {
            this.dialogWidth = '736px'
          } else if (this.size == 'middle') {
            this.dialogWidth = '1200px'
          } else {
            this.dialogWidth = '1400px'
          }
        },
        immediate: true
      }
    },
    computed: {
      getShowType() {
        return this.switchBox || this.showType
      }
    },
    methods: {
      handleDragStart(event) {
        console.log('start', event)
        this.switchBox = 'dialog'
      },
      onDragEnd(event) {
        console.log('end', event)
      },
      handleClose() {
        this.$emit('handleClose')
      },
      open() {
        this.$emit('open')
      },
      cancelButton() {
        this.$emit('cancelButton')
        this.handleClose()
      },
      confirmButton() {
        this.$emit('confirmButton')
      }
    }
  }
</script>

<style lang="scss" scoped>
  ::v-deep .el-dialog {
    border-radius: 16px;
  }

  .title {
    font-size: 18px;
    font-weight: 600;
    color: #000;
  }

  .ry-drawer__content {
    display: flex;
    flex-direction: column;
    height: 100%;
    position: relative;

    .ry-drawer__content-slot {
      padding: 20px;
      position: absolute;
      top: 0;
      right: 0;
      left: 0;
      bottom: 86px;
      overflow-y: auto;
    }

    .ry-drawer__footer {
      width: 100%;
      height: 86px;
      padding: 20px;
      text-align: right;
      position: absolute;
      bottom: 0;
      right: 0;
      background-color: #fff;
      border-top: 1px solid #f0f0f0;
      display: flex;
      align-items: center;
    }
  }
</style>
