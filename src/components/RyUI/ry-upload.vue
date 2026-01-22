<template>
  <div class="wfull ry-upload">
    <!-- 文件上传 -->
    <el-upload
      :class="{ hide: hideUploadBtn }"
      ref="ryUpload"
      :file-list="fileList"
      :disabled="isDisabled"
      :list-type="listType"
      :action="actionUrl"
      :data="data"
      :http-request="httpRequest"
      :before-upload="beforeUpload"
      :multiple="multiple"
      :limit="fileLimitNum"
      :auto-upload="autoUpload"
      :on-success="uploadSuccess"
      :on-error="uploadError"
      :on-exceed="uploadExceed"
      :on-change="handleEditChange"
      :on-remove="handleRemove"
    >
      <span class="add-btn">+</span>
      <!-- 文件操作 -->
      <template #file="{ file }">
        <div>
          <img class="el-upload-list__item-thumbnail" :src="file.url" alt="" />
          <span class="el-upload-list__item-actions">
            <span class="el-upload-list__item-preview" @click="handlePictureCardPreview(file)">
              <i class="el-icon-search"></i>
            </span>
            <span v-if="!disabled" class="el-upload-list__item-delete" @click="handleRemove(file)">
              <i class="el-icon-delete"></i>
            </span>
          </span>
        </div>
      </template>
    </el-upload>
    <!-- 查看图片弹窗 -->
    <el-dialog :visible.sync="dialogVisible" :modal-append-to-body="false" append-to-body>
      <img :src="dialogImageUrl" class="preview-img" />
    </el-dialog>
  </div>
</template>
<script>
  import { getToken } from '@/utils/auth'
  export default {
    name: 'ry-upload',
    props: {
      // 附加数据
      data: {
        type: Object,
        default: () => ({})
      },
      // 上传的文件列表（双向绑定）
      fileList: {
        type: Array,
        default: () => []
      },
      // 请求头
      headers: {
        type: Object,
        default: () => {
          return { Authorization: getToken() }
        }
        // default: () => ({})
      },
      // 是否被禁用
      disabled: {
        type: Boolean,
        default: false
      },
      // 是否审核状态
      auditabled: {
        type: Boolean,
        default: false
      },
      // 是否只读，只读亦是禁用
      readonly: {
        type: Boolean,
        default: false
      },
      // 是否支持多选文件
      multiple: {
        type: Boolean,
        default: false
      },
      // 上传大小
      uploadSize: {
        type: [Number, String],
        // 40kb
        default: '40'
      },
      // 上传类型
      listType: {
        type: String,
        default: 'picture-card'
      },
      // 文件数量限制，不传默认为1
      fileLimitNum: {
        type: Number,
        default: 1
      },
      // 是否自动上传文件
      autoUpload: {
        type: Boolean,
        default: true
      },
      // 动作类型 0-上传/1-文件查询/2-文件下载
      actionType: {
        type: String,
        default: '0'
      }
    },
    data() {
      return {
        // 隐藏上传按钮
        hideUploadBtn: false,
        // 图片地址
        dialogImageUrl: '',
        // 弹窗显示或隐藏
        dialogVisible: false,
        actionUrl: '',
        // 多文件上传
        // multipleFileUploadUrl: '/file/upload?permanent=Y&thumbnail=N&type=upload',
        multipleFileUploadUrl: 'upload',
        // 文件查询
        fileQuery: '/file/documentInfo',
        // 文件下载
        fileDownload: '/file/download'
      }
    },
    watch: {
      fileList: {
        deep: true,
        handler(newVal) {
          this.hideUploadBtn = newVal.length >= this.fileLimitNum
        }
      }
    },
    computed: {
      isDisabled() {
        //审核状态 也是不能编辑
        return this.readonly || this.disabled
      }
    },
    mounted() {
      this.init()
    },
    methods: {
      init() {
        this.$emit('uploadRef', this.$refs['ryUpload'])
        switch (this.actionType) {
          // 多文件上传
          case '0':
            this.actionUrl = this.multipleFileUploadUrl
            break
          // 文件查询
          case '1':
            this.actionUrl = this.fileQuery
            break
          // 文件下载
          case '2':
            this.actionUrl = this.fileDownload
            break
          // default
          default:
            this.actionUrl = '#'
        }
      },
      resetData() {
        this.$nextTick(() => {
          this.$refs.ryUpload.clearFiles()
        })
      },
      httpRequest(options) {
        const { action, file, data, headers, onProgress, onSuccess, onError } = options
        const formData = new FormData()
        formData.append('file', file)
        if (data) {
          Object.keys(data).forEach(key => {
            formData.append(key, data[key])
          })
        }
        this.$api[action || 'upload'](formData)
          .then(res => {
            console.log('datasucc', res.data)
            this.uploadSuccess(res, file)
          })
          .catch(error => {
            this.uploadError(file)
          })
      },
      // 删除图片
      handleRemove(file) {
        // 获取文件列表
        const uploadFiles = this.$refs['ryUpload'].uploadFiles
        // 获取删除文件index
        const index = uploadFiles.indexOf(file)
        // 移除
        uploadFiles.splice(index, 1)
        // 控制上传按钮显示或隐藏
        this.hideUploadBtn = uploadFiles.length >= this.fileLimitNum
        const file_id = file.response ? file.response.data.file_infos[0].file_id : file.name
        const fileList = this.fileList.filter(item => item.name !== file_id)
        // 多张需要处理fileList
        this.$emit('getDataList', fileList)
        // 上传单张只需要处理fileId
        if (this.fileLimitNum === 1) {
          // 传空
          this.$emit(
            'getFileData',
            {
              data: {
                fileId: ''
                // fileUrl: ''
              }
            },
            file
          )
        }
      },
      // 查看图片弹窗
      handlePictureCardPreview(file) {
        this.dialogVisible = true
        this.dialogImageUrl = file.url
      },
      // 最多上传fileLimitNum张图，超过时隐藏上传按钮
      handleEditChange(file, fileList) {
        this.hideUploadBtn = fileList.length >= this.fileLimitNum
        this.$emit('getDataList', fileList)
      },
      // autoUpload为true时,文件上传前对文件类型、文件大小判断限制
      beforeUpload(file) {
        const uploadSize = this.uploadSize
        // 文件名称、尺寸
        const { name, size } = file
        const index = name.lastIndexOf('.')
        // 判断文件名是否有后缀，没后缀文件错误
        if (index === -1) {
          this.$notify.error({
            title: 'Error',
            message: `${name} 错误，请稍后再试！`
          })
          return false
        }
        const fileType = name.substr(index + 1)
        const acceptFileTypes = ['png', 'jpg', 'jpeg', 'gif', 'JPG']
        // 判断文件类型
        if (!acceptFileTypes.includes(fileType)) {
          this.$notify.error({
            title: 'Error',
            message: `${name} 类型错误，请检查后再试!`
          })
          return false
        }
        // 判断文件大小
        const fileSize = Math.round((size / 1024) * 100) / 100
        // 40k以下的文件
        if (fileSize > uploadSize) {
          this.$notify.error({
            title: 'Error',
            message: `${name} 大小限制${uploadSize}k，当前大小${fileSize}KB！`
          })
          return false
        }

        // 限制宽高比例
        return new Promise((resolve, reject) => {
          const reader = new FileReader()
          reader.readAsDataURL(file)
          reader.onload = event => {
            const image = new Image()
            image.src = event.target.result
            image.onload = () => {
              const width = image.width
              const height = image.height
              const aspectRatio = width / height
              // 假设我们要求宽高比为 16:9
              const requiredAspectRatio = 1 / 1
              const tolerance = 0.1 // 允许的误差范围

              if (Math.abs(aspectRatio - requiredAspectRatio) > tolerance) {
                this.$notify.error({
                  title: 'Error',
                  message: `图片宽高比必须是 1:1`
                })
                reject(false)
              } else {
                resolve(true)
              }
            }
          }
        })
      },
      // 上传接口调取成功status为200
      uploadSuccess(res, file) {
        console.log('ressss', res)
        if (res.success) {
          // 上传成功
          this.$notify.success({
            title: 'Success',
            message: '上传成功'
          })
          this.$emit('uploadResult', 'S')
          // 单个文件上传获取id
          this.$emit('getFileData', res, file)
          // 多个文件处理id
          // 处理上传成功的逻辑，通常是将返回的完整URL添加到fileList中
          // TODO 暂时不用管上传回显真实数据问题
          // this.fileList
          // this.fileList.push({ name: file.name, url: response.url });
          // debugger
        } else {
          this.uploadError(file)
        }
      },
      // 文件上传失败
      uploadError(file) {
        this.$notify.error({
          title: 'Error',
          message: '文件上传失败!'
        })
        this.$emit('uploadResult', 'F')
        // 移除图片
        this.handleRemove(file)
      },
      // 文件个数超过限制
      uploadExceed() {
        this.$notify.warning({
          title: 'Warning',
          message: '文件个数超过限制'
        })
      }
    }
  }
</script>

<style lang="scss" scoped>
  .add-btn {
    font-size: 48px;
    color: #666;
  }
  //  超过上传限制时，隐藏上传按钮
  .hide {
    ::v-deep .el-upload--picture-card {
      display: none !important;
    }
  }

  //去掉过渡动画，不然删除操作的时候，布局会闪一下。
  ::v-deep .el-upload-list__item {
    transition: none !important;
  }

  .preview-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
</style>
