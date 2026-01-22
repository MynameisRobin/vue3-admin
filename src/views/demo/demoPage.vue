<template>
  <div>
    <el-tabs type="border-card">
      <el-tab-pane
        v-for="(item, index) in tabLists"
        :label="item.label"
        :key="index"
      >
        <component :ref="item.label" :is="item.comp" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
const files = import.meta.glob("@/views/demo/**/*.vue", { eager: true });
// const files = import.meta.globEager("@/views/demo/**/*.vue");
const cmps = {};

for (const key in files) {
  if (Object.prototype.hasOwnProperty.call(files, key)) {
    cmps[files[key].default.name] = files[key].default;
  }
}
console.log(files, cmps);
export default {
  name: "demoPage",
  data() {
    return {
      tabLists: [{ label: "mrForm", comp: "demo-page-comp-mr-form" }]
    };
  },
  components: cmps
};
</script>
