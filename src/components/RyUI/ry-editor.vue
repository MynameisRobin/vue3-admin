<template>
  <div class="ry-editor wfull">
    <ckeditor class="wfull" ref="ckeditor" :editor="editor" v-model="inputValue" :disabled="disabled" :config="editorConfig" @ready="onReady" :toolbar="toolbar" />
  </div>
</template>
<script>
  import ClassicEditor from '@ckeditor/ckeditor5-build-classic'
  import '@ckeditor/ckeditor5-build-classic/build/translations/zh-cn.js'
  import CKEditor from '@ckeditor/ckeditor5-vue2'
  // import MyUploadAdapter from './MyUploadAdapter'

  export default {
    name: 'ry-editor',
    props: {
      value: {
        type: String,
        default: ''
      },
      auditabled: {
        type: Boolean,
        default: false
      },
      disabled: {
        type: Boolean,
        default: false
      },
      toolbar: {
        type: Array,
        default: () => {
          return ['undo', 'redo', 'heading', 'bold', 'italic', 'underline', 'link', 'fontColor', 'bulletedList', 'numberedList', 'code', 'horizontalLine']
        }
      }
    },
    components: {
      ckeditor: CKEditor.component
    },
    data() {
      return {
        editor: ClassicEditor,
        editorConfig: {
          language: 'zh-cn',
          toolbar: this.toolbar
        },
        inputValue: this.value
      }
    },
    methods: {
      onReady(editor) {
        // editor.plugins.get('FileRepository').createUploadAdapter = loader => {
        //   return new MyUploadAdapter(loader)
        // }
      }
    },
    watch: {
      inputValue(newInput) {
        this.$emit('input', newInput)
      },
      value(newValue) {
        this.inputValue = newValue
      }
    }
  }
</script>
<style lang="scss" scoped>
  ::v-deep .ck-editor__editable {
    // max-width: 660px;
    min-height: 300px;
    word-wrap: break-word;
    white-space: pre-wrap;
  }
</style>
